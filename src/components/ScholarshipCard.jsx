import { useState } from 'react';
import { ExternalLink, CalendarPlus, Bookmark, BookmarkCheck, GitCompareArrows, ChevronDown, ChevronUp, CheckCircle2, AlertCircle } from 'lucide-react';
import { deadlineLabel, deadlineStatus, exportICS, formatCurrency, formatDate, getCountry, isEligible, matchScore, netCost } from '../utils/scholarships';

export default function ScholarshipCard({ scholarship: s, profile, trackerEntry, compared, compareDisabled, onToggleCompare, onSaveToTracker }) {
  const [open, setOpen] = useState(false);
  const country = getCountry(s.country);
  const status = deadlineStatus(s.deadline, s.openDate);
  const dLabel = deadlineLabel(s.deadline, s.openDate);
  const match = matchScore(s, profile);
  const eligibility = isEligible(s, profile);
  const net = netCost(s);
  const profileActive = profile.homeCountry || profile.degree || profile.gpa || profile.english !== 'None' || profile.budget !== '';

  const statusCls = status === 'Closing Soon' ? 'text-amber-300 bg-amber-400/10 border-amber-400/20'
    : status === 'Upcoming' ? 'text-cyan-300 bg-cyan-400/10 border-cyan-400/20'
    : status === 'Closed' ? 'text-rose-300 bg-rose-400/10 border-rose-400/20'
    : 'text-emerald-300 bg-emerald-400/10 border-emerald-400/20';

  return (
    <div className="bg-slate-900/45 border border-white/10 rounded-xl p-3.5 hover:border-white/20 transition">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap gap-1.5 mb-2">
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${s.funding === 'Fully Funded' ? 'bg-emerald-400/12 text-emerald-300 border-emerald-400/20' : s.funding === 'Full Tuition Only' ? 'bg-cyan-400/12 text-cyan-300 border-cyan-400/20' : 'bg-violet-400/12 text-violet-300 border-violet-400/20'}`}>{s.funding}</span>
            {profileActive && (
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium border ${eligibility.eligible ? 'bg-emerald-400/12 text-emerald-200 border-emerald-400/20' : 'bg-slate-400/10 text-slate-300 border-white/10'}`}>
                {eligibility.eligible ? `${match}% Match` : (eligibility.reasons[0] || 'Low match')}
              </span>
            )}
            {!s.appFee && <span className="px-2 py-0.5 rounded-full text-[10px] border bg-white/5 text-slate-300 border-white/10">No App Fee</span>}
            {s.ieltsWaiver && <span className="px-2 py-0.5 rounded-full text-[10px] border bg-white/5 text-slate-300 border-white/10">IELTS Waiver</span>}
          </div>
          <h3 className="font-semibold text-slate-100 leading-snug">{s.title}</h3>
          <p className="text-xs text-slate-400 mt-0.5">{s.provider} • {country.flag} {country.name}</p>
        </div>
        <div className={`shrink-0 px-2 py-1 rounded-lg border text-[11px] ${statusCls}`}>{dLabel}</div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="bg-white/[0.03] rounded-lg p-2 border border-white/5">
          <div className="text-slate-500">Deadline</div>
          <div className="text-slate-200">{formatDate(s.deadline)}</div>
        </div>
        <div className="bg-white/[0.03] rounded-lg p-2 border border-white/5">
          <div className="text-slate-500">Net Out-of-Pocket/yr</div>
          <div className={net === 0 ? 'text-emerald-300 font-medium' : 'text-slate-200'}>{net === 0 ? '$0 / Full Surplus' : formatCurrency(net)}</div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button onClick={() => setOpen((v) => !v)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-200 hover:bg-white/10">
          {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />} {open ? 'Hide details' : 'Details'}
        </button>
        <button onClick={onSaveToTracker} className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs ${trackerEntry ? 'bg-emerald-500/12 border-emerald-400/25 text-emerald-200' : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10'}`}>
          {trackerEntry ? <BookmarkCheck size={14} /> : <Bookmark size={14} />} {trackerEntry ? trackerEntry.status : 'Save to Tracker'}
        </button>
        <button onClick={onToggleCompare} disabled={compareDisabled} className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs ${compared ? 'bg-cyan-500/12 border-cyan-400/25 text-cyan-200' : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10'} disabled:opacity-40 disabled:cursor-not-allowed`}>
          <GitCompareArrows size={14} /> {compared ? 'Compared' : 'Compare'}
        </button>
      </div>

      {open && (
        <div className="mt-3 pt-3 border-t border-white/10 space-y-2.5 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <KV label="Tuition" value={s.tuitionCoverage} />
            <KV label="Monthly stipend" value={s.stipendMonthly ? formatCurrency(s.stipendMonthly) : '—'} />
            <KV label="Perks" value={(s.perks || []).join(', ') || '—'} />
            <KV label="Value/yr est." value={formatCurrency(s.fundingValue)} />
            <KV label="GPA requirement" value={`${s.gpaMin}%+`} />
            <KV label="Language" value={s.ieltsWaiver ? 'IELTS waiver/optional possible' : 'IELTS/TOEFL typically required'} />
          </div>
          <div>
            <div className="text-slate-500 mb-1">Required documents</div>
            <div className="flex flex-wrap gap-1.5">
              {(s.docs || []).map((d) => <span key={d} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/8 text-slate-300">{d}</span>)}
            </div>
          </div>
          <div>
            <div className="text-slate-500 mb-1">Eligibility snapshot</div>
            <div className="space-y-1">
              <div className="flex items-start gap-1.5 text-slate-300"><CheckCircle2 size={13} className="mt-0.5 text-emerald-400 shrink-0" />{s.nationalityEligible}</div>
              {!eligibility.eligible && eligibility.reasons.map((r) => (
                <div key={r} className="flex items-start gap-1.5 text-amber-200/90"><AlertCircle size={13} className="mt-0.5 text-amber-400 shrink-0" />{r}</div>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <button onClick={() => exportICS(s)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10"><CalendarPlus size={14} /> Export Deadline (.ics)</button>
            <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/12 border border-emerald-400/25 text-emerald-200 hover:bg-emerald-500/20"><ExternalLink size={14} /> Official Portal ↗</a>
          </div>
        </div>
      )}
    </div>
  );
}

function KV({ label, value }) {
  return (
    <div className="bg-white/[0.03] rounded-lg p-2 border border-white/5 min-w-0">
      <div className="text-slate-500">{label}</div>
      <div className="text-slate-200 break-words">{value}</div>
    </div>
  );
}
