import { X, MapPin, Clock, GraduationCap } from 'lucide-react';
import { getCountry } from '../utils/scholarships';
import ScholarshipCard from './ScholarshipCard';

export default function CountryDrawer({ open, countryCode, scholarships, profile, tracker, compareIds, onClose, onToggleCompare, onSaveToTracker }) {
  const country = countryCode ? getCountry(countryCode) : null;
  return (
    <>
      <div className={`absolute inset-0 z-30 bg-slate-900/10 transition-opacity ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />
      <aside className={`absolute z-40 panel border-l border-slate-200 transition-transform duration-300 ease-out overflow-hidden
        ${open ? 'translate-x-0 translate-y-0' : 'translate-x-full md:translate-x-full translate-y-full md:translate-y-0'}
        right-0 top-auto md:top-0 bottom-0 md:bottom-0 w-full md:w-[460px] h-[75vh] md:h-full rounded-t-3xl md:rounded-none`}>
        <div className="h-full flex flex-col">
          <div className="p-4 border-b border-slate-200 bg-white/80">
            <div className="md:hidden w-10 h-1 rounded-full bg-slate-300 mx-auto mb-3" />
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-lg font-semibold text-slate-900">
                  <span className="text-2xl">{country?.flag || '🌍'}</span>
                  <span className="truncate">{country?.name || 'Select a country'}</span>
                </div>
                {country && (
                  <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
                    <InfoChip icon={GraduationCap} label="Matches" value={`${scholarships.length}`} />
                    <InfoChip icon={MapPin} label="Living/yr" value={`$${country.livingCost.toLocaleString()}`} />
                    <InfoChip icon={Clock} label="Post-study visa" value={country.visa} />
                  </div>
                )}
              </div>
              <button onClick={onClose} className="p-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-500"><X size={18} /></button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin bg-slate-50/40">
            {!countryCode && <div className="text-sm text-slate-500 py-12 text-center">Click a country on the globe to explore scholarships.</div>}
            {countryCode && scholarships.length === 0 && (
              <div className="text-sm text-slate-500 py-12 text-center panel rounded-xl">
                No scholarships match current filters in {country?.name}.
              </div>
            )}
            {scholarships.map((s) => (
              <ScholarshipCard
                key={s.id}
                scholarship={s}
                profile={profile}
                trackerEntry={tracker[s.id]}
                compared={compareIds.includes(s.id)}
                compareDisabled={!compareIds.includes(s.id) && compareIds.length >= 4}
                onToggleCompare={() => onToggleCompare(s.id)}
                onSaveToTracker={() => onSaveToTracker(s.id)}
              />
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}

function InfoChip({ icon: Icon, label, value }) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg px-2 py-1.5 min-w-0">
      <div className="flex items-center gap-1 text-slate-400 mb-0.5"><Icon size={11} />{label}</div>
      <div className="text-slate-700 truncate tabular-nums" title={String(value)}>{value}</div>
    </div>
  );
}
