import { useState } from 'react';
import { Bookmark, ArrowUpRight, ChevronDown } from 'lucide-react';
import { deadlineLabel, deadlineStatus, formatCurrency, formatDate, getCountry, isEligible, matchScore, netCost } from '../utils/scholarships';

export default function ScholarshipCard({ scholarship: s, profile, trackerEntry, compared, compareDisabled, onToggleCompare, onSaveToTracker, isLast }) {
  const [open, setOpen] = useState(false);
  const country = getCountry(s.country);
  const status = deadlineStatus(s.deadline, s.openDate);
  const dLabel = deadlineLabel(s.deadline, s.openDate);
  const match = matchScore(s, profile);
  const eligibility = isEligible(s, profile);
  const net = netCost(s);
  const profileActive = Boolean(profile.homeCountry || profile.degree || profile.gpa || profile.english !== 'None' || profile.budget !== '');
  const fundingText = s.stipendMonthly ? `${s.funding} + ${formatCurrency(s.stipendMonthly)}/mo` : s.funding;

  const dotColor = status === 'Closing Soon' ? 'bg-amber-500' : status === 'Closed' ? 'bg-slate-300' : 'bg-emerald-500';
  const statusText = status === 'Closing Soon' ? 'text-amber-600' : status === 'Closed' ? 'text-slate-400' : 'text-emerald-600';

  return (
    <div className={`${!isLast ? 'border-b border-slate-200/70' : ''}`}>
      <div className="px-5 py-4 hover:bg-slate-50/50 transition-colors group">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-0.5">
              <h3 className="text-[15px] font-semibold text-slate-900 leading-snug truncate">{s.title}</h3>
            </div>
            <div className="flex items-center gap-1.5 text-[13px] text-slate-500">
              <span className="truncate">{s.provider}</span>
              <span className="text-slate-300">·</span>
              <span className={`inline-flex items-center gap-1 shrink-0 tabular-nums ${statusText}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
                {dLabel}
              </span>
            </div>
          </div>
          <button
            onClick={onSaveToTracker}
            className={`shrink-0 p-1.5 -mr-1.5 rounded-md transition ${trackerEntry ? 'text-blue-600' : 'text-slate-300 hover:text-slate-600'}`}
            aria-label={trackerEntry ? 'Saved' : 'Save'}
          >
            <Bookmark size={16} fill={trackerEntry ? 'currentColor' : 'none'} />
          </button>
        </div>

        <div className="mt-2 text-[13px] font-medium text-blue-600">
          {fundingText}
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            {s.degreeLevels.slice(0, 2).map((d) => (
              <span key={d} className="px-2 py-0.5 rounded text-[11px] text-slate-500 bg-slate-100/80">{d}</span>
            ))}
            {s.ieltsWaiver && <span className="px-2 py-0.5 rounded text-[11px] text-slate-500 bg-slate-100/80">IELTS Waived</span>}
            {!s.appFee && <span className="px-2 py-0.5 rounded text-[11px] text-slate-500 bg-slate-100/80">No Fee</span>}
            {profileActive && eligibility.eligible && <span className="px-2 py-0.5 rounded text-[11px] text-emerald-700 bg-emerald-50 tabular-nums">{match}% match</span>}
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={onToggleCompare}
              disabled={compareDisabled}
              className={`text-[11px] px-2 py-1 rounded transition ${compared ? 'text-blue-600 font-medium' : 'text-slate-400 hover:text-slate-600'} disabled:opacity-30`}
            >
              {compared ? 'Comparing' : 'Compare'}
            </button>
            <button onClick={() => setOpen((v) => !v)} className="inline-flex items-center gap-0.5 text-[11px] text-slate-400 hover:text-slate-700 px-1.5 py-1 rounded transition">
              Details <ChevronDown size={12} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="px-5 pb-4 -mt-1 animate-fade-in">
          <div className="bg-slate-50/70 rounded-xl p-3.5 space-y-3 text-[13px]">
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              <Detail label="Deadline" value={formatDate(s.deadline)} />
              <Detail label="Net cost/yr" value={net === 0 ? '$0 (covered)' : formatCurrency(net)} />
              <Detail label="Language" value={s.ieltsWaiver ? 'IELTS waiver possible' : 'IELTS/TOEFL required'} />
              <Detail label="GPA" value={`${s.gpaMin}%+`} />
            </div>
            <div className="flex items-center gap-2 pt-1">
              <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium text-xs">
                Official application <ArrowUpRight size={13} />
              </a>
              <span className="text-slate-300">·</span>
              <span className="text-xs text-slate-400">{country.name}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div>
      <div className="text-[11px] text-slate-400 mb-0.5">{label}</div>
      <div className="text-slate-700 tabular-nums">{value}</div>
    </div>
  );
}
