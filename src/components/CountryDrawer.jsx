import { X } from 'lucide-react';
import { getCountry } from '../utils/scholarships';
import ScholarshipCard from './ScholarshipCard';

export default function CountryDrawer({ open, countryCode, scholarships, profile, tracker, compareIds, onClose, onToggleCompare, onSaveToTracker }) {
  const country = countryCode ? getCountry(countryCode) : null;
  const fullyFunded = scholarships.filter((s) => s.funding === 'Fully Funded').length;

  return (
    <>
      <div className={`absolute inset-0 z-30 bg-slate-900/[0.03] transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />
      <aside className={`absolute z-40 glass-sheet transition-transform duration-300 ease-[cubic-bezier(.2,.8,.2,1)] overflow-hidden
        ${open ? 'translate-x-0 translate-y-0' : 'translate-x-full md:translate-x-full translate-y-full md:translate-y-0'}
        right-0 top-auto md:top-0 bottom-0 md:bottom-0 w-full md:w-[420px] h-[78vh] md:h-full rounded-t-[28px] md:rounded-none`}>
        <div className="h-full flex flex-col">
          <div className="px-6 pt-5 pb-5 border-b border-slate-200/80">
            <div className="md:hidden w-9 h-1 rounded-full bg-slate-300 mx-auto mb-4" />
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">{country?.flag || ''}</span>
                  <h2 className="text-[24px] font-semibold tracking-tight text-slate-900 truncate leading-tight">{country?.name || 'Select a country'}</h2>
                </div>
                {country && (
                  <div className="mt-2.5 flex items-center gap-3 text-[13px] text-slate-500 tabular-nums tracking-tight">
                    <span><span className="text-slate-900 font-medium">{scholarships.length}</span> scholarships</span>
                    <span className="text-slate-300">·</span>
                    <span><span className="text-slate-900 font-medium">{fullyFunded}</span> fully funded</span>
                  </div>
                )}
              </div>
              <button onClick={onClose} className="mt-0.5 p-1.5 -mr-1.5 rounded-full hover:bg-slate-100/80 text-slate-400 hover:text-slate-700 transition" aria-label="Close">
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto scrollbar-thin">
            {!countryCode && <div className="text-sm text-slate-400 py-16 text-center px-6">Click a country on the globe to explore scholarships.</div>}
            {countryCode && scholarships.length === 0 && (
              <div className="text-sm text-slate-500 py-16 text-center px-6">
                No scholarships match current filters in {country?.name}.
              </div>
            )}
            {scholarships.map((s, i) => (
              <ScholarshipCard
                key={s.id}
                scholarship={s}
                profile={profile}
                trackerEntry={tracker[s.id]}
                compared={compareIds.includes(s.id)}
                compareDisabled={!compareIds.includes(s.id) && compareIds.length >= 4}
                onToggleCompare={() => onToggleCompare(s.id)}
                onSaveToTracker={() => onSaveToTracker(s.id)}
                isLast={i === scholarships.length - 1}
              />
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
