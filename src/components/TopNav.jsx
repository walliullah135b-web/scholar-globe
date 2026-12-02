import { Search, UserCircle2, GitCompareArrows, BookmarkCheck, Sparkles, HelpCircle } from 'lucide-react';
import { getCountry } from '../utils/scholarships';

export default function TopNav({ filters, onSearch, onQueryChange, onOpenProfile, onOpenCompare, onOpenTracker, onOpenHelp, compareCount, trackerCount, profile }) {
  const home = profile.homeCountry ? getCountry(profile.homeCountry) : null;
  return (
    <div className="absolute top-0 left-0 right-0 z-30 p-3 md:p-4">
      <div className="glass rounded-2xl px-3 md:px-4 py-3 flex flex-col lg:flex-row lg:items-center gap-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Sparkles size={18} className="text-slate-950" />
            </div>
            <div className="min-w-0">
              <div className="font-semibold tracking-tight text-slate-100 leading-tight">Scholar Globe</div>
              <div className="text-[11px] text-slate-400 truncate">3D scholarship finder</div>
            </div>
          </div>
          <div className="flex lg:hidden items-center gap-2">
            <IconBtn onClick={onOpenHelp} label="Help"><HelpCircle size={17} /></IconBtn>
            <IconBtn onClick={onOpenProfile} label="Profile" count={home ? 1 : 0}><UserCircle2 size={17} /></IconBtn>
            <IconBtn onClick={onOpenCompare} label="Compare" count={compareCount}><GitCompareArrows size={17} /></IconBtn>
            <IconBtn onClick={onOpenTracker} label="Tracker" count={trackerCount}><BookmarkCheck size={17} /></IconBtn>
          </div>
        </div>

        <form
          className="flex-1 flex items-center gap-2"
          onSubmit={(e) => { e.preventDefault(); onSearch(filters.q); }}
        >
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={filters.q}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder={'Search country, scholarship, field, or "fully funded bachelor\'s no IELTS"'}
              className="w-full bg-slate-900/60 border border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-emerald-400/50 focus:ring-1 focus:ring-emerald-400/30"
            />
          </div>
          <button type="submit" className="hidden sm:inline-flex px-3.5 py-2.5 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-400/20 hover:bg-emerald-500/25 text-sm font-medium">
            Search
          </button>
        </form>

        <div className="hidden lg:flex items-center gap-2">
          <button onClick={onOpenHelp} className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 text-sm" title="Quick start">
            <HelpCircle size={16} /> Guide
          </button>
          <button onClick={onOpenProfile} className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-sm transition ${home ? 'bg-emerald-500/12 border-emerald-400/25 text-emerald-200' : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10'}`}>
            <UserCircle2 size={16} />
            <span>{home ? `${home.flag} My Profile` : 'My Profile / Eligibility'}</span>
          </button>
          <button onClick={onOpenCompare} className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 text-sm">
            <GitCompareArrows size={16} /> Compare
            <CountBadge count={compareCount} />
          </button>
          <button onClick={onOpenTracker} className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 text-sm">
            <BookmarkCheck size={16} /> My Tracker
            <CountBadge count={trackerCount} />
          </button>
        </div>
      </div>
    </div>
  );
}

function CountBadge({ count }) {
  return <span className={`min-w-5 h-5 px-1.5 rounded-full text-[11px] inline-flex items-center justify-center ${count > 0 ? 'bg-cyan-400/20 text-cyan-200' : 'bg-white/8 text-slate-400'}`}>{count}</span>;
}

function IconBtn({ onClick, children, count }) {
  return (
    <button onClick={onClick} className="relative p-2 rounded-lg bg-white/5 border border-white/10 text-slate-200">
      {children}
      {count > 0 && <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-cyan-400 text-slate-950 text-[10px] font-semibold flex items-center justify-center">{count}</span>}
    </button>
  );
}
