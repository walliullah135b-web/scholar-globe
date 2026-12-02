import { Search, Bookmark, GitCompareArrows, SlidersHorizontal } from 'lucide-react';
import { getCountry } from '../utils/scholarships';

export default function TopNav({ filters, onSearch, onQueryChange, onOpenProfile, onOpenTracker, onOpenCompare, compareCount, trackerCount, profile, totalCount, totalFunding }) {
  const home = profile.homeCountry ? getCountry(profile.homeCountry) : null;
  return (
    <div className="absolute top-0 left-0 right-0 z-30 p-3 md:p-4 pointer-events-none">
      <div className="flex items-start justify-between gap-3">
        {/* Top Left - Brand & Telemetry */}
        <div className="hud-pill rounded-full px-4 py-2.5 flex items-center gap-3 pointer-events-auto">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-[15px] tracking-tight text-slate-900">Scholar Globe</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-slate-200" />
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 tabular-nums">
            <span className="font-medium text-slate-700">{totalCount}</span> Scholarships
            <span className="text-slate-300">·</span>
            <span className="font-medium text-slate-700">{totalFunding}</span> Funding
          </div>
        </div>

        {/* Top Center - Search (desktop) */}
        <form
          className="hidden lg:flex hud-pill rounded-full px-4 py-1.5 items-center gap-2 pointer-events-auto min-w-[320px] max-w-md flex-1 mx-4"
          onSubmit={(e) => { e.preventDefault(); onSearch(filters.q); }}
        >
          <Search size={15} className="text-slate-400 shrink-0" />
          <input
            value={filters.q}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search country, university, or field..."
            className="flex-1 bg-transparent border-none outline-none text-sm text-slate-900 placeholder:text-slate-400 py-1.5"
          />
          {home && (
            <button type="button" onClick={onOpenProfile} className="shrink-0 text-xs text-slate-500 hover:text-slate-900 border-l border-slate-200 pl-3 ml-1 py-1">
              {home.flag} {home.name.split(' ')[0]}
            </button>
          )}
        </form>

        {/* Top Right - Utilities */}
        <div className="hud-pill rounded-full px-1.5 py-1.5 flex items-center gap-0.5 pointer-events-auto">
          <button onClick={onOpenTracker} className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm text-slate-600 hover:text-slate-900 hover:bg-white/60 transition">
            <Bookmark size={15} />
            <span className="hidden sm:inline">Saved</span>
            {trackerCount > 0 && <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-slate-900 text-white text-[10px] font-medium flex items-center justify-center tabular-nums">{trackerCount}</span>}
          </button>
          <button onClick={onOpenCompare} className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm text-slate-600 hover:text-slate-900 hover:bg-white/60 transition">
            <GitCompareArrows size={15} />
            <span className="hidden sm:inline">Compare</span>
            {compareCount > 0 && <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-blue-600 text-white text-[10px] font-medium flex items-center justify-center tabular-nums">{compareCount}</span>}
          </button>
          <button onClick={onOpenProfile} className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-slate-600 hover:text-slate-900 hover:bg-white/60">
            <SlidersHorizontal size={15} />
          </button>
        </div>
      </div>

      {/* Mobile search */}
      <form
        className="lg:hidden mt-2 hud-pill rounded-full px-4 py-1.5 flex items-center gap-2 pointer-events-auto"
        onSubmit={(e) => { e.preventDefault(); onSearch(filters.q); }}
      >
        <Search size={15} className="text-slate-400 shrink-0" />
        <input
          value={filters.q}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search country, university, field..."
          className="flex-1 bg-transparent border-none outline-none text-sm text-slate-900 placeholder:text-slate-400 py-1.5"
        />
      </form>
    </div>
  );
}
