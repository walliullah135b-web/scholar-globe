import { X, ExternalLink } from 'lucide-react';
import { formatCurrency, formatDate, getCountry, matchScore, netCost } from '../utils/scholarships';

export default function CompareModal({ open, items, profile, onClose, onRemove }) {
  if (!open) return null;
  const rows = [
    { label: 'Country', render: (s) => { const c = getCountry(s.country); return `${c.flag} ${c.name}`; } },
    { label: 'Funding', render: (s) => s.funding },
    { label: 'Tuition Coverage', render: (s) => s.tuitionCoverage },
    { label: 'Monthly Stipend', render: (s) => s.stipendMonthly ? formatCurrency(s.stipendMonthly) : '—' },
    { label: 'Est. Net Cost/Year', render: (s) => { const n = netCost(s); return n === 0 ? '$0 / Full Surplus' : formatCurrency(n); } },
    { label: 'IELTS Requirement', render: (s) => s.ieltsWaiver ? 'Waiver/Optional possible' : 'Typically required' },
    { label: 'Application Fee', render: (s) => s.appFee ? 'Yes' : 'No' },
    { label: 'Deadline', render: (s) => formatDate(s.deadline) },
    { label: 'Post-Study Work Visa', render: (s) => getCountry(s.country).visa },
    { label: 'Match Score', render: (s) => `${matchScore(s, profile)}%` },
  ];

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/45" onClick={onClose}>
      <div className="glass rounded-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <div className="p-4 md:p-5 border-b border-white/10 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold">Compare Scholarships</h2>
            <p className="text-sm text-slate-400">Side-by-side comparison for {items.length} selected scholarship{items.length === 1 ? '' : 's'}.</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/5 text-slate-400"><X size={18} /></button>
        </div>
        <div className="overflow-auto max-h-[calc(90vh-88px)] scrollbar-thin">
          {items.length < 2 ? (
            <div className="p-10 text-center text-slate-400">Select at least 2 scholarships using "Compare" on scholarship cards.</div>
          ) : (
            <table className="w-full text-sm min-w-[720px]">
              <thead className="sticky top-0 bg-[#111827]/95 backdrop-blur z-10">
                <tr>
                  <th className="text-left p-3 border-b border-white/10 text-slate-400 font-medium w-44">Criteria</th>
                  {items.map((s) => (
                    <th key={s.id} className="text-left p-3 border-b border-white/10 align-top min-w-[220px]">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-slate-100 font-semibold leading-snug">{s.title}</div>
                          <div className="text-xs text-slate-400 font-normal mt-0.5">{s.provider}</div>
                        </div>
                        <button onClick={() => onRemove(s.id)} className="text-slate-500 hover:text-slate-200 p-1"><X size={14} /></button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="odd:bg-white/[0.015]">
                    <td className="p-3 border-b border-white/5 text-slate-400 font-medium align-top">{row.label}</td>
                    {items.map((s) => <td key={s.id + row.label} className="p-3 border-b border-white/5 text-slate-200 align-top">{row.render(s)}</td>)}
                  </tr>
                ))}
                <tr>
                  <td className="p-3 text-slate-400 font-medium">Official Portal</td>
                  {items.map((s) => (
                    <td key={s.id + 'url'} className="p-3">
                      <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200"><ExternalLink size={14} /> Open</a>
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
