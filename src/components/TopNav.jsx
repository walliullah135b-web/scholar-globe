import { Search, Bookmark, GitCompareArrows } from 'lucide-react';
import { DEGREE_OPTIONS, FUNDING_OPTIONS } from '../utils/scholarships';
import { COUNTRIES } from '../data/countries';

export default function TopNav({ filters, onSearch, onQueryChange, onFilterChange, onReset, onOpenTracker, onOpenCompare, compareCount, trackerCount, totalCount, totalFunding }) {
  const activeCount = [filters.degree !== 'All', filters.funding !== 'All', filters.country].filter(Boolean).length;

  return (
    <div className="absolute top-0 left-0 right-0 z-30 p-3 md:p-4 pointer-events-none">
      <div className="flex items-start justify-between gap-2 md:gap-4">
        {/* Top Left - Brand & Telemetry */}
        <div className="hud-pill rounded-full h-11 px-4 flex items-center gap-3 pointer-events-auto shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.12)]" />
            <span className="font-semibold text-[14px] tracking-tight text-slate-900">Scholar Globe</span>
          </div>
          <div className="hidden md:block w-px h-4 bg-slate-200/80" />
          <div className="hidden md:flex items-center gap-1.5 text-[12px] text-slate-500 tabular-nums">
            <span className="font-medium text-slate-800">{totalCount}</span> Open
            <span className="text-slate-300">·</span>
            <span className="font-medium text-slate-800">{totalFunding}</span>
          </div>
        </div>

        {/* Top Center - Unified Command Pill */}
        <div className="hud-pill rounded-full h-11 px-2 md:px-3 flex items-center gap-1 pointer-events-auto flex-1 max-w-[720px] min-w-0">
          <form
            className="flex items-center gap-2 flex-1 min-w-0 px-2"
            onSubmit={(e) => { e.preventDefault(); onSearch(filters.q); }}
          >
            <Search size={14} className="text-slate-400 shrink-0" />
            <input
              value={filters.q}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search country, university, or field..."
              className="w-full bg-transparent border-none outline-none text-[13px] text-slate-900 placeholder:text-slate-400 min-w-0"
            />
          </form>
          <div className="hidden lg:flex items-center gap-1 pl-1 border-l border-slate-200/80">
            <SelectPill label="From" value={filters.country} onChange={(v) => onFilterChange({ country: v })} options={[['', 'Anywhere'], ...Object.entries(COUNTRIES).sort((a,b)=>a[1].name.localeCompare(b[1].name)).map(([c,o])=>[c, `${o.flag} ${o.name}`])]} />
            <SelectPill label="Degree" value={filters.degree} onChange={(v) => onFilterChange({ degree: v })} options={DEGREE_OPTIONS.map((o) => [o, o])} />
            <SelectPill label="Funding" value={filters.funding} onChange={(v) => onFilterChange({ funding: v })} options={FUNDING_OPTIONS.map((o) => [o, o])} />
            {activeCount > 0 && (
              <button onClick={onReset} className="ml-1 inline-flex items-center gap-1 px-2 py-1 rounded-full text-[11px] text-slate-500 hover:text-slate-900 hover:bg-slate-100/70 transition whitespace-nowrap tabular-nums">
                <span className="bg-slate-900 text-white min-w-[16px] h-4 px-1 rounded-full text-[10px] flex items-center justify-center">{activeCount}</span>
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Top Right - Utilities */}
        <div className="hud-pill rounded-full h-11 px-1.5 flex items-center gap-0.5 pointer-events-auto shrink-0">
          <button onClick={onOpenTracker} className="relative inline-flex items-center gap-1.5 px-3 h-8 rounded-full text-[13px] text-slate-600 hover:text-slate-900 hover:bg-white/70 transition">
            <Bookmark size={14} />
            <span className="hidden sm:inline">Saved</span>
            {trackerCount > 0 && <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-slate-900 text-white text-[10px] font-medium flex items-center justify-center tabular-nums">{trackerCount}</span>}
          </button>
          <button onClick={onOpenCompare} className="relative inline-flex items-center gap-1.5 px-3 h-8 rounded-full text-[13px] text-slate-600 hover:text-slate-900 hover:bg-white/70 transition">
            <GitCompareArrows size={14} />
            <span className="hidden sm:inline">Compare</span>
            {compareCount > 0 && <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-blue-600 text-white text-[10px] font-medium flex items-center justify-center tabular-nums">{compareCount}</span>}
          </button>
        </div>
      </div>

      {/* Mobile compact filters */}
      <div className="lg:hidden mt-2 flex justify-center pointer-events-none">
        <div className="hud-pill rounded-full h-10 px-1.5 flex items-center gap-1 pointer-events-auto max-w-full overflow-x-auto scrollbar-thin">
          <MobileSelect label="From" value={filters.country} onChange={(v) => onFilterChange({ country: v })} options={[['', 'Anywhere'], ...Object.entries(COUNTRIES).sort((a,b)=>a[1].name.localeCompare(b[1].name)).map(([c,o])=>[c, `${o.flag} ${o.name}`])]} />
          <MobileSelect label="Degree" value={filters.degree} onChange={(v) => onFilterChange({ degree: v })} options={DEGREE_OPTIONS.map((o) => [o, o])} />
          <MobileSelect label="Funding" value={filters.funding} onChange={(v) => onFilterChange({ funding: v })} options={FUNDING_OPTIONS.map((o) => [o, o])} />
          {activeCount > 0 && (
            <button onClick={onReset} className="px-2.5 py-1 rounded-full text-[11px] text-slate-500 hover:text-slate-900 whitespace-nowrap tabular-nums">Reset {activeCount}</button>
          )}
        </div>
      </div>
    </div>
  );
}

function SelectPill({ label, value, onChange, options }) {
  const isActive = value && value !== 'All' && value !== '';
  const display = options.find(([v]) => v === value)?.[1] || label;
  const short = display.length > 14 ? display.slice(0, 13) + '…' : display;
  return (
    <label className={`relative inline-flex items-center px-2.5 h-7 rounded-full text-[12px] cursor-pointer whitespace-nowrap transition ${isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100/70 hover:text-slate-900'}`}>
      <span className="pointer-events-none">{isActive ? short : label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" aria-label={label}>
        {options.map(([v, l]) => <option key={v || `any-${label}`} value={v}>{l}</option>)}
      </select>
    </label>
  );
}

function MobileSelect({ label, value, onChange, options }) {
  const isActive = value && value !== 'All' && value !== '';
  const display = options.find(([v]) => v === value)?.[1] || label;
  const short = display.length > 12 ? display.slice(0, 11) + '…' : display;
  return (
    <label className={`relative inline-flex items-center px-2.5 h-7 rounded-full text-[11px] cursor-pointer whitespace-nowrap transition ${isActive ? 'bg-slate-900 text-white' : 'text-slate-600'}`}>
      <span className="pointer-events-none">{isActive ? short : label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" aria-label={label}>
        {options.map(([v, l]) => <option key={v || `m-${label}`} value={v}>{l}</option>)}
      </select>
    </label>
  );
}
