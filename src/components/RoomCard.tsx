import { useState } from "react";
import { RoomEntry, measurementToString } from "../types";
import { Pencil, Trash2 } from "lucide-react";

interface RoomCardProps {
  room: RoomEntry;
  index: number;
  onEdit: () => void;
  onDelete: () => void;
}

export function RoomCard({ room, index, onEdit, onDelete }: RoomCardProps) {
  const [confirming, setConfirming] = useState(false);

  return (
    <div className="bg-theme-panel rounded-xl border border-theme-border shadow-sm hover:shadow-md transition-shadow overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-theme-panelAlt border-b border-theme-border">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-brand-500 text-white text-xs font-bold flex items-center justify-center">
            {index + 1}
          </div>
          <h3 className="font-semibold text-theme-text text-sm truncate max-w-[140px]">
            {room.roomName || "Unnamed Room"}
          </h3>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onEdit}
            className="p-1.5 rounded-lg text-theme-muted hover:text-brand-300 hover:bg-theme-panel transition-colors"
            aria-label="Edit room"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          {confirming ? (
            <span className="flex items-center gap-1">
              <button
                type="button"
                onClick={onDelete}
                className="px-2 py-0.5 rounded-md bg-red-600 text-white text-xs font-semibold hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="px-2 py-0.5 rounded-md border border-theme-border text-xs font-medium text-theme-muted hover:bg-theme-panel transition-colors"
              >
                Cancel
              </button>
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="p-1.5 rounded-lg text-theme-muted hover:text-red-500 hover:bg-red-100 transition-colors"
              aria-label="Delete room"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="p-4 space-y-2">
        <div className="flex items-center gap-2">
          <span
            className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold
            ${room.mountType === "inside" ? "bg-brand-100 text-brand-700" : "bg-orange-100 text-orange-700"}`}
          >
            {room.mountType === "inside" ? "◈ Inside" : "◻ Outside"}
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
    <div className="bg-theme-panelAlt rounded-lg px-3 py-2">
      <p className="text-[10px] uppercase tracking-wide text-theme-muted font-medium">
        {label}
      </p>
      <p className="text-base font-bold text-theme-text mt-0.5">{value}</p>
    </div>
  );
}
