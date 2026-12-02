import { useState } from 'react';
import { ExternalLink, CalendarPlus, Bookmark, BookmarkCheck, GitCompareArrows, ChevronDown, ChevronUp } from 'lucide-react';
import { deadlineLabel, deadlineStatus, exportICS, formatCurrency, formatDate, getCountry, isEligible, matchScore, netCost } from '../utils/scholarships';

export default function ScholarshipCard({ scholarship: s, profile, trackerEntry, compared, compareDisabled, onToggleCompare, onSaveToTracker }) {
  const [open, setOpen] = useState(false);
  const country = getCountry(s.country);
  const status = deadlineStatus(s.deadline, s.openDate);
  const dLabel = deadlineLabel(s.deadline, s.openDate);
  const match = matchScore(s, profile);
  const eligibility = isEligible(s, profile);
  const net = netCost(s);
  const profileActive = Boolean(profile.homeCountry || profile.degree || profile.gpa || profile.english !== 'None' || profile.budget !== '');
  const fundingSummary = `${s.funding}${s.stipendMonthly ? ` + ${formatCurrency(s.stipendMonthly)}/mo stipend` : ''}`;

  const statusCls = status === 'Closing Soon' ? 'text-amber-700 bg-amber-50 border-amber-100'
    : status === 'Upcoming' ? 'text-blue-700 bg-blue-50 border-blue-100'
    : status === 'Closed' ? 'text-slate-600 bg-slate-100 border-slate-200'
    : 'text-emerald-700 bg-emerald-50 border-emerald-100';

  const keyTag = s.ieltsWaiver ? 'IELTS Waived' : !s.appFee ? 'No App Fee' : s.funding;

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-semibold text-slate-900 leading-snug">{s.title}</h3>
          <p className="text-sm text-slate-500 mt-0.5">{s.provider} · {country.name}</p>
        </div>
        <div className={`shrink-0 px-2.5 py-1 rounded-full border text-[11px] font-medium tabular-nums ${statusCls}`}>{dLabel}</div>
      </div>

      <div className="mt-3 space-y-2">
        <div>
          <div className="text-[11px] uppercase tracking-wide text-slate-400">Funding coverage</div>
          <div className="text-sm font-medium text-slate-900">{fundingSummary}</div>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
          <span className="tabular-nums"><span className="text-slate-400">Deadline:</span> {formatDate(s.deadline)}</span>
          {profileActive && <span className={`tabular-nums ${eligibility.eligible ? 'text-emerald-700' : 'text-slate-500'}`}>{eligibility.eligible ? `${match}% match` : (eligibility.reasons[0] || 'Check eligibility')}</span>}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[11px] border border-slate-200">{keyTag}</span>
        <div className="flex-1" />
        <button onClick={onSaveToTracker} className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg border text-xs font-medium ${trackerEntry ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'}`}>
          {trackerEntry ? <BookmarkCheck size={14} /> : <Bookmark size={14} />} {trackerEntry ? 'Saved' : 'Save'}
        </button>
        <button onClick={onToggleCompare} disabled={compareDisabled} className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg border text-xs font-medium ${compared ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'} disabled:opacity-40 disabled:cursor-not-allowed`}>
          <GitCompareArrows size={14} /> {compared ? 'Comparing' : 'Compare'}
        </button>
      </div>

      <button onClick={() => setOpen((v) => !v)} className="mt-2 inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900 py-2">
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />} {open ? 'Hide details' : 'View eligibility & details'}
      </button>

      {open && (
        <div className="mt-1 pt-3 border-t border-slate-200 space-y-3 text-sm text-slate-600">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <KV label="Tuition" value={s.tuitionCoverage} />
            <KV label="Monthly stipend" value={s.stipendMonthly ? formatCurrency(s.stipendMonthly) : '—'} />
            <KV label="Net out-of-pocket/yr" value={net === 0 ? '$0 / full coverage' : formatCurrency(net)} />
            <KV label="Language" value={s.ieltsWaiver ? 'IELTS waiver possible' : 'IELTS/TOEFL typically required'} />
            <KV label="GPA requirement" value={`${s.gpaMin}%+`} />
            <KV label="Application fee" value={s.appFee ? 'Yes' : 'No fee'} />
          </div>
          <div>
            <div className="text-xs text-slate-400 mb-1">Documents</div>
            <div className="text-xs text-slate-600">{(s.docs || []).join(', ')}</div>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <button onClick={() => exportICS(s)} className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs"><CalendarPlus size={14} /> Export .ics</button>
            <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg bg-blue-700 text-white hover:bg-blue-800 text-xs font-medium"><ExternalLink size={14} /> Official portal</a>
          </div>
        </div>
      )}
    </article>
  );
}

function KV({ label, value }) {
  return (
    <div className="bg-slate-50 rounded-lg p-2 border border-slate-100 min-w-0">
      <div className="text-slate-400">{label}</div>
      <div className="text-slate-700 break-words tabular-nums">{value}</div>
    </div>
  );
}
