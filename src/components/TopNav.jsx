import { Search, Bookmark, GitCompareArrows } from 'lucide-react';
import { DEGREE_OPTIONS, FUNDING_OPTIONS } from '../utils/scholarships';
import { COUNTRIES } from '../data/countries';

export default function TopNav({ filters, onSearch, onQueryChange, onFilterChange, onReset, onOpenTracker, onOpenCompare, compareCount, trackerCount, totalCount, totalFunding }) {
  const activeCount = [filters.degree !== 'All', filters.funding !== 'All', filters.country].filter(Boolean).length;

  return (
    <div className="absolute top-0 left-0 right-0 z-30 p-3 md:p-4 pointer-events-none">
      <div className="flex items-start justify-between gap-2 md:gap-4">
        {/* Top Left - Brand & Live Counter */}
        <div className="panel rounded-lg h-11 px-4 flex items-center gap-3 pointer-events-auto shrink-0">
          <span className="font-semibold text-[14px] tracking-tight text-slate-900">Scholar Globe</span>
          <div className="hidden md:block w-px h-4 bg-slate-200" />
          <div className="hidden md:flex items-center gap-1.5 text-[12px] text-slate-600 tabular-nums">
            <span className="font-medium text-slate-900">{totalCount}</span> Open
            <span className="text-slate-300">·</span>
            <span className="font-medium text-slate-900">{totalFunding}</span>
          </div>
        </div>

        {/* Top Center - Search + Filters */}
        <div className="panel rounded-lg h-11 px-3 flex items-center gap-2 pointer-events-auto flex-1 max-w-[640px] min-w-0">
          <form
            className="flex items-center gap-2 flex-1 min-w-0"
            onSubmit={(e) => { e.preventDefault(); onSearch(filters.q); }}
          >
            <Search size={15} className="text-slate-500 shrink-0" />
            <input
              value={filters.q}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search country, university, or field..."
              className="w-full bg-transparent border-none outline-none text-[13px] text-slate-900 placeholder:text-slate-500 min-w-0"
            />
          </form>
          <div className="hidden lg:flex items-center gap-1 pl-2 border-l border-slate-200">
            <SelectPill label="From" value={filters.country} onChange={(v) => onFilterChange({ country: v })} options={[['', 'Anywhere'], ...Object.entries(COUNTRIES).sort((a,b)=>a[1].name.localeCompare(b[1].name)).map(([c,o])=>[c, `${o.flag} ${o.name}`])]} />
            <SelectPill label="Degree" value={filters.degree} onChange={(v) => onFilterChange({ degree: v })} options={DEGREE_OPTIONS.map((o) => [o, o])} />
            <SelectPill label="Funding" value={filters.funding} onChange={(v) => onFilterChange({ funding: v })} options={FUNDING_OPTIONS.map((o) => [o, o])} />
            {activeCount > 0 && (
              <button onClick={onReset} className="ml-1 inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition whitespace-nowrap tabular-nums">
                <span className="bg-slate-900 text-white min-w-[16px] h-4 px-1 rounded text-[10px] flex items-center justify-center">{activeCount}</span>
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Top Right - Saved + Compare */}
        <div className="panel rounded-lg h-11 px-1 flex items-center gap-0.5 pointer-events-auto shrink-0">
          <button onClick={onOpenTracker} className="relative inline-flex items-center gap-1.5 px-3 h-9 rounded text-[13px] text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition">
            <Bookmark size={14} />
            <span className="hidden sm:inline">Saved</span>
            {trackerCount > 0 && <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-slate-900 text-white text-[10px] font-medium flex items-center justify-center tabular-nums">{trackerCount}</span>}
          </button>
          <button onClick={onOpenCompare} className="relative inline-flex items-center gap-1.5 px-3 h-9 rounded text-[13px] text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition">
            <GitCompareArrows size={14} />
            <span className="hidden sm:inline">Compare</span>
            {compareCount > 0 && <span className="ml-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-slate-900 text-white text-[10px] font-medium flex items-center justify-center tabular-nums">{compareCount}</span>}
          </button>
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
    <label className={`relative inline-flex items-center px-2.5 h-7 rounded text-[12px] cursor-pointer whitespace-nowrap transition ${isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'}`}>
      <span className="pointer-events-none">{isActive ? short : label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" aria-label={label}>
        {options.map(([v, l]) => <option key={v || `any-${label}`} value={v}>{l}</option>)}
      </select>
    </label>
  );
}
