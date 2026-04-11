import { MountType } from '../types';

interface MountTypeSelectorProps {
  value: MountType | null;
  onChange: (t: MountType) => void;
}

export function MountTypeSelector({ value, onChange }: MountTypeSelectorProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <MountOption
        type="inside"
        selected={value === 'inside'}
        onSelect={() => onChange('inside')}
        title="Inside Mount"
        description="Window treatments are most commonly installed on the inside of the window frame."
        icon={<InsideMountIcon />}
      />
      <MountOption
        type="outside"
        selected={value === 'outside'}
        onSelect={() => onChange('outside')}
        title="Outside Mount"
        description="Occasionally you will need to mount your window treatments outside the window frame. These treatments are mounted directly to the trim or above the windows."
        icon={<OutsideMountIcon />}
      />
    </div>
  );
}

interface MountOptionProps {
  type: MountType;
  selected: boolean;
  onSelect: () => void;
  title: string;
  description: string;
  icon: React.ReactNode;
}

function MountOption({ selected, onSelect, title, description, icon }: MountOptionProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex items-start gap-4 rounded-xl border-2 p-4 text-left transition-all
        ${selected
          ? 'border-brand-500 bg-brand-50 shadow-md ring-2 ring-brand-200'
          : 'border-gray-200 bg-white hover:border-brand-300 hover:bg-brand-50/40'
        }`}
    >
      <div className="shrink-0 mt-0.5">{icon}</div>
      <div>
        <p className={`font-semibold text-sm ${selected ? 'text-brand-700' : 'text-gray-800'}`}>
          {title}
        </p>
        <p className="text-xs text-gray-500 mt-1 leading-relaxed">{description}</p>
      </div>
      <div className="ml-auto shrink-0 mt-0.5">
        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center
          ${selected ? 'border-brand-500 bg-brand-500' : 'border-gray-300 bg-white'}`}>
          {selected && (
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M2 5L4.5 7.5L8 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
      </div>
    </button>
  );
}

function InsideMountIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Window frame */}
      <rect x="8" y="6" width="40" height="44" rx="2" fill="#e0efff" stroke="#0d7cf2" strokeWidth="2"/>
      {/* Inner frame */}
      <rect x="14" y="12" width="28" height="32" rx="1" fill="white" stroke="#0d7cf2" strokeWidth="1.5"/>
      {/* Blind slats */}
      {[14, 18, 22, 26, 30, 34].map((y, i) => (
        <line key={i} x1="15" y1={y} x2="41" y2={y} stroke="#7bbcff" strokeWidth="2"/>
      ))}
      {/* Valance */}
      <rect x="14" y="12" width="28" height="5" rx="1" fill="#3b9bff"/>
    </svg>
  );
}

function OutsideMountIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Wall */}
      <rect x="8" y="6" width="40" height="44" rx="2" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1.5"/>
      {/* Window opening (smaller) */}
      <rect x="16" y="18" width="24" height="22" rx="1" fill="#bfdbfe" stroke="#93c5fd" strokeWidth="1.5"/>
      {/* Blind (covers more than window) */}
      <rect x="8" y="10" width="40" height="5" rx="1" fill="#3b9bff"/>
      {[16, 20, 24, 28, 32].map((y, i) => (
        <line key={i} x1="9" y1={y} x2="47" y2={y} stroke="#7bbcff" strokeWidth="2"/>
      ))}
    </svg>
  );
}
