import {
  RoomEntry,
  MountType,
  InsideMeasurements,
  OutsideMeasurements,
  computeFinalInsideMeasurements,
  measurementToString,
} from "../types";
import { MountTypeSelector } from "./MountTypeSelector";
import { InsideMountForm } from "./InsideMountForm";
import { OutsideMountForm } from "./OutsideMountForm";

interface RoomWizardProps {
  room: RoomEntry;
  onUpdate: (room: RoomEntry) => void;
  onComplete: (room: RoomEntry) => void;
  onCancel: () => void;
  isNew: boolean;
}

export function RoomWizard({
  room,
  onUpdate,
  onComplete,
  onCancel,
  isNew,
}: RoomWizardProps) {
  const step = room.step;

  function setStep(s: 1 | 2 | 3) {
    onUpdate({ ...room, step: s });
  }

  function setRoomName(name: string) {
    onUpdate({ ...room, roomName: name });
  }

  function setMountType(t: MountType) {
    onUpdate({ ...room, mountType: t });
  }

  function setInsideMeasurements(m: InsideMeasurements) {
    onUpdate({ ...room, insideMeasurements: m });
  }

  function setOutsideMeasurements(m: OutsideMeasurements) {
    onUpdate({ ...room, outsideMeasurements: m });
  }

  function handleFinalize() {
    let finalWidth = room.finalWidth;
    let finalHeight = room.finalHeight;

    if (room.mountType === "inside") {
      const calc = computeFinalInsideMeasurements(room.insideMeasurements);
      finalWidth = calc.finalWidth;
      finalHeight = calc.finalHeight;
    } else if (room.mountType === "outside") {
      finalWidth = room.outsideMeasurements.width;
      finalHeight = room.outsideMeasurements.height;
    }

    onComplete({ ...room, finalWidth, finalHeight, step: 3 });
  }

  const canAdvanceStep1 =
    room.roomName.trim().length > 0 && room.mountType !== null;
  const canFinalize =
    room.mountType === "inside"
      ? room.insideMeasurements.widths.some((w) => w.whole > 0) &&
        room.insideMeasurements.heights.some((h) => h.whole > 0)
      : room.outsideMeasurements.width.whole > 0 &&
        room.outsideMeasurements.height.whole > 0;

  return (
    <div className="bg-theme-panel rounded-2xl shadow-xl border border-theme-border overflow-hidden">
      {/* Wizard header */}
      <div className="bg-gradient-to-r from-brand-600 to-brand-500 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-white font-bold text-lg">
              {isNew ? "Add New Room" : `Edit: ${room.roomName || "Room"}`}
            </h2>
            <p className="text-brand-100 text-xs mt-0.5">
              Follow the steps to record accurate measurements
            </p>
          </div>
          <button
            onClick={onCancel}
            className="text-brand-100 hover:text-white transition-colors p-1 rounded-lg hover:bg-brand-700"
            aria-label="Cancel"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M5 5l10 10M15 5L5 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Step progress */}
        <div className="flex items-center gap-2 mt-4">
          {([1, 2, 3] as const).map((s) => (
            <React.Fragment key={s}>
              <div
                className={`flex items-center gap-1.5 cursor-pointer ${s < step ? "cursor-pointer" : ""}`}
                onClick={() => {
                  if (s < step || (s === 2 && canAdvanceStep1)) setStep(s);
                }}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all
                  ${
                    step === s
                      ? "bg-white text-brand-600 shadow-lg"
                      : step > s
                        ? "bg-brand-300 text-white"
                        : "bg-brand-700 text-brand-300"
                  }`}
                >
                  {step > s ? (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path
                        d="M2 6l3 3 5-5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    s
                  )}
                </div>
                <span
                  className={`text-xs font-medium hidden sm:block ${step === s ? "text-white" : "text-brand-200"}`}
                >
                  {s === 1 ? "Room & Mount" : s === 2 ? "Measure" : "Review"}
                </span>
              </div>
              {s < 3 && (
                <div
                  className={`flex-1 h-0.5 rounded ${step > s ? "bg-brand-300" : "bg-brand-700"}`}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Step content */}
      <div className="p-6">
        {step === 1 && (
          <Step1
            roomName={room.roomName}
            mountType={room.mountType}
            onRoomName={setRoomName}
            onMountType={setMountType}
          />
        )}
        {step === 2 && room.mountType === "inside" && (
          <InsideMountForm
            value={room.insideMeasurements}
            onChange={setInsideMeasurements}
          />
        )}
        {step === 2 && room.mountType === "outside" && (
          <OutsideMountForm
            value={room.outsideMeasurements}
            onChange={setOutsideMeasurements}
          />
        )}
        {step === 3 && <ReviewStep room={room} />}
      </div>

      {/* Navigation */}
      <div className="border-t border-theme-border px-6 py-4 flex justify-between items-center bg-theme-panelAlt">
        <button
          onClick={() =>
            step > 1 ? setStep((step - 1) as 1 | 2 | 3) : onCancel()
          }
          className="px-4 py-2 rounded-lg border border-theme-border text-sm font-medium text-theme-text
                     hover:bg-theme-panel transition-colors"
        >
          {step === 1 ? "Cancel" : "← Back"}
        </button>

        {step < 3 ? (
          <button
            onClick={() => setStep((step + 1) as 2 | 3)}
            disabled={step === 1 ? !canAdvanceStep1 : false}
            className="px-5 py-2 rounded-lg bg-brand-500 text-white text-sm font-semibold
                       hover:bg-brand-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Next →
          </button>
        ) : (
          <button
            onClick={handleFinalize}
            disabled={!canFinalize}
            className="px-5 py-2 rounded-lg bg-green-600 text-white text-sm font-semibold
                       hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            ✓ Save Room
          </button>
        )}
      </div>
    </div>
  );
}

interface Step1Props {
  roomName: string;
  mountType: MountType | null;
  onRoomName: (n: string) => void;
  onMountType: (t: MountType) => void;
}

function Step1({ roomName, mountType, onRoomName, onMountType }: Step1Props) {
  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-theme-text mb-1.5">
          Room Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={roomName}
          onChange={(e) => onRoomName(e.target.value)}
          placeholder="e.g. Living Room, Master Bedroom..."
          className="w-full rounded-xl border border-theme-border bg-theme-panelAlt text-theme-text px-4 py-2.5 text-sm
                     focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
        />
      </div>
      <div>
        <p className="text-sm font-semibold text-theme-text mb-2">
          Mount Type <span className="text-red-500">*</span>
        </p>
        <MountTypeSelector value={mountType} onChange={onMountType} />
      </div>
    </div>
  );
}

function ReviewStep({ room }: { room: RoomEntry }) {
  const finalWidth =
    room.mountType === "inside"
      ? computeFinalInsideMeasurements(room.insideMeasurements).finalWidth
      : room.outsideMeasurements.width;
  const finalHeight =
    room.mountType === "inside"
      ? computeFinalInsideMeasurements(room.insideMeasurements).finalHeight
      : room.outsideMeasurements.height;

  return (
    <div className="space-y-5">
      <div className="rounded-xl bg-green-950/40 border border-green-700 p-4">
        <div className="flex items-center gap-2 mb-3">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <circle cx="9" cy="9" r="8.5" fill="#22c55e" />
            <path
              d="M5 9l3 3 5-5"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-semibold text-green-300 text-sm">
            Ready to Save
          </span>
        </div>
        <table className="w-full text-sm">
          <tbody className="divide-y divide-green-800/60">
            <tr>
              <td className="py-1.5 text-theme-muted font-medium">Room</td>
              <td className="py-1.5 font-bold text-theme-text">
                {room.roomName}
              </td>
            </tr>
            <tr>
              <td className="py-1.5 text-theme-muted font-medium">
                Mount Type
              </td>
              <td className="py-1.5">
                <span
                  className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold
                  ${room.mountType === "inside" ? "bg-brand-100 text-brand-700" : "bg-orange-100 text-orange-700"}`}
                >
                  {room.mountType === "inside"
                    ? "Inside Mount"
                    : "Outside Mount"}
                </span>
              </td>
            </tr>
            <tr>
              <td className="py-1.5 text-theme-muted font-medium">
                Final Width
              </td>
              <td className="py-1.5 font-bold text-brand-700 text-base">
                {measurementToString(finalWidth)}
              </td>
            </tr>
            <tr>
              <td className="py-1.5 text-theme-muted font-medium">
                Final Height
              </td>
              <td className="py-1.5 font-bold text-brand-700 text-base">
                {measurementToString(finalHeight)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {room.mountType === "outside" && (
        <div className="rounded-xl bg-amber-950/40 border border-amber-700 px-4 py-3 text-xs text-amber-200">
          <strong>Reminder:</strong> Add approximately 3" to both width and
          height when ordering for optimum light control and privacy.
        </div>
      )}
    </div>
  );
}

// Need to import React for Fragment
import React from "react";
