import { X, Trash2, BookmarkCheck } from 'lucide-react';
import { formatDate, getCountry } from '../utils/scholarships';

const STAGES = ['Bookmarked', 'Preparing Docs', 'SOP Ready', 'Submitted'];

export default function TrackerDrawer({ open, items, onClose, onUpdate, onRemove }) {
  const counts = Object.fromEntries(STAGES.map((s) => [s, items.filter((i) => i.status === s).length]));
  return (
    <>
      <div className={`absolute inset-0 z-30 bg-black/20 transition-opacity ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />
      <aside className={`absolute z-40 top-0 right-0 h-full w-full md:w-[460px] glass transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="p-4 border-b border-white/10 flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-lg font-semibold"><BookmarkCheck size={19} className="text-cyan-300" /> Application Tracker</div>
              <p className="text-xs text-slate-400 mt-1">Track scholarships from saved to submitted.</p>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-white/5 text-slate-400"><X size={18} /></button>
          </div>
          <div className="p-4 border-b border-white/10 grid grid-cols-4 gap-2">
            {STAGES.map((s) => (
              <div key={s} className="bg-white/[0.03] border border-white/8 rounded-lg p-2 text-center">
                <div className="text-lg font-semibold text-slate-100">{counts[s]}</div>
                <div className="text-[10px] text-slate-400 leading-tight">{s}</div>
              </div>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
            {items.length === 0 && <div className="text-sm text-slate-400 text-center py-12">No saved scholarships yet. Use "Save to Tracker" on a scholarship card.</div>}
            {items.map(({ scholarship: s, status, note }) => {
              const c = getCountry(s.country);
              return (
                <div key={s.id} className="bg-slate-900/45 border border-white/10 rounded-xl p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-medium text-slate-100 leading-snug">{s.title}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{c.flag} {c.name} • Deadline {formatDate(s.deadline)}</div>
                    </div>
                    <button onClick={() => onRemove(s.id)} className="p-1.5 rounded-md hover:bg-rose-500/10 text-slate-500 hover:text-rose-300" title="Remove"><Trash2 size={15} /></button>
                  </div>
                  <div className="mt-3 grid gap-2">
                    <label className="text-xs text-slate-400">
                      Status
                      <select value={status} onChange={(e) => onUpdate(s.id, { status: e.target.value })} className="mt-1 w-full bg-slate-950/50 border border-white/10 rounded-lg px-2.5 py-2 text-sm text-slate-200 outline-none focus:border-cyan-400/40">
                        {STAGES.map((st) => <option key={st} value={st} className="bg-slate-900">{st}</option>)}
                      </select>
                    </label>
                    <label className="text-xs text-slate-400">
                      Notes
                      <textarea value={note || ''} onChange={(e) => onUpdate(s.id, { note: e.target.value })} rows={2} placeholder="SOP draft, recommender follow-up, portal login..." className="mt-1 w-full bg-slate-950/50 border border-white/10 rounded-lg px-2.5 py-2 text-sm text-slate-200 outline-none focus:border-cyan-400/40 resize-y" />
                    </label>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
}
