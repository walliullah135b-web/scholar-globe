import { Globe2, Sparkles, GraduationCap, Radar, Languages, ArrowRight, X } from 'lucide-react';
import { COUNTRIES } from '../data/countries';

const PRESETS = [
  {
    id: 'funded-2027',
    title: 'Fully Funded 2027 Awards',
    desc: 'Tuition, stipend, and travel coverage.',
    icon: GraduationCap,
    accent: 'emerald',
    apply: { funding: 'Fully Funded' },
    focus: { lat: 30, lng: 10, altitude: 2.1 },
  },
  {
    id: 'no-ielts-europe',
    title: 'No-IELTS European Programs',
    desc: 'Waiver-friendly options across Europe.',
    icon: Languages,
    accent: 'cyan',
    apply: { ieltsWaiver: true },
    focus: { lat: 50, lng: 12, altitude: 1.75 },
  },
  {
    id: 'stem',
    title: 'STEM & CS Scholarships',
    desc: 'Engineering, computing, and science.',
    icon: Sparkles,
    accent: 'emerald',
    apply: { field: 'STEM & CS' },
    focus: { lat: 25, lng: 20, altitude: 2.15 },
  },
  {
    id: 'closing-soon',
    title: 'Closing Soon (<30 Days)',
    desc: 'Deadlines approaching fast.',
    icon: Radar,
    accent: 'amber',
    apply: { deadline: 'Closing Soon', mode: 'Deadline Radar' },
    focus: { lat: 20, lng: 0, altitude: 2.2 },
  },
];

export default function HeroOverlay({ open, onClose, onPreset, profile, onProfileChange }) {
  if (!open) return null;
  return (
    <div className="absolute inset-0 z-[35] flex items-center justify-center p-4 md:p-6">
      <div className="absolute inset-0 bg-[#090D16]/45 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative w-full max-w-5xl glass rounded-3xl overflow-hidden animate-slide-up border border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(16,185,129,0.16),transparent_45%),radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.14),transparent_40%)] pointer-events-none" />
        <button onClick={onClose} className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10" aria-label="Close">
          <X size={18} />
        </button>

        <div className="relative p-6 md:p-8 lg:p-10 grid lg:grid-cols-[1.1fr_.9fr] gap-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-200 text-xs font-medium mb-4">
              <Globe2 size={14} /> Interactive 3D Scholarship Discovery
            </div>
            <h1 className="text-3xl md:text-5xl font-semibold tracking-tight text-slate-50 leading-[1.05]">
              Find scholarships
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-cyan-300">across the world.</span>
            </h1>
            <p className="mt-4 text-slate-300 text-sm md:text-base max-w-xl leading-relaxed">
              Spin a live 3D globe, filter real scholarship opportunities, and instantly see eligibility matches based on your profile.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button onClick={onClose} className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-semibold hover:brightness-110 shadow-lg shadow-emerald-500/20">
                Explore the Globe <ArrowRight size={16} />
              </button>
              <div className="flex-1">
                <label className="block text-xs text-slate-400 mb-1.5">Set your home country to unlock 3D flight arcs & eligibility scores</label>
                <select
                  value={profile.homeCountry || ''}
                  onChange={(e) => onProfileChange({ ...profile, homeCountry: e.target.value })}
                  className="w-full bg-slate-900/70 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-emerald-400/40"
                >
                  <option value="">Select nationality / home country...</option>
                  {Object.entries(COUNTRIES).sort((a, b) => a[1].name.localeCompare(b[1].name)).map(([code, c]) => (
                    <option key={code} value={code}>{c.flag} {c.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />34 curated scholarships</span>
              <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />15 countries</span>
              <span className="inline-flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-amber-400" />Smart eligibility matching</span>
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.18em] text-slate-400 mb-3">Quick entry</div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {PRESETS.map((p) => {
                const Icon = p.icon;
                const accent = p.accent === 'amber'
                  ? 'hover:border-amber-400/30 hover:bg-amber-400/[0.06]'
                  : p.accent === 'cyan'
                  ? 'hover:border-cyan-400/30 hover:bg-cyan-400/[0.06]'
                  : 'hover:border-emerald-400/30 hover:bg-emerald-400/[0.06]';
                const iconCls = p.accent === 'amber' ? 'text-amber-300 bg-amber-400/10 border-amber-400/20'
                  : p.accent === 'cyan' ? 'text-cyan-300 bg-cyan-400/10 border-cyan-400/20'
                  : 'text-emerald-300 bg-emerald-400/10 border-emerald-400/20';
                return (
                  <button
                    key={p.id}
                    onClick={() => onPreset(p)}
                    className={`text-left p-4 rounded-2xl bg-white/[0.03] border border-white/10 transition group ${accent}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${iconCls}`}>
                        <Icon size={17} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-medium text-slate-100 flex items-center justify-between gap-2">
                          <span>{p.title}</span>
                          <ArrowRight size={14} className="text-slate-500 group-hover:text-slate-200 group-hover:translate-x-0.5 transition" />
                        </div>
                        <div className="text-xs text-slate-400 mt-0.5">{p.desc}</div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
