import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import Globe from 'react-globe.gl';
import { COUNTRIES } from '../data/countries';

const GLOBE_IMAGE = '//unpkg.com/three-globe/example/img/earth-day.jpg';

function hexToRgba(hex, a) {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

const GlobeCanvas = forwardRef(function GlobeCanvas({
  countriesGeo, stats, filters, selectedCountry, hoverCountry, autoSpin, homeCountry,
  onCountrySelect, onHoverCountry,
}, ref) {
  const globeEl = useRef();
  const containerRef = useRef();
  const [size, setSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  const [hoverD, setHoverD] = useState(null);
  const [contextLost, setContextLost] = useState(false);

  useImperativeHandle(ref, () => ({
    pointOfView: (...args) => globeEl.current?.pointOfView(...args),
    controls: () => globeEl.current?.controls(),
  }));

  useEffect(() => {
    const onResize = () => setSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const g = globeEl.current;
    if (!g) return;
    const renderer = g.renderer?.();
    if (renderer?.setPixelRatio) renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const canvas = renderer?.domElement;
    if (!canvas) return;
    const onLost = (e) => { e.preventDefault(); setContextLost(true); };
    const onRestored = () => setContextLost(false);
    canvas.addEventListener('webglcontextlost', onLost, false);
    canvas.addEventListener('webglcontextrestored', onRestored, false);
    return () => {
      canvas.removeEventListener('webglcontextlost', onLost, false);
      canvas.removeEventListener('webglcontextrestored', onRestored, false);
    };
  }, []);

  useEffect(() => {
    const g = globeEl.current;
    if (!g) return;
    const controls = g.controls();
    controls.autoRotateSpeed = 0.45;
    controls.enableZoom = true;
    controls.minDistance = 140;
    controls.maxDistance = 420;
    g.pointOfView({ lat: 22, lng: 10, altitude: 2.2 }, 0);
  }, []);

  useEffect(() => {
    const g = globeEl.current;
    if (!g) return;
    const controls = g.controls();
    controls.autoRotate = autoSpin;
    const onStart = () => { controls.autoRotate = false; };
    const onEnd = () => { controls.autoRotate = autoSpin; };
    controls.addEventListener('start', onStart);
    controls.addEventListener('end', onEnd);
    return () => {
      controls.removeEventListener('start', onStart);
      controls.removeEventListener('end', onEnd);
    };
  }, [autoSpin]);

  const getCode = (feat) => {
    const p = feat?.properties || {};
    const iso = p.ISO_A3;
    if (iso && iso !== '-99') return iso;
    const adm = p.ADM0_A3;
    if (adm && adm !== '-99') return adm;
    return p.ISO_A3_EH && p.ISO_A3_EH !== '-99' ? p.ISO_A3_EH : feat?.id;
  };

  const maxCount = useMemo(() => Math.max(1, ...Object.values(stats).map((s) => s.count || 0)), [stats]);

  const polygonCapColor = (feat) => {
    const code = getCode(feat);
    const s = stats[code];
    const count = s?.count || 0;
    const selected = selectedCountry === code;
    const hovered = hoverCountry === code;

    if (filters.mode === 'Deadline Radar') {
      if (count > 0 && s.closingSoon) return hexToRgba(hovered || selected ? '#F59E0B' : '#D97706', selected ? 0.9 : 0.72);
      if (count > 0) return hexToRgba('#64748B', selected ? 0.45 : hovered ? 0.35 : 0.22);
      return hexToRgba('#E2E8F0', hovered ? 0.85 : 0.55);
    }

    if (filters.mode === 'Funding Surplus') {
      if (count > 0) {
        const avg = s.avgSurplus;
        const color = avg >= 5000 ? '#047857' : avg >= 0 ? '#1D4ED8' : '#B45309';
        return hexToRgba(color, selected ? 0.82 : hovered ? 0.62 : 0.42);
      }
      return hexToRgba('#E2E8F0', hovered ? 0.85 : 0.55);
    }

    if (count > 0) {
      const intensity = 0.18 + (count / maxCount) * 0.52;
      return hexToRgba(selected ? '#1E40AF' : '#1D4ED8', selected ? 0.82 : hovered ? Math.min(0.8, intensity + 0.18) : intensity);
    }
    return hexToRgba('#F1F5F9', hovered ? 0.95 : 0.72);
  };

  const polygonSideColor = (feat) => {
    const code = getCode(feat);
    return (stats[code]?.count || 0) > 0 ? 'rgba(29,78,216,0.18)' : 'rgba(148,163,184,0.15)';
  };

  const polygonAltitude = (feat) => {
    const code = getCode(feat);
    const count = stats[code]?.count || 0;
    const base = count > 0 ? 0.008 + (count / maxCount) * 0.024 : 0.004;
    if (selectedCountry === code) return base + 0.016;
    if (hoverCountry === code) return base + 0.008;
    return base;
  };

  const radarRings = useMemo(() => {
    if (filters.mode !== 'Deadline Radar') return [];
    return Object.entries(stats)
      .filter(([code, s]) => s.count > 0 && s.closingSoon && COUNTRIES[code])
      .map(([code]) => ({ lat: COUNTRIES[code].lat, lng: COUNTRIES[code].lng, code }));
  }, [stats, filters.mode]);

  const arcsData = useMemo(() => {
    if (!homeCountry || !COUNTRIES[homeCountry]) return [];
    const target = hoverCountry || selectedCountry;
    if (!target || !COUNTRIES[target] || target === homeCountry) return [];
    const src = COUNTRIES[homeCountry];
    const dst = COUNTRIES[target];
    return [{
      startLat: src.capital[0], startLng: src.capital[1],
      endLat: dst.capital[0], endLng: dst.capital[1],
      color: ['rgba(29,78,216,0.15)', 'rgba(217,119,6,0.9)'],
    }];
  }, [homeCountry, hoverCountry, selectedCountry]);

  const onPolygonClick = (feat) => {
    const code = getCode(feat);
    if (COUNTRIES[code]) {
      onCountrySelect(code);
      const c = COUNTRIES[code];
      globeEl.current?.pointOfView({ lat: c.lat, lng: c.lng, altitude: 1.8 }, 1000);
    }
  };

  const onPolygonHover = (feat) => {
    setHoverD(feat || null);
    const code = feat ? getCode(feat) : '';
    onHoverCountry(COUNTRIES[code] ? code : '');
    containerRef.current.style.cursor = feat && COUNTRIES[getCode(feat)] ? 'pointer' : 'grab';
  };

  const tooltip = hoverD ? (() => {
    const code = getCode(hoverD);
    const c = COUNTRIES[code];
    const s = stats[code];
    if (!c) return null;
    return { ...c, count: s?.count || 0, top: s?.scholarships?.[0]?.funding || null };
  })() : null;

  return (
    <div ref={containerRef} className="absolute inset-0 z-0" style={{ touchAction: 'none' }}>
      {contextLost && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/60 p-4">
          <div className="panel rounded-2xl px-5 py-4 max-w-md text-center">
            <div className="text-amber-700 font-medium mb-1">3D globe paused</div>
            <div className="text-sm text-slate-600">Your device lost the WebGL context. Refresh the page or close other GPU-heavy tabs.</div>
          </div>
        </div>
      )}
      <Globe
        ref={globeEl}
        width={size.w}
        height={size.h}
        rendererConfig={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        globeImageUrl={GLOBE_IMAGE}
        backgroundColor="rgba(0,0,0,0)"
        polygonsData={countriesGeo}
        polygonAltitude={polygonAltitude}
        polygonCapColor={polygonCapColor}
        polygonSideColor={polygonSideColor}
        polygonStrokeColor={(f) => {
          const code = getCode(f);
          if (selectedCountry === code) return 'rgba(30,64,175,0.95)';
          if (hoverCountry === code) return 'rgba(71,85,105,0.8)';
          return 'rgba(148,163,184,0.45)';
        }}
        polygonLabel={() => ''}
        onPolygonClick={onPolygonClick}
        onPolygonHover={onPolygonHover}
        polygonsTransitionDuration={250}
        arcsData={arcsData}
        arcColor="color"
        arcDashLength={0.45}
        arcDashGap={0.2}
        arcDashAnimateTime={1800}
        arcStroke={0.6}
        arcAltitude={0.22}
        ringsData={radarRings}
        ringLat="lat"
        ringLng="lng"
        ringColor={() => (t) => `rgba(217,119,6,${Math.max(0, 0.55 - t)})`}
        ringMaxRadius={4}
        ringPropagationSpeed={2.2}
        ringRepeatPeriod={1400}
        atmosphereColor="#93C5FD"
        atmosphereAltitude={0.16}
      />
      {tooltip && (
        <div className="pointer-events-none absolute z-30 px-3 py-2 rounded-lg panel text-xs" style={{ left: '50%', top: 112, transform: 'translateX(-50%)' }}>
          <div className="font-semibold text-slate-900">{tooltip.flag} {tooltip.name}</div>
          <div className="text-slate-600 tabular-nums">{tooltip.count} scholarship{tooltip.count === 1 ? '' : 's'}{tooltip.top ? ` • ${tooltip.top}` : ''}</div>
        </div>
      )}
    </div>
  );
});

export default GlobeCanvas;
