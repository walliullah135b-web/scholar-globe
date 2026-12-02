import { Plus, Minus, RotateCcw } from 'lucide-react';

const PRESETS = [
  { label: 'Fully Funded', apply: { funding: 'Fully Funded' }, focus: { lat: 30, lng: 10, altitude: 2.1 } },
  { label: 'No IELTS', apply: { ieltsWaiver: true }, focus: { lat: 45, lng: 15, altitude: 1.9 } },
  { label: 'Closing Soon', apply: { deadline: 'Closing Soon', mode: 'Deadline Radar' }, focus: { lat: 20, lng: 0, altitude: 2.2 } },
  { label: 'Europe', apply: { field: 'All' }, focus: { lat: 50, lng: 10, altitude: 1.7 } },
];

export default function GlobeControls({ onResetCamera, onPreset }) {
  const zoom = (dir) => {
    // Access globe via DOM - controlled through App's ref; we use custom events as simple bridge
    window.dispatchEvent(new CustomEvent('sg-zoom', { detail: dir }));
  };

  return (
    <div className="absolute bottom-4 left-3 md:left-4 right-3 md:right-auto z-20 flex flex-col sm:flex-row items-start sm:items-center gap-2 pointer-events-none">
      <div className="hud-pill rounded-full px-1.5 py-1.5 flex items-center gap-1 pointer-events-auto overflow-x-auto max-w-full">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => onPreset(p)}
            className="px-3 py-1.5 rounded-full text-xs text-slate-600 hover:text-slate-900 hover:bg-white/70 whitespace-nowrap transition"
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="hud-pill rounded-full px-1 py-1 flex items-center gap-0.5 pointer-events-auto">
        <button onClick={() => zoom(-1)} className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-white/70" aria-label="Zoom in"><Plus size={14} /></button>
        <button onClick={() => zoom(1)} className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-white/70" aria-label="Zoom out"><Minus size={14} /></button>
        <div className="w-px h-4 bg-slate-200 mx-0.5" />
        <button onClick={onResetCamera} className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-white/70" aria-label="Reset view"><RotateCcw size={13} /></button>
      </div>
    </div>
  );
}
