import { ArrowRight, X, Globe2 } from 'lucide-react';
import { COUNTRIES } from '../data/countries';

const PRESETS = [
  { id: 'funded-2027', title: 'Fully Funded 2027 Awards', apply: { funding: 'Fully Funded' }, focus: { lat: 30, lng: 10, altitude: 2.1 } },
  { id: 'no-ielts-europe', title: 'No-IELTS European Programs', apply: { ieltsWaiver: true }, focus: { lat: 50, lng: 12, altitude: 1.75 } },
  { id: 'stem', title: 'STEM & CS Scholarships', apply: { field: 'STEM & CS' }, focus: { lat: 25, lng: 20, altitude: 2.15 } },
  { id: 'closing-soon', title: 'Closing Soon (<30 Days)', apply: { deadline: 'Closing Soon', mode: 'Deadline Radar' }, focus: { lat: 20, lng: 0, altitude: 2.2 } },
];

export default function HeroOverlay({ open, onClose, onPreset, profile, onProfileChange }) {
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-[35] flex items-center justify-center p-4 md:p-6">
      <div className="absolute inset-0 bg-slate-900/10" onClick={onClose} />
      <div className="relative w-full max-w-3xl panel rounded-3xl overflow-hidden animate-slide-up">
        <button onClick={onClose} className="absolute top-4 right-4 z-10 p-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500" aria-label="Close">
          <X size={18} />
        </button>

        <div className="p-6 md:p-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-medium mb-4">
            <Globe2 size={14} /> Scholarship discovery
          </div>
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900 leading-tight">
            Find scholarships that fit your profile.
          </h1>
          <p className="mt-3 text-slate-600 text-sm md:text-base max-w-2xl leading-relaxed">
            Explore global opportunities on an interactive map, filter by what matters, and quickly see eligibility based on your home country.
          </p>

          <div className="mt-6 grid md:grid-cols-[1fr_auto] gap-3 items-end">
            <label className="block">
              <div className="text-sm text-slate-700 mb-1.5">Your home country</div>
              <select
                value={profile.homeCountry || ''}
                onChange={(e) => onProfileChange({ ...profile, homeCountry: e.target.value })}
                className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 min-h-[44px] text-sm text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select country...</option>
                {Object.entries(COUNTRIES).sort((a, b) => a[1].name.localeCompare(b[1].name)).map(([code, c]) => (
                  <option key={code} value={code}>{c.flag} {c.name}</option>
                ))}
              </select>
            </label>
            <button onClick={onClose} className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-blue-700 text-white font-medium hover:bg-blue-800 shadow-sm">
              Explore Scholarships <ArrowRight size={16} />
            </button>
          </div>

          <div className="mt-6">
            <div className="text-xs uppercase tracking-[0.14em] text-slate-400 mb-2.5">Quick start</div>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => onPreset(p)}
                  className="px-3 py-2 min-h-[44px] rounded-full bg-white border border-slate-200 text-sm text-slate-700 hover:bg-slate-50 hover:border-slate-300"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
