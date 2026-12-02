import { X, Trash2, BookmarkCheck } from 'lucide-react';
import { formatDate, getCountry } from '../utils/scholarships';

const STAGES = ['Bookmarked', 'Preparing Docs', 'SOP Ready', 'Submitted'];

export default function TrackerDrawer({ open, items, onClose, onUpdate, onRemove }) {
  const counts = Object.fromEntries(STAGES.map((s) => [s, items.filter((i) => i.status === s).length]));
  return (
    <>
      <div className={`absolute inset-0 z-30 bg-slate-900/10 transition-opacity ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />
      <aside className={`absolute z-40 top-0 right-0 h-full w-full md:w-[460px] panel transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="p-4 border-b border-slate-200 flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-lg font-semibold text-slate-900"><BookmarkCheck size={19} className="text-blue-700" /> Saved Tracker</div>
              <p className="text-xs text-slate-500 mt-1">Track scholarships from saved to submitted.</p>
            </div>
            <button onClick={onClose} className="p-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500"><X size={18} /></button>
          </div>
          <div className="p-4 border-b border-slate-200 grid grid-cols-4 gap-2 bg-white">
            {STAGES.map((s) => (
              <div key={s} className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-center">
                <div className="text-lg font-semibold text-slate-900 tabular-nums">{counts[s]}</div>
                <div className="text-[10px] text-slate-500 leading-tight">{s}</div>
              </div>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin bg-slate-50/40">
            {items.length === 0 && <div className="text-sm text-slate-500 text-center py-12">No saved scholarships yet. Use "Save" on a scholarship card.</div>}
            {items.map(({ scholarship: s, status, note }) => {
              const c = getCountry(s.country);
              return (
                <div key={s.id} className="bg-white border border-slate-200 rounded-xl p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-medium text-slate-900 leading-snug">{s.title}</div>
                      <div className="text-xs text-slate-500 mt-0.5">{c.flag} {c.name} · Deadline {formatDate(s.deadline)}</div>
                    </div>
                    <button onClick={() => onRemove(s.id)} className="p-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md hover:bg-red-50 text-slate-400 hover:text-red-600" title="Remove"><Trash2 size={15} /></button>
                  </div>
                  <div className="mt-3 grid gap-2">
                    <label className="text-xs text-slate-500">
                      Status
                      <select value={status} onChange={(e) => onUpdate(s.id, { status: e.target.value })} className="mt-1 w-full bg-white border border-slate-200 rounded-lg px-2.5 py-2.5 min-h-[44px] text-sm text-slate-800 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100">
                        {STAGES.map((st) => <option key={st} value={st}>{st}</option>)}
                      </select>
                    </label>
                    <label className="text-xs text-slate-500">
                      Notes
                      <textarea value={note || ''} onChange={(e) => onUpdate(s.id, { note: e.target.value })} rows={2} placeholder="SOP draft, recommender follow-up, portal login..." className="mt-1 w-full bg-white border border-slate-200 rounded-lg px-2.5 py-2 text-sm text-slate-800 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 resize-y" />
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
