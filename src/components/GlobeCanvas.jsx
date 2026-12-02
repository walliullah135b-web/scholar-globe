import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import Globe from 'react-globe.gl';
import { COUNTRIES } from '../data/countries';

const GLOBE_IMAGE = '//unpkg.com/three-globe/example/img/earth-night.jpg';
const BG_IMAGE = '//unpkg.com/three-globe/example/img/night-sky.png';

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
    if (renderer?.setPixelRatio) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    }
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
    controls.autoRotateSpeed = 0.5;
    controls.enableZoom = true;
    controls.minDistance = 140;
    controls.maxDistance = 420;
    g.pointOfView({ lat: 20, lng: 0, altitude: 2.2 }, 0);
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

  const polygons = useMemo(() => countriesGeo, [countriesGeo]);

  const maxCount = useMemo(() => Math.max(1, ...Object.values(stats).map((s) => s.count || 0)), [stats]);

  const polygonCapColor = (feat) => {
    const code = getCode(feat);
    const s = stats[code];
    const count = s?.count || 0;
    const selected = selectedCountry === code;
    const hovered = hoverCountry === code;

    if (filters.mode === 'Deadline Radar') {
      if (count > 0 && s.closingSoon) return hexToRgba(hovered || selected ? '#FBBF24' : '#F59E0B', selected ? 0.95 : 0.72);
      if (count > 0) return hexToRgba('#10B981', selected ? 0.75 : hovered ? 0.55 : 0.32);
      return hexToRgba('#1E293B', hovered ? 0.9 : 0.72);
    }

    if (filters.mode === 'Funding Surplus') {
      if (count > 0) {
        const avg = s.avgSurplus;
        const color = avg >= 5000 ? '#10B981' : avg >= 0 ? '#06B6D4' : '#F59E0B';
        return hexToRgba(color, selected ? 0.9 : hovered ? 0.7 : 0.45);
      }
      return hexToRgba('#1E293B', hovered ? 0.9 : 0.72);
    }

    // Scholarship Count
    if (count > 0) {
      const intensity = 0.25 + (count / maxCount) * 0.65;
      return hexToRgba(selected ? '#34D399' : '#10B981', selected ? 0.95 : hovered ? Math.min(0.95, intensity + 0.2) : intensity);
    }
    return hexToRgba('#1E293B', hovered ? 0.88 : 0.7);
  };

  const polygonSideColor = (feat) => {
    const code = getCode(feat);
    const count = stats[code]?.count || 0;
    if (count > 0) return 'rgba(16,185,129,0.25)';
    return 'rgba(30,41,59,0.35)';
  };

  const polygonAltitude = (feat) => {
    const code = getCode(feat);
    const s = stats[code];
    const count = s?.count || 0;
    const base = count > 0 ? 0.012 + (count / maxCount) * 0.03 : 0.006;
    if (selectedCountry === code) return base + 0.018;
    if (hoverCountry === code) return base + 0.01;
    return base;
  };

  const radarRings = useMemo(() => {
    if (filters.mode !== 'Deadline Radar') return [];
    return Object.entries(stats)
      .filter(([code, s]) => s.count > 0 && s.closingSoon && COUNTRIES[code])
      .map(([code]) => {
        const c = COUNTRIES[code];
        return { lat: c.lat, lng: c.lng, color: '#F59E0B', code };
      });
  }, [stats, filters.mode]);

  const arcsData = useMemo(() => {
    if (!homeCountry || !COUNTRIES[homeCountry]) return [];
    const target = activeTargetCode(hoverCountry, selectedCountry);
    if (!target || !COUNTRIES[target] || target === homeCountry) return [];
    const src = COUNTRIES[homeCountry];
    const dst = COUNTRIES[target];
    return [{
      startLat: src.capital[0], startLng: src.capital[1],
      endLat: dst.capital[0], endLng: dst.capital[1],
      color: ['rgba(16,185,129,0.15)', 'rgba(6,182,212,0.9)'],
    }];
  }, [homeCountry, hoverCountry, selectedCountry]);

  function activeTargetCode(hover, selected) { return hover || selected || ''; }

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
    const top = s?.scholarships?.[0];
    return { ...c, count: s?.count || 0, top: top ? top.funding : null };
  })() : null;

  return (
    <div ref={containerRef} className="absolute inset-0 z-0" style={{ touchAction: 'none' }}>
      {contextLost && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#090D16]/75 p-4">
          <div className="glass rounded-2xl px-5 py-4 max-w-md text-center">
            <div className="text-amber-300 font-medium mb-1">3D globe paused</div>
            <div className="text-sm text-slate-300">Your device lost the WebGL context. Try refreshing the page, or close other GPU-heavy tabs to recover.</div>
          </div>
        </div>
      )}
      <Globe
        ref={globeEl}
        width={size.w}
        height={size.h}
        rendererConfig={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        globeImageUrl={GLOBE_IMAGE}
        backgroundImageUrl={BG_IMAGE}
        backgroundColor="#090D16"
        polygonsData={polygons}
        polygonAltitude={polygonAltitude}
        polygonCapColor={polygonCapColor}
        polygonSideColor={polygonSideColor}
        polygonStrokeColor={(f) => {
          const code = getCode(f);
          if (selectedCountry === code) return 'rgba(52,211,153,0.95)';
          if (hoverCountry === code) return 'rgba(148,163,184,0.8)';
          return 'rgba(255,255,255,0.08)';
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
        arcStroke={0.55}
        arcAltitude={0.22}
        ringsData={radarRings}
        ringLat="lat"
        ringLng="lng"
        ringColor={() => (t) => `rgba(245,158,11,${Math.max(0, 0.65 - t)})`}
        ringMaxRadius={4}
        ringPropagationSpeed={2.2}
        ringRepeatPeriod={1400}
        atmosphereColor="#10B981"
        atmosphereAltitude={0.18}
      />
      {tooltip && (
        <div className="pointer-events-none absolute z-30 px-3 py-2 rounded-lg glass text-xs" style={{ left: '50%', top: 110, transform: 'translateX(-50%)' }}>
          <div className="font-semibold text-slate-100">{tooltip.flag} {tooltip.name}</div>
          <div className="text-slate-300">{tooltip.count} Scholarship{tooltip.count === 1 ? '' : 's'}{tooltip.top ? ` • Up to ${tooltip.top}` : ''}</div>
        </div>
      )}
    </div>
  );
});

export default GlobeCanvas;
