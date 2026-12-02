import { Search, UserCircle2, BookmarkCheck, HelpCircle, Globe2 } from 'lucide-react';
import { getCountry } from '../utils/scholarships';

export default function TopNav({ filters, onSearch, onQueryChange, onOpenProfile, onOpenTracker, onOpenHelp, trackerCount, profile }) {
  const home = profile.homeCountry ? getCountry(profile.homeCountry) : null;
  return (
    <div className="absolute top-0 left-0 right-0 z-30 p-3 md:p-4">
      <div className="panel rounded-2xl px-3 md:px-4 py-3 flex flex-col lg:flex-row lg:items-center gap-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-blue-700 flex items-center justify-center shadow-sm">
              <Globe2 size={18} className="text-white" />
            </div>
            <div className="min-w-0">
              <div className="font-semibold tracking-tight text-slate-900 leading-tight">Scholar Globe</div>
              <div className="text-[11px] text-slate-500 truncate">Global scholarship finder</div>
            </div>
          </div>
          <div className="flex lg:hidden items-center gap-2">
            <IconBtn onClick={onOpenHelp} label="Guide"><HelpCircle size={17} /></IconBtn>
            <IconBtn onClick={onOpenProfile} label="Eligibility profile"><UserCircle2 size={17} /></IconBtn>
            <IconBtn onClick={onOpenTracker} label="Saved tracker" count={trackerCount}><BookmarkCheck size={17} /></IconBtn>
          </div>
        </div>

        <form className="flex-1 flex items-center gap-2" onSubmit={(e) => { e.preventDefault(); onSearch(filters.q); }}>
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={filters.q}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search country, degree, or university..."
              className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </form>

        <div className="hidden lg:flex items-center gap-2">
          <button onClick={onOpenProfile} className="inline-flex items-center gap-2 px-3 py-2 min-h-[44px] rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-sm">
            <UserCircle2 size={16} className="text-slate-500" />
            <span>{home ? `${home.flag} ${home.name}` : 'Eligibility Profile'}</span>
          </button>
          <button onClick={onOpenTracker} className="inline-flex items-center gap-2 px-3 py-2 min-h-[44px] rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 text-sm">
            <BookmarkCheck size={16} className="text-slate-500" /> Saved Tracker
            <CountBadge count={trackerCount} />
          </button>
          <button onClick={onOpenHelp} className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50" title="Guide" aria-label="Guide">
            <HelpCircle size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

function CountBadge({ count }) {
  return <span className={`min-w-5 h-5 px-1.5 rounded-full text-[11px] inline-flex items-center justify-center tabular-nums ${count > 0 ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'bg-slate-100 text-slate-500 border border-slate-200'}`}>{count}</span>;
}

function IconBtn({ onClick, children, count, label }) {
  return (
    <button onClick={onClick} aria-label={label} className="relative min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50">
      {children}
      {count > 0 && <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-blue-700 text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">{count}</span>}
    </button>
  );
}
