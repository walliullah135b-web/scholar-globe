import { RotateCcw, Pause, Play, Radar, Globe2, Wallet } from 'lucide-react';

const MODES = [
  { id: 'Scholarship Count', icon: Globe2, label: 'Scholarship Count' },
  { id: 'Deadline Radar', icon: Radar, label: 'Deadline Radar' },
  { id: 'Funding Surplus', icon: Wallet, label: 'Funding Surplus' },
];

export default function GlobeControls({ autoSpin, onToggleSpin, onResetCamera, mode, onModeChange }) {
  return (
    <div className="absolute bottom-4 left-3 md:left-4 z-20 flex flex-col gap-2 max-w-[calc(100vw-1.5rem)]">
      <div className="panel rounded-xl p-1.5 flex flex-wrap gap-1.5">
        {MODES.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => onModeChange(id)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-2 min-h-[44px] rounded-lg text-xs border transition ${mode === id ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-transparent text-slate-600 hover:bg-slate-50 hover:border-slate-200'}`}
            title={label}
          >
            <Icon size={14} />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>
      <div className="panel rounded-xl p-1.5 flex gap-1.5 w-fit">
        <button onClick={onToggleSpin} className="inline-flex items-center gap-1.5 px-2.5 py-2 min-h-[44px] rounded-lg text-xs text-slate-700 hover:bg-slate-50">
          {autoSpin ? <Pause size={14} /> : <Play size={14} />} Auto-spin: {autoSpin ? 'On' : 'Off'}
        </button>
        <button onClick={onResetCamera} className="inline-flex items-center gap-1.5 px-2.5 py-2 min-h-[44px] rounded-lg text-xs text-slate-700 hover:bg-slate-50">
          <RotateCcw size={14} /> Reset camera
        </button>
      </div>
    </div>
  );
}
