import { DEGREE_OPTIONS, FUNDING_OPTIONS } from '../utils/scholarships';
import { COUNTRIES } from '../data/countries';

export default function FilterBar({ filters, onChange, onReset }) {
  const activeCount = [filters.degree !== 'All', filters.funding !== 'All', filters.field !== 'All', filters.deadline !== 'All', filters.ieltsWaiver, filters.eligibleOnly, filters.country].filter(Boolean).length;

  return (
    <div className="absolute top-[108px] lg:top-[68px] left-1/2 -translate-x-1/2 z-20 w-[calc(100vw-1.5rem)] max-w-fit pointer-events-none">
      <div className="hud-pill rounded-full px-2 py-1.5 flex items-center gap-1 pointer-events-auto overflow-x-auto scrollbar-thin max-w-full">
        <SelectPill label="From" value={filters.country} onChange={(v) => onChange({ country: v })} options={[['', 'Anywhere'], ...Object.entries(COUNTRIES).sort((a,b)=>a[1].name.localeCompare(b[1].name)).map(([c,o])=>[c, `${o.flag} ${o.name}`])]} />
        <Divider />
        <SelectPill label="Degree" value={filters.degree} onChange={(v) => onChange({ degree: v })} options={DEGREE_OPTIONS.map((o) => [o, o])} />
        <Divider />
        <SelectPill label="Funding" value={filters.funding} onChange={(v) => onChange({ funding: v })} options={FUNDING_OPTIONS.map((o) => [o, o])} />
        {activeCount > 0 && (
          <>
            <Divider />
            <button onClick={onReset} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs text-slate-500 hover:text-slate-900 hover:bg-white/60 whitespace-nowrap">
              <span className="bg-slate-900 text-white w-4 h-4 rounded-full text-[10px] flex items-center justify-center tabular-nums">{activeCount}</span>
              Reset
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function SelectPill({ label, value, onChange, options }) {
  const isActive = value && value !== 'All' && value !== '';
  const display = options.find(([v]) => v === value)?.[1] || label;
  return (
    <label className={`relative inline-flex items-center px-3 py-1.5 rounded-full text-xs cursor-pointer whitespace-nowrap transition ${isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-white/60 hover:text-slate-900'}`}>
      <span className="pointer-events-none">{isActive ? display : label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        aria-label={label}
      >
        {options.map(([v, l]) => <option key={v || 'any'} value={v}>{l}</option>)}
      </select>
    </label>
  );
}

function Divider() {
  return <div className="w-px h-4 bg-slate-200/80 shrink-0" />;
}
