import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import GlobeCanvas from './components/GlobeCanvas';
import TopNav from './components/TopNav';
import FilterBar from './components/FilterBar';
import CountryDrawer from './components/CountryDrawer';
import ProfileModal from './components/ProfileModal';
import CompareModal from './components/CompareModal';
import TrackerDrawer from './components/TrackerDrawer';
import GlobeControls from './components/GlobeControls';
import HeroOverlay from './components/HeroOverlay';
import { SCHOLARSHIPS } from './data/scholarships';
import { COUNTRIES } from './data/countries';
import { usePersistentState } from './hooks/usePersistentState';
import {
  applyNaturalLanguage,
  countryStats,
  defaultFilters,
  defaultProfile,
  filterScholarships,
  normalizeCountryCode,
  sortScholarships,
} from './utils/scholarships';

const GEOJSON_URL = 'https://raw.githubusercontent.com/vasturiano/react-globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson';
const FILTER_KEYS = ['q', 'degree', 'funding', 'deadline', 'field', 'sort', 'country', 'mode', 'ieltsWaiver', 'noFee', 'eligibleOnly'];

function parseUrlFilters() {
  const p = new URLSearchParams(window.location.search);
  const f = { ...defaultFilters };
  for (const k of ['q', 'degree', 'funding', 'deadline', 'field', 'sort', 'country', 'mode']) {
    const v = p.get(k);
    if (v !== null) f[k] = v;
  }
  for (const k of ['ieltsWaiver', 'noFee', 'eligibleOnly']) {
    if (p.get(k) === '1') f[k] = true;
    if (p.get(k) === '0') f[k] = false;
  }
  f.country = normalizeCountryCode(f.country) || (p.get('country') ? '' : f.country);
  return f;
}

function hasUrlFilters() {
  const p = new URLSearchParams(window.location.search);
  return FILTER_KEYS.some((k) => p.has(k));
}

export default function App() {
  const [filters, setFilters] = useState(parseUrlFilters);
  const [profile, setProfile] = usePersistentState('sg_profile', defaultProfile);
  const [tracker, setTracker] = usePersistentState('sg_tracker', {});
  const [compareIds, setCompareIds] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(filters.country || '');
  const [drawerOpen, setDrawerOpen] = useState(Boolean(filters.country));
  const [profileOpen, setProfileOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [autoSpin] = useState(true);
  const [hoverCountry, setHoverCountry] = useState('');
  const [countriesGeo, setCountriesGeo] = useState([]);
  const [geoLoading, setGeoLoading] = useState(true);
  const [heroOpen, setHeroOpen] = useState(() => {
    if (hasUrlFilters()) return false;
    try { return sessionStorage.getItem('sg_hero_dismissed') !== '1'; } catch { return true; }
  });
  const globeRef = useRef(null);

  useEffect(() => {
    let alive = true;
    fetch(GEOJSON_URL)
      .then((r) => r.json())
      .then((data) => { if (alive) setCountriesGeo(data.features || []); })
      .catch(() => { if (alive) setCountriesGeo([]); })
      .finally(() => alive && setGeoLoading(false));
    return () => { alive = false; };
  }, []);

  useEffect(() => {
    const onZoom = (e) => {
      const g = globeRef.current;
      if (!g?.pointOfView) return;
      const pov = g.pointOfView();
      const delta = e.detail * 0.3;
      g.pointOfView({ ...pov, altitude: Math.max(1.2, Math.min(4, pov.altitude + delta)) }, 300);
    };
    window.addEventListener('sg-zoom', onZoom);
    return () => window.removeEventListener('sg-zoom', onZoom);
  }, []);

  useEffect(() => {
    const p = new URLSearchParams();
    Object.entries(filters).forEach(([k, v]) => {
      const def = defaultFilters[k];
      if (typeof v === 'boolean') { if (v) p.set(k, '1'); }
      else if (v && v !== def) p.set(k, v);
    });
    const qs = p.toString();
    const url = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState({}, '', url);
  }, [filters]);

  const stats = useMemo(() => countryStats(SCHOLARSHIPS, filters, profile), [filters, profile]);
  const filteredAll = useMemo(() => sortScholarships(filterScholarships(SCHOLARSHIPS, filters, profile), filters.sort, profile), [filters, profile]);
  const selectedScholarships = useMemo(() => {
    if (!selectedCountry) return [];
    return sortScholarships(filterScholarships(SCHOLARSHIPS, { ...filters, country: selectedCountry }, profile), filters.sort, profile);
  }, [selectedCountry, filters, profile]);

  const trackerItems = useMemo(() => Object.entries(tracker)
    .map(([id, meta]) => ({ scholarship: SCHOLARSHIPS.find((s) => s.id === id), ...meta }))
    .filter((x) => x.scholarship), [tracker]);
  const compareItems = useMemo(() => compareIds.map((id) => SCHOLARSHIPS.find((s) => s.id === id)).filter(Boolean), [compareIds]);

  const updateFilter = useCallback((patch) => setFilters((f) => ({ ...f, ...patch })), []);

  const handleSearch = useCallback((q) => {
    setFilters((f) => applyNaturalLanguage(q, { ...f, q }));
    const code = normalizeCountryCode(q) || Object.keys(COUNTRIES).find((c) => q.toLowerCase().includes(COUNTRIES[c].name.toLowerCase()));
    if (code) { setSelectedCountry(code); setDrawerOpen(true); }
  }, []);

  const selectCountry = useCallback((code) => {
    setSelectedCountry(code);
    setFilters((f) => ({ ...f, country: code }));
    setDrawerOpen(Boolean(code));
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    setFilters((f) => ({ ...f, country: '' }));
    setTimeout(() => setSelectedCountry(''), 280);
  }, []);

  const toggleCompare = useCallback((id) => {
    setCompareIds((ids) => ids.includes(id) ? ids.filter((x) => x !== id) : ids.length >= 4 ? ids : [...ids, id]);
  }, []);
  const saveToTracker = useCallback((id) => {
    setTracker((t) => t[id] ? t : { ...t, [id]: { status: 'Bookmarked', note: '', savedAt: new Date().toISOString() } });
  }, [setTracker]);
  const updateTracker = useCallback((id, patch) => {
    setTracker((t) => t[id] ? { ...t, [id]: { ...t[id], ...patch } } : t);
  }, [setTracker]);
  const removeTracker = useCallback((id) => {
    setTracker((t) => { const n = { ...t }; delete n[id]; return n; });
  }, [setTracker]);

  const resetCamera = useCallback(() => { globeRef.current?.pointOfView({ lat: 24, lng: 8, altitude: 2.25 }, 900); }, []);
  const handleReset = useCallback(() => {
    setFilters({ ...defaultFilters });
    setSelectedCountry('');
    setDrawerOpen(false);
  }, []);
  const dismissHero = useCallback(() => {
    setHeroOpen(false);
    try { sessionStorage.setItem('sg_hero_dismissed', '1'); } catch {}
  }, []);
  const handlePreset = useCallback((preset) => {
    setFilters(() => ({ ...defaultFilters, ...preset.apply }));
    setSelectedCountry('');
    setDrawerOpen(false);
    dismissHero();
    if (preset.focus) setTimeout(() => globeRef.current?.pointOfView(preset.focus, 1100), 80);
  }, [dismissHero]);

  const totalFunding = useMemo(() => {
    const sum = filteredAll.reduce((a, s) => a + (Number(s.fundingValue) || 0), 0);
    return sum >= 1000000 ? `$${(sum / 1000000).toFixed(1)}M+` : `$${Math.round(sum / 1000)}K+`;
  }, [filteredAll]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#F8FAFC] text-slate-900">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,#FFFFFF_0%,#F8FAFC_45%,#E9EEF5_100%)]" />
      <GlobeCanvas
        ref={globeRef}
        countriesGeo={countriesGeo}
        stats={stats}
        filters={filters}
        selectedCountry={selectedCountry}
        hoverCountry={hoverCountry}
        autoSpin={autoSpin && !drawerOpen && !profileOpen && !compareOpen && !trackerOpen && !hoverCountry && !heroOpen}
        homeCountry={profile.homeCountry}
        onCountrySelect={selectCountry}
        onHoverCountry={setHoverCountry}
      />

      {geoLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          <div className="hud-pill rounded-full px-5 py-3 text-sm text-slate-600 flex items-center gap-3">
            <div className="w-4 h-4 rounded-full border-2 border-slate-200 border-t-blue-600 animate-spin" />
            Loading globe...
          </div>
        </div>
      )}

      <TopNav
        filters={filters}
        onSearch={handleSearch}
        onQueryChange={(q) => updateFilter({ q })}
        onOpenProfile={() => setProfileOpen(true)}
        onOpenTracker={() => setTrackerOpen(true)}
        onOpenCompare={() => setCompareOpen(true)}
        onOpenHelp={() => setHeroOpen(true)}
        compareCount={compareIds.length}
        trackerCount={trackerItems.length}
        profile={profile}
        totalCount={filteredAll.length}
        totalFunding={totalFunding}
      />

      <FilterBar filters={filters} onChange={updateFilter} onReset={handleReset} />

      <GlobeControls
        onResetCamera={resetCamera}
        onPreset={handlePreset}
      />

      <CountryDrawer
        open={drawerOpen}
        countryCode={selectedCountry}
        scholarships={selectedScholarships}
        profile={profile}
        tracker={tracker}
        compareIds={compareIds}
        onClose={closeDrawer}
        onToggleCompare={toggleCompare}
        onSaveToTracker={saveToTracker}
      />

      <ProfileModal open={profileOpen} profile={profile} onClose={() => setProfileOpen(false)} onSave={(p) => { setProfile(p); setProfileOpen(false); }} />
      <CompareModal open={compareOpen} items={compareItems} profile={profile} onClose={() => setCompareOpen(false)} onRemove={(id) => setCompareIds((ids) => ids.filter((x) => x !== id))} />
      <TrackerDrawer open={trackerOpen} items={trackerItems} onClose={() => setTrackerOpen(false)} onUpdate={updateTracker} onRemove={removeTracker} />
      <HeroOverlay open={heroOpen} onClose={dismissHero} onPreset={handlePreset} profile={profile} onProfileChange={setProfile} />
    </div>
  );
}
