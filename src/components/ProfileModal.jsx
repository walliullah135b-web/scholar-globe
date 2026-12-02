import { useState } from 'react';
import { X, UserCircle2 } from 'lucide-react';
import { COUNTRIES } from '../data/countries';

const DEGREE_OPTIONS = ['', "Bachelor's", "Master's", 'PhD', 'Exchange'];
const ENGLISH_OPTIONS = ['None', 'IELTS / TOEFL Taken', 'English Proficiency Letter / Waiver Needed'];

export default function ProfileModal({ open, profile, onClose, onSave }) {
  if (!open) return null;
  return <ProfileModalInner key={JSON.stringify(profile) + 'open'} profile={profile} onClose={onClose} onSave={onSave} />;
}

function ProfileModalInner({ profile, onClose, onSave }) {
  const [draft, setDraft] = useState(profile);
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }));
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/15" onClick={onClose}>
      <div className="panel rounded-2xl w-full max-w-xl max-h-[90vh] overflow-auto scrollbar-thin animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <div className="p-5 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-lg font-semibold text-slate-900"><UserCircle2 size={20} className="text-blue-700" /> Eligibility Profile</div>
            <p className="text-sm text-slate-500 mt-1">Personalize matches, eligibility signals, and budget fit.</p>
          </div>
          <button onClick={onClose} className="p-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-4">
          <Field label="Nationality / Home Country">
            <select value={draft.homeCountry} onChange={(e) => set('homeCountry', e.target.value)} className="input">
              <option value="">Select country...</option>
              {Object.entries(COUNTRIES).sort((a, b) => a[1].name.localeCompare(b[1].name)).map(([code, c]) => (
                <option key={code} value={code}>{c.flag} {c.name}</option>
              ))}
            </select>
          </Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Target Degree Level">
              <select value={draft.degree} onChange={(e) => set('degree', e.target.value)} className="input">
                {DEGREE_OPTIONS.map((d) => <option key={d || 'any'} value={d}>{d || 'Any degree'}</option>)}
              </select>
            </Field>
            <Field label="GPA / Percentage">
              <input value={draft.gpa} onChange={(e) => set('gpa', e.target.value)} className="input" placeholder="e.g. 3.5, 85, 90%" />
            </Field>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="English Proficiency Status">
              <select value={draft.english} onChange={(e) => set('english', e.target.value)} className="input">
                {ENGLISH_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </Field>
            <Field label="Max Annual Out-of-Pocket Budget (USD)">
              <input value={draft.budget} onChange={(e) => set('budget', e.target.value.replace(/[^0-9]/g, ''))} className="input" placeholder="e.g. 10000" inputMode="numeric" />
            </Field>
          </div>
          <div className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-lg p-3">
            Match scores are estimates. Always verify requirements on the official scholarship portal.
          </div>
        </div>
        <div className="p-5 border-t border-slate-200 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2.5 min-h-[44px] rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm">Cancel</button>
          <button onClick={() => onSave(draft)} className="px-4 py-2.5 min-h-[44px] rounded-xl bg-blue-700 text-white hover:bg-blue-800 text-sm font-medium">Save Profile</button>
        </div>
      </div>
      <style>{`.input{width:100%;background:#fff;border:1px solid #CBD5E1;color:#0F172A;border-radius:.75rem;padding:.625rem .75rem;min-height:44px;font-size:.875rem;outline:none}.input:focus{border-color:#2563EB;box-shadow:0 0 0 3px rgba(37,99,235,.12)} .input option{background:#fff;color:#0F172A}`}</style>
    </div>
  );
}

function Field({ label, children }) {
  return <label className="block"><div className="text-sm text-slate-700 mb-1.5">{label}</div>{children}</label>;
}
