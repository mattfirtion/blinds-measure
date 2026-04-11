import { RoomEntry, measurementToString } from '../types';

interface RoomCardProps {
  room: RoomEntry;
  index: number;
  onEdit: () => void;
  onDelete: () => void;
}

export function RoomCard({ room, index, onEdit, onDelete }: RoomCardProps) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-brand-500 text-white text-xs font-bold flex items-center justify-center">
            {index + 1}
          </div>
          <h3 className="font-semibold text-gray-800 text-sm truncate max-w-[140px]">
            {room.roomName || 'Unnamed Room'}
          </h3>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onEdit}
            className="p-1.5 rounded-lg text-gray-400 hover:text-brand-500 hover:bg-brand-50 transition-colors"
            aria-label="Edit room"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M9.5 2.5l2 2L4 12H2v-2L9.5 2.5z" stroke="currentColor" strokeWidth="1.3"
                    strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            onClick={onDelete}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors"
            aria-label="Delete room"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 4h10M5 4V2.5h4V4M5.5 6.5v4M8.5 6.5v4M3 4l.5 7.5a1 1 0 001 .5h5a1 1 0 001-.5L11 4"
                    stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      <div className="p-4 space-y-2">
        <div className="flex items-center gap-2">
          <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold
            ${room.mountType === 'inside' ? 'bg-brand-100 text-brand-700' : 'bg-orange-100 text-orange-700'}`}>
            {room.mountType === 'inside' ? '◈ Inside' : '◻ Outside'}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 pt-1">
          <Stat label="Width" value={measurementToString(room.finalWidth)} />
          <Stat label="Height" value={measurementToString(room.finalHeight)} />
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-gray-50 rounded-lg px-3 py-2">
      <p className="text-[10px] uppercase tracking-wide text-gray-400 font-medium">{label}</p>
      <p className="text-base font-bold text-gray-800 mt-0.5">{value}</p>
    </div>
  );
}
