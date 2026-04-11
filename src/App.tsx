import React, { useState, useRef, useEffect } from "react";
import { ArrowLeft, Download, Plus, Printer, Upload } from "lucide-react";
import { RoomEntry, AppState, createRoom, measurementToString } from "./types";
import { RoomWizard } from "./components/RoomWizard";
import { RoomCard } from "./components/RoomCard";
import { PrintSummary } from "./components/PrintSummary";
import {
  DEFAULT_THEME,
  THEME_LABELS,
  THEME_PRESETS,
  ThemePreset,
} from "./theme";

const STORAGE_KEY = "blinds-measure-state";

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as AppState;
  } catch {
    /* ignore */
  }
  return { rooms: [], activeRoomId: null };
}

function saveState(state: AppState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

let nextId = Date.now();
function genId() {
  return `room-${nextId++}`;
}

export default function App() {
  const [theme, setTheme] = useState<ThemePreset>(DEFAULT_THEME);
  const [state, setState] = useState<AppState>(() => loadState());
  const [editingRoom, setEditingRoom] = useState<RoomEntry | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [showPrint, setShowPrint] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const { rooms } = state;
  const completedRooms = rooms.filter(
    (r) => r.finalWidth !== null && r.finalHeight !== null,
  );

  function updateState(next: AppState) {
    setState(next);
    saveState(next);
  }

  function addRoom() {
    const room = createRoom(genId());
    setEditingRoom(room);
    setIsNew(true);
  }

  function handleRoomUpdate(room: RoomEntry) {
    setEditingRoom(room);
  }

  function handleRoomComplete(room: RoomEntry) {
    let nextRooms: RoomEntry[];
    if (isNew) {
      nextRooms = [...rooms, room];
    } else {
      nextRooms = rooms.map((r) => (r.id === room.id ? room : r));
    }
    updateState({ rooms: nextRooms, activeRoomId: null });
    setEditingRoom(null);
    setIsNew(false);
  }

  function handleEditRoom(room: RoomEntry) {
    setEditingRoom({ ...room });
    setIsNew(false);
  }

  function handleDeleteRoom(id: string) {
    updateState({
      rooms: rooms.filter((r) => r.id !== id),
      activeRoomId: null,
    });
  }

  function handleCancelEdit() {
    setEditingRoom(null);
    setIsNew(false);
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `blinds-measurements-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importJSON() {
    fileInputRef.current?.click();
  }

  function handleFileImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const loaded = JSON.parse(evt.target?.result as string) as AppState;
        if (Array.isArray(loaded.rooms)) {
          updateState(loaded);
          setToast({
            message: `Loaded ${loaded.rooms.length} room(s) successfully.`,
            type: "success",
          });
        } else {
          setToast({ message: "Invalid file format.", type: "error" });
        }
      } catch {
        setToast({ message: "Could not parse JSON file.", type: "error" });
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  }

  if (showPrint) {
    return (
      <div
        className="min-h-screen bg-theme-canvas text-theme-text"
        data-theme={theme}
      >
        <div className="max-w-3xl mx-auto p-8">
          <div className="flex items-center justify-between mb-6 print:hidden">
            <h2 className="font-bold text-theme-text">Print Preview</h2>
            <div className="flex gap-2">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-brand-500 text-white rounded-lg text-sm font-semibold hover:bg-brand-600"
              >
                <span className="inline-flex items-center gap-2">
                  <Printer className="w-4 h-4" />
                  Print
                </span>
              </button>
              <button
                onClick={() => setShowPrint(false)}
                className="px-4 py-2 border border-theme-border rounded-lg text-sm font-medium text-theme-text hover:bg-theme-panelAlt"
              >
                <span className="inline-flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back
                </span>
              </button>
            </div>
          </div>
          <PrintSummary rooms={completedRooms} />
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-theme-canvas text-theme-text"
      data-theme={theme}
    >
      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-lg text-sm font-medium transition-all ${
            toast.type === "success"
              ? "bg-brand-500 text-white"
              : "bg-red-600 text-white"
          }`}
        >
          {toast.message}
          <button
            onClick={() => setToast(null)}
            className="ml-1 opacity-75 hover:opacity-100 text-base leading-none"
            aria-label="Dismiss"
          >
            ×
          </button>
        </div>
      )}
      {/* Top nav */}
      <header className="bg-theme-panel border-b border-theme-border shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <AppLogo />
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-theme-muted">
              Theme
            </label>
            <select
              value={theme}
              onChange={(e) => setTheme(e.target.value as ThemePreset)}
              className="rounded-lg border border-theme-border bg-theme-panelAlt text-theme-text text-xs px-2 py-1.5"
            >
              {THEME_PRESETS.map((preset) => (
                <option key={preset} value={preset}>
                  {THEME_LABELS[preset]}
                </option>
              ))}
            </select>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleFileImport}
              className="hidden"
            />
            <button
              onClick={importJSON}
              title="Import saved measurements"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-theme-border text-xs font-medium text-theme-text hover:bg-theme-panelAlt transition-colors"
            >
              <Upload className="w-3.5 h-3.5" />
              Import
            </button>
            {completedRooms.length > 0 && (
              <>
                <button
                  onClick={exportJSON}
                  title="Export measurements to JSON"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-theme-border text-xs font-medium text-theme-text hover:bg-theme-panelAlt transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export
                </button>
                <button
                  onClick={() => setShowPrint(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-500 text-white text-xs font-semibold hover:bg-brand-600 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print Summary
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Guide banner */}
        <div className="bg-theme-panel rounded-2xl shadow-sm border border-theme-border overflow-hidden">
          <div className="bg-gradient-to-r from-brand-600 to-brand-400 px-6 py-5">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-white text-2xl font-black uppercase tracking-tight">
                  Horizontal Measuring Guide
                </h1>
                <p className="text-brand-100 text-sm mt-1 flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <rect
                      x="1"
                      y="4"
                      width="12"
                      height="7"
                      rx="1"
                      fill="none"
                      stroke="white"
                      strokeWidth="1.2"
                    />
                    {[3, 5, 7, 9, 11].map((x) => (
                      <line
                        key={x}
                        x1={x}
                        y1="4"
                        x2={x}
                        y2={x % 4 === 3 ? "11" : "7"}
                        stroke="white"
                        strokeWidth="1"
                      />
                    ))}
                  </svg>
                  Use a <strong>steel tape measure</strong> — measure to the
                  nearest <strong>1/8"</strong>
                </p>
              </div>
              <SteelTapeIcon />
            </div>
          </div>

          {/* Steps overview */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-theme-border">
            <StepOverview
              n={1}
              title="Choose Mount Type"
              desc="Inside mount fits inside the frame. Outside mount covers the trim or mounts above."
            />
            <StepOverview
              n={2}
              title="Measure"
              desc={
                'Inside: 3 width + 3 height readings. Outside: 1 width + 1 height, add ~3" for coverage.'
              }
            />
            <StepOverview
              n={3}
              title="Record"
              desc="Save up to 6+ rooms below. Print a summary matching this measurement form."
            />
          </div>
        </div>

        {/* Wizard (editing) */}
        {editingRoom && (
          <div id="wizard">
            <RoomWizard
              room={editingRoom}
              onUpdate={handleRoomUpdate}
              onComplete={handleRoomComplete}
              onCancel={handleCancelEdit}
              isNew={isNew}
            />
          </div>
        )}

        {/* Room list */}
        {completedRooms.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-theme-text text-lg">
                Saved Rooms
                <span className="ml-2 bg-brand-100 text-brand-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                  {completedRooms.length}
                </span>
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {completedRooms.map((room, i) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  index={i}
                  onEdit={() => handleEditRoom(room)}
                  onDelete={() => handleDeleteRoom(room.id)}
                />
              ))}
            </div>
          </section>
        )}

        {/* Add room CTA */}
        {!editingRoom && (
          <button
            onClick={addRoom}
            className="w-full flex items-center justify-center gap-3 rounded-2xl border-2 border-dashed
                       border-theme-border bg-theme-panel hover:bg-theme-panelAlt hover:border-brand-400 py-6
                       text-brand-600 font-semibold text-sm transition-all group"
          >
            <div
              className="w-8 h-8 rounded-full bg-theme-panelAlt flex items-center justify-center
                            group-hover:bg-theme-panel transition-colors"
            >
              <Plus className="w-4 h-4" />
            </div>
            Add{completedRooms.length > 0 ? " Another" : " a"} Room
          </button>
        )}

        {/* Quick measurement summary table */}
        {completedRooms.length > 1 && (
          <section className="bg-theme-panel rounded-2xl border border-theme-border shadow-sm overflow-hidden">
            <div className="px-5 py-3 border-b border-theme-border bg-theme-panelAlt">
              <h3 className="font-semibold text-theme-text text-sm">
                Quick Summary
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs text-theme-muted uppercase tracking-wide border-b border-theme-border">
                    <th className="text-left px-5 py-2 font-medium">#</th>
                    <th className="text-left px-5 py-2 font-medium">Room</th>
                    <th className="text-left px-5 py-2 font-medium">Mount</th>
                    <th className="text-right px-5 py-2 font-medium">Width</th>
                    <th className="text-right px-5 py-2 font-medium">Height</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-theme-border">
                  {completedRooms.map((r, i) => (
                    <tr key={r.id} className="hover:bg-theme-panelAlt">
                      <td className="px-5 py-2 text-theme-muted">{i + 1}</td>
                      <td className="px-5 py-2 font-medium text-theme-text">
                        {r.roomName}
                      </td>
                      <td className="px-5 py-2">
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full font-medium
                          ${r.mountType === "inside" ? "bg-brand-50 text-brand-600" : "bg-orange-50 text-orange-600"}`}
                        >
                          {r.mountType === "inside" ? "Inside" : "Outside"}
                        </span>
                      </td>
                      <td className="px-5 py-2 text-right font-mono font-semibold text-theme-text">
                        {measurementToString(r.finalWidth)}
                      </td>
                      <td className="px-5 py-2 text-right font-mono font-semibold text-theme-text">
                        {measurementToString(r.finalHeight)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function AppLogo() {
  return (
    <div className="flex items-center gap-2">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        className="text-brand-600"
      >
        <rect width="28" height="28" rx="5" fill="currentColor" />
        {[5, 10, 15, 20].map((y) => (
          <rect
            key={y}
            x="4"
            y={y}
            width="20"
            height="2.5"
            rx="1.2"
            fill="white"
            opacity={y === 5 ? 1 : 0.65}
          />
        ))}
      </svg>
      <div>
        <p className="font-black text-base leading-none tracking-tight text-theme-text">
          BLINDS<span className="text-brand-500"> TRACKER</span>
        </p>
        <p className="text-[9px] text-theme-muted leading-none font-medium tracking-wide uppercase">
          Measurement Tracker
        </p>
      </div>
    </div>
  );
}

function StepOverview({
  n,
  title,
  desc,
}: {
  n: number;
  title: string;
  desc: string;
}) {
  return (
    <div className="px-5 py-4 flex gap-3">
      <div className="w-7 h-7 rounded-full bg-brand-500 text-white text-sm font-bold flex items-center justify-center shrink-0 mt-0.5">
        {n}
      </div>
      <div>
        <p className="font-semibold text-theme-text text-sm">{title}</p>
        <p className="text-xs text-theme-muted mt-0.5 leading-relaxed">
          {desc}
        </p>
      </div>
    </div>
  );
}

function SteelTapeIcon() {
  return (
    <svg
      width="52"
      height="36"
      viewBox="0 0 52 36"
      fill="none"
      className="opacity-90"
    >
      {/* Ruler */}
      <rect
        x="1"
        y="10"
        width="50"
        height="16"
        rx="2"
        fill="white"
        fillOpacity="0.2"
        stroke="white"
        strokeWidth="1"
      />
      {/* Ticks */}
      {Array.from({ length: 9 }).map((_, i) => (
        <line
          key={i}
          x1={2 + i * 6}
          y1="10"
          x2={2 + i * 6}
          y2={i % 4 === 0 ? "26" : "18"}
          stroke="white"
          strokeWidth={i % 4 === 0 ? "1.5" : "1"}
          opacity="0.7"
        />
      ))}
      {/* Fraction labels */}
      {["1/8", "1/4", "3/8", "1/2", "5/8", "3/4", "7/8"].map((label, i) => (
        <text
          key={i}
          x={5 + i * 6}
          y="8"
          fontSize="4"
          fill="white"
          opacity="0.8"
          textAnchor="middle"
        >
          {label}
        </text>
      ))}
      <text
        x="48"
        y="22"
        fontSize="8"
        fill="white"
        fontWeight="bold"
        textAnchor="end"
        opacity="0.9"
      >
        1"
      </text>
    </svg>
  );
}
