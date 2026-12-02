import { X, ExternalLink } from 'lucide-react';
import { formatCurrency, formatDate, getCountry, matchScore, netCost } from '../utils/scholarships';

export default function CompareModal({ open, items, profile, onClose, onRemove }) {
  if (!open) return null;
  const rows = [
    { label: 'Country', render: (s) => { const c = getCountry(s.country); return `${c.flag} ${c.name}`; } },
    { label: 'Funding', render: (s) => s.funding },
    { label: 'Tuition Coverage', render: (s) => s.tuitionCoverage },
    { label: 'Monthly Stipend', render: (s) => s.stipendMonthly ? formatCurrency(s.stipendMonthly) : '—' },
    { label: 'Est. Net Cost/Year', render: (s) => { const n = netCost(s); return n === 0 ? '$0 / full coverage' : formatCurrency(n); } },
    { label: 'IELTS Requirement', render: (s) => s.ieltsWaiver ? 'Waiver possible' : 'Typically required' },
    { label: 'Application Fee', render: (s) => s.appFee ? 'Yes' : 'No fee' },
    { label: 'Deadline', render: (s) => formatDate(s.deadline) },
    { label: 'Post-Study Work Visa', render: (s) => getCountry(s.country).visa },
    { label: 'Match Score', render: (s) => `${matchScore(s, profile)}%` },
  ];

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/[0.04]" onClick={onClose}>
      <div className="panel rounded-xl w-full max-w-6xl max-h-[90vh] overflow-hidden animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <div className="p-5 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 tracking-tight">Compare Scholarships</h2>
            <p className="text-sm text-slate-600 tabular-nums">Side-by-side comparison for {items.length} selected scholarship{items.length === 1 ? '' : 's'}.</p>
          </div>
          <button onClick={onClose} className="p-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded hover:bg-slate-100 text-slate-500"><X size={18} /></button>
        </div>
        <div className="overflow-auto max-h-[calc(90vh-88px)] scrollbar-thin bg-white">
          {items.length < 2 ? (
            <div className="p-10 text-center text-slate-500">Select at least 2 scholarships using "Compare" on scholarship cards.</div>
          ) : (
            <table className="w-full text-sm min-w-[720px]">
              <thead className="sticky top-0 bg-white z-10">
                <tr>
                  <th className="text-left p-3 border-b border-slate-200 text-slate-600 font-medium w-44">Criteria</th>
                  {items.map((s) => (
                    <th key={s.id} className="text-left p-3 border-b border-slate-200 align-top min-w-[220px]">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-slate-900 font-semibold leading-snug tracking-tight">{s.title}</div>
                          <div className="text-xs text-slate-600 font-normal mt-0.5">{s.provider}</div>
                        </div>
                        <button onClick={() => onRemove(s.id)} className="text-slate-400 hover:text-slate-700 p-1 min-w-[44px] min-h-[44px] inline-flex items-center justify-center"><X size={14} /></button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="odd:bg-slate-50">
                    <td className="p-3 border-b border-slate-200 text-slate-600 font-medium align-top">{row.label}</td>
                    {items.map((s) => <td key={s.id + row.label} className="p-3 border-b border-slate-200 text-slate-700 align-top tabular-nums">{row.render(s)}</td>)}
                  </tr>
                ))}
                <tr>
                  <td className="p-3 text-slate-600 font-medium">Official Portal</td>
                  {items.map((s) => (
                    <td key={s.id + 'url'} className="p-3">
                      <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800 font-medium"><ExternalLink size={14} /> Open</a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
