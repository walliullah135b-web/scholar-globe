import { ArrowRight } from 'lucide-react';
import { COUNTRIES } from '../data/countries';

const DEGREES = ["Bachelor's", "Master's", 'PhD'];

export default function HeroOverlay({ open, onClose, profile, onProfileChange }) {
  if (!open) return null;
  return (
    <div className="absolute bottom-6 left-4 md:left-6 z-[35] pointer-events-none animate-slide-up">
      <div className="hud-pill rounded-3xl p-5 md:p-6 max-w-[380px] pointer-events-auto">
        <div className="text-[11px] uppercase tracking-[0.16em] text-slate-400 mb-2">Scholar Globe</div>
        <h1 className="text-xl md:text-[22px] font-semibold tracking-tight text-slate-900 leading-snug">
          Explore global scholarships in real time.
        </h1>
        <p className="mt-2 text-sm text-slate-500 leading-relaxed">
          Track opportunities, eligibility, and deadlines across the world.
        </p>

        <div className="mt-5 space-y-3">
          <label className="block">
            <div className="text-xs text-slate-500 mb-1.5">Where are you applying from?</div>
            <select
              value={profile.homeCountry || ''}
              onChange={(e) => onProfileChange({ ...profile, homeCountry: e.target.value })}
              className="w-full bg-white/80 border border-slate-200/80 rounded-xl px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-400 transition"
            >
              <option value="">Select home country...</option>
              {Object.entries(COUNTRIES).sort((a, b) => a[1].name.localeCompare(b[1].name)).map(([code, c]) => (
                <option key={code} value={code}>{c.flag} {c.name}</option>
              ))}
            </select>
          </label>

          <div>
            <div className="text-xs text-slate-500 mb-1.5">Degree level</div>
            <div className="flex gap-1.5">
              {DEGREES.map((d) => (
                <button
                  key={d}
                  onClick={() => onProfileChange({ ...profile, degree: profile.degree === d ? '' : d })}
                  className={`flex-1 px-2 py-2 rounded-lg text-xs font-medium border transition ${profile.degree === d ? 'bg-slate-900 text-white border-slate-900' : 'bg-white/60 text-slate-600 border-slate-200 hover:border-slate-300'}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <button onClick={onClose} className="w-full mt-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition">
            Launch Globe <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
