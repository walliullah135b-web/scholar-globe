import { DEGREE_OPTIONS, FUNDING_OPTIONS, DEADLINE_OPTIONS, FIELD_OPTIONS, defaultFilters } from '../utils/scholarships';

export default function FilterBar({ filters, onChange, onReset, resultCount }) {
  const hasActive = Object.entries(filters).some(([k, v]) => k !== 'sort' && k !== 'mode' && k !== 'country' && v !== defaultFilters[k]);
  return (
    <div className="absolute top-[136px] md:top-[88px] left-3 md:left-4 z-20 w-[calc(100vw-1.5rem)] md:w-auto md:max-w-[calc(100vw-2rem)]">
      <div className="panel rounded-2xl p-2.5 md:p-3">
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs text-slate-500 tabular-nums px-1">{resultCount} results</span>
          <Select label="Degree" value={filters.degree} options={DEGREE_OPTIONS} onChange={(v) => onChange({ degree: v })} />
          <Select label="Funding" value={filters.funding} options={FUNDING_OPTIONS} onChange={(v) => onChange({ funding: v })} />
          <Select label="Field" value={filters.field} options={FIELD_OPTIONS} onChange={(v) => onChange({ field: v })} />
          <Select label="Deadline" value={filters.deadline} options={DEADLINE_OPTIONS} onChange={(v) => onChange({ deadline: v })} />
          <Toggle active={filters.ieltsWaiver} onClick={() => onChange({ ieltsWaiver: !filters.ieltsWaiver })}>No IELTS</Toggle>
          <Toggle active={filters.eligibleOnly} onClick={() => onChange({ eligibleOnly: !filters.eligibleOnly })}>Eligible Only</Toggle>
          {hasActive && (
            <button onClick={onReset} className="ml-auto sm:ml-1 px-2 py-2 text-xs text-slate-500 hover:text-slate-900 underline underline-offset-2">Reset</button>
          )}
        </div>
      </div>
    </div>
  );
}

function Select({ label, value, options, onChange }) {
  return (
    <label className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-2.5 py-2 min-h-[44px] text-xs text-slate-600">
      <span className="text-slate-400 hidden sm:inline">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="bg-transparent text-slate-800 text-xs outline-none cursor-pointer max-w-[140px]">
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}

function Toggle({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 min-h-[44px] rounded-lg border text-xs transition ${active ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
    >
      {children}
    </button>
  );
}
