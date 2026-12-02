import { SlidersHorizontal, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';
import { DEGREE_OPTIONS, FUNDING_OPTIONS, DEADLINE_OPTIONS, FIELD_OPTIONS, SORT_OPTIONS } from '../utils/scholarships';
import { useState } from 'react';

export default function FilterBar({ filters, onChange, onReset, resultCount }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="absolute top-[136px] md:top-[88px] left-3 md:left-4 z-20 w-[calc(100vw-1.5rem)] md:w-auto md:max-w-[calc(100vw-2rem)]">
      <div className="glass rounded-2xl p-2.5 md:p-3">
        <div className="flex items-center gap-2 flex-wrap">
          <button onClick={() => setOpen((v) => !v)} className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-200">
            <SlidersHorizontal size={14} /> Filters {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
          <span className="text-xs text-slate-400">{resultCount} results</span>
          <div className="flex-1" />
          <button onClick={onReset} className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-slate-300 hover:bg-white/5">
            <RotateCcw size={13} /> Reset
          </button>
        </div>
        {open && (
          <div className="mt-2.5 flex flex-wrap gap-2 items-center">
            <Select label="Degree" value={filters.degree} options={DEGREE_OPTIONS} onChange={(v) => onChange({ degree: v })} />
            <Select label="Funding" value={filters.funding} options={FUNDING_OPTIONS} onChange={(v) => onChange({ funding: v })} />
            <Select label="Deadline" value={filters.deadline} options={DEADLINE_OPTIONS} onChange={(v) => onChange({ deadline: v })} />
            <Select label="Field" value={filters.field} options={FIELD_OPTIONS} onChange={(v) => onChange({ field: v })} />
            <Select label="Sort" value={filters.sort} options={SORT_OPTIONS} onChange={(v) => onChange({ sort: v })} />
            <Toggle active={filters.ieltsWaiver} onClick={() => onChange({ ieltsWaiver: !filters.ieltsWaiver })}>IELTS Waived</Toggle>
            <Toggle active={filters.noFee} onClick={() => onChange({ noFee: !filters.noFee })}>No App Fee</Toggle>
            <Toggle active={filters.eligibleOnly} onClick={() => onChange({ eligibleOnly: !filters.eligibleOnly })} accent="cyan">Eligible Only</Toggle>
          </div>
        )}
      </div>
    </div>
  );
}

function Select({ label, value, options, onChange }) {
  return (
    <label className="flex items-center gap-1.5 bg-slate-900/55 border border-white/10 rounded-lg px-2 py-1.5 text-xs text-slate-300">
      <span className="text-slate-500 hidden sm:inline">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="bg-transparent text-slate-200 text-xs outline-none cursor-pointer max-w-[140px]">
        {options.map((o) => <option key={o} value={o} className="bg-slate-900 text-slate-200">{o}</option>)}
      </select>
    </label>
  );
}

function Toggle({ active, onClick, children, accent = 'emerald' }) {
  const cls = active
    ? accent === 'cyan' ? 'bg-cyan-500/15 border-cyan-400/30 text-cyan-200' : 'bg-emerald-500/15 border-emerald-400/30 text-emerald-200'
    : 'bg-slate-900/45 border-white/10 text-slate-300 hover:bg-white/5';
  return <button onClick={onClick} className={`px-2.5 py-1.5 rounded-lg border text-xs transition ${cls}`}>{children}</button>;
}
