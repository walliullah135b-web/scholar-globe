import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import Globe from 'react-globe.gl';
import { COUNTRIES } from '../data/countries';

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
    controls.autoRotateSpeed = 0.35;
    controls.enableZoom = true;
    controls.minDistance = 140;
    controls.maxDistance = 420;
    g.pointOfView({ lat: 24, lng: 8, altitude: 2.25 }, 0);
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

    if (selected) return 'rgba(37, 99, 235, 0.12)';
    if (hovered && count > 0) return 'rgba(37, 99, 235, 0.08)';
    if (hovered) return 'rgba(148, 163, 184, 0.1)';
    if (count > 0) {
      const intensity = 0.015 + (count / maxCount) * 0.055;
      return `rgba(37, 99, 235, ${intensity})`;
    }
    return 'rgba(255, 255, 255, 0)';
  };

  const polygonSideColor = (feat) => {
    const code = getCode(feat);
    return (stats[code]?.count || 0) > 0 ? 'rgba(37,99,235,0.06)' : 'rgba(148,163,184,0.04)';
  };

  const polygonStrokeColor = (feat) => {
    const code = getCode(feat);
    if (selectedCountry === code) return 'rgba(37, 99, 235, 0.75)';
    if (hoverCountry === code) return 'rgba(71, 85, 105, 0.55)';
    if ((stats[code]?.count || 0) > 0) return 'rgba(148, 163, 184, 0.55)';
    return 'rgba(203, 213, 225, 0.5)';
  };

  const polygonAltitude = (feat) => {
    const code = getCode(feat);
    const count = stats[code]?.count || 0;
    const base = count > 0 ? 0.004 + (count / maxCount) * 0.008 : 0.0025;
    if (selectedCountry === code) return base + 0.012;
    if (hoverCountry === code) return base + 0.006;
    return base;
  };

  const arcsData = useMemo(() => {
    if (!homeCountry || !COUNTRIES[homeCountry]) return [];
    const src = COUNTRIES[homeCountry];
    const targets = Object.entries(stats)
      .filter(([code, s]) => s.count > 0 && code !== homeCountry && COUNTRIES[code])
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 18);
    return targets.map(([code, s], i) => {
      const dst = COUNTRIES[code];
      const isActive = code === selectedCountry || code === hoverCountry;
      const color = filters.mode === 'Deadline Radar' && s.closingSoon ? '#D97706' : (i % 2 === 0 ? '#2563EB' : '#059669');
      return {
        startLat: src.capital[0], startLng: src.capital[1],
        endLat: dst.capital[0], endLng: dst.capital[1],
        color: [hexToRgba(color, 0.05), hexToRgba(color, isActive ? 0.9 : 0.45)],
        stroke: isActive ? 0.55 : 0.28,
        dashTime: 2200 + (i * 150),
      };
    });
  }, [homeCountry, stats, selectedCountry, hoverCountry, filters.mode]);

  const pointsData = useMemo(() => {
    const pts = [];
    const add = (code, type) => {
      if (!code || !COUNTRIES[code]) return;
      if (pts.find((p) => p.code === code)) return;
      const c = COUNTRIES[code];
      const count = stats[code]?.count || 0;
      pts.push({ lat: c.lat, lng: c.lng, code, type, count, name: c.name, flag: c.flag });
    };
    add(homeCountry, 'home');
    add(selectedCountry, 'selected');
    add(hoverCountry, 'hover');
    Object.entries(stats)
      .filter(([code, s]) => s.count > 0 && COUNTRIES[code])
      .sort((a, b) => b[1].count - a[1].count)
      .slice(0, 8)
      .forEach(([code]) => add(code, 'hub'));
    return pts;
  }, [homeCountry, selectedCountry, hoverCountry, stats]);

  const ringsData = useMemo(() => {
    return pointsData
      .filter((p) => p.type === 'home' || p.type === 'selected' || p.count > 0)
      .map((p) => ({ ...p, maxR: p.type === 'home' ? 3.5 : p.type === 'selected' ? 3.2 : 2.2 }));
  }, [pointsData]);

  const onPolygonClick = (feat) => {
    const code = getCode(feat);
    if (COUNTRIES[code]) {
      onCountrySelect(code);
      const c = COUNTRIES[code];
      globeEl.current?.pointOfView({ lat: c.lat, lng: c.lng, altitude: 1.75 }, 1000);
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
    return { ...c, count: s?.count || 0 };
  })() : null;

  return (
    <div ref={containerRef} className="absolute inset-0 z-0" style={{ touchAction: 'none' }}>
      {contextLost && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/60 p-4">
          <div className="hud-pill rounded-2xl px-5 py-4 max-w-md text-center">
            <div className="text-amber-700 font-medium mb-1">3D globe paused</div>
            <div className="text-sm text-slate-600">WebGL context lost. Refresh to recover.</div>
          </div>
        </div>
      )}
      <Globe
        ref={globeEl}
        width={size.w}
        height={size.h}
        rendererConfig={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-day.jpg"
        bumpImageUrl={null}
        showGlobe={true}
        showAtmosphere={true}
        atmosphereColor="#93C5FD"
        atmosphereAltitude={0.18}
        globeMaterialProps={{ color: '#F1F5F9', emissive: '#E2E8F0', emissiveIntensity: 0.08, shininess: 0.7 }}
        polygonsData={countriesGeo}
        polygonAltitude={polygonAltitude}
        polygonCapColor={polygonCapColor}
        polygonSideColor={polygonSideColor}
        polygonStrokeColor={polygonStrokeColor}
        polygonLabel={() => ''}
        onPolygonClick={onPolygonClick}
        onPolygonHover={onPolygonHover}
        polygonsTransitionDuration={250}
        arcsData={arcsData}
        arcColor="color"
        arcDashLength={0.35}
        arcDashGap={1.2}
        arcDashInitialGap={() => Math.random()}
        arcDashAnimateTime="dashTime"
        arcStroke="stroke"
        arcAltitudeAutoScale={0.35}
        pointsData={pointsData}
        pointLat="lat"
        pointLng="lng"
        pointColor={(p) => p.type === 'home' ? '#0F172A' : p.type === 'selected' ? '#2563EB' : '#059669'}
        pointAltitude={0.015}
        pointRadius={(p) => p.type === 'home' ? 0.5 : p.type === 'selected' ? 0.45 : 0.28}
        pointLabel={() => ''}
        ringsData={ringsData}
        ringLat="lat"
        ringLng="lng"
        ringColor={(p) => (t) => {
          const c = p.type === 'home' ? '15,23,42' : p.type === 'selected' ? '37,99,235' : '5,150,105';
          return `rgba(${c},${Math.max(0, 0.45 - t * 0.5)})`;
        }}
        ringMaxRadius="maxR"
        ringPropagationSpeed={1.8}
        ringRepeatPeriod={1800}
        labelsData={pointsData.filter((p) => p.type === 'home' || p.type === 'selected' || p.type === 'hover')}
        labelLat="lat"
        labelLng="lng"
        labelText={(p) => `${p.flag} ${p.name}${p.count ? ` · ${p.count}` : ''}`}
        labelSize={1.15}
        labelDotRadius={0}
        labelColor={() => 'rgba(15,23,42,0.85)'}
        labelAltitude={0.025}
        labelResolution={2}
      />
      {tooltip && tooltip.count > 0 && (
        <div className="pointer-events-none absolute z-30 px-3 py-2 rounded-full hud-pill text-xs flex items-center gap-2" style={{ left: '50%', top: 96, transform: 'translateX(-50%)' }}>
          <span className="font-medium text-slate-900">{tooltip.flag} {tooltip.name}</span>
          <span className="text-slate-400">·</span>
          <span className="text-slate-600 tabular-nums">{tooltip.count} scholarship{tooltip.count === 1 ? '' : 's'}</span>
        </div>
      )}
    </div>
  );
});

export default GlobeCanvas;
