import { RoomEntry, measurementToString } from "../types";

interface PrintSummaryProps {
  rooms: RoomEntry[];
}

export function PrintSummary({ rooms }: PrintSummaryProps) {
  // Pad to multiple of 6 for print layout
  const displayRooms = [...rooms];
  while (displayRooms.length % 2 !== 0) {
    displayRooms.push(null as unknown as RoomEntry);
  }

  // Group into rows of 2
  const rows: (RoomEntry | null)[][] = [];
  for (let i = 0; i < displayRooms.length; i += 2) {
    rows.push([displayRooms[i], displayRooms[i + 1]]);
  }

  return (
    <div className="print-summary font-sans">
      {/* Header */}
      <div className="flex items-start justify-between pb-4 border-b-2 border-gray-800 mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BrandLogo />
          </div>
          <h1 className="text-xl font-black uppercase tracking-tight text-gray-900">
            Horizontal Measuring Guide
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
            Use a steel measuring tape and measure to the nearest 1/8 of an
            inch.
          </p>
        </div>
        <RulerSVG />
      </div>

      {/* Instructions row */}
      <div className="grid grid-cols-2 gap-4 mb-5 text-xs">
        <div className="border border-gray-200 rounded-lg p-3 bg-gray-50">
          <div className="flex items-center gap-1.5 mb-1">
            <StepBadge n={1} />
            <span className="font-bold text-gray-800">Choose Mount Type</span>
          </div>
          <p className="text-gray-600 leading-relaxed">
            <strong>Inside Mount</strong> — Window treatments installed on the
            inside of the window frame.
            <br />
            <strong>Outside Mount</strong> — Mounted directly to the trim or
            above the windows.
          </p>
        </div>
        <div className="border border-gray-200 rounded-lg p-3 bg-gray-50">
          <div className="flex items-center gap-1.5 mb-1">
            <StepBadge n={2} />
            <span className="font-bold text-gray-800">Measure</span>
          </div>
          <p className="text-gray-600 leading-relaxed">
            <strong>Inside Mount</strong> — Measure 3 places for width and
            height. Record the narrowest width and tallest height.
            <br />
            <strong>Outside Mount</strong> — Measure overall area. Add
            approximately 3" for light control and privacy.
          </p>
        </div>
      </div>

      {/* Step 3 header */}
      <div className="flex items-center gap-2 mb-3">
        <StepBadge n={3} />
        <span className="font-bold text-gray-900">Record Measurements</span>
      </div>
      <p className="text-xs text-gray-500 mb-4">
        Keep track of your measurements for when you order your window
        treatments.
      </p>

      {/* Room grid */}
      <div className="border border-gray-300 rounded-lg overflow-hidden">
        {rows.map((row, ri) => (
          <div
            key={ri}
            className={`grid grid-cols-2 ${ri < rows.length - 1 ? "border-b border-gray-300" : ""}`}
          >
            {row.map((room, ci) => (
              <div
                key={ci}
                className={`p-4 ${ci === 0 ? "border-r border-gray-300" : ""}`}
              >
                <PrintRoomEntry room={room} />
              </div>
            ))}
          </div>
        ))}

        {/* Empty entry rows if < 6 */}
        {rows.length < 3 &&
          Array.from({ length: 3 - rows.length }).map((_, ri) => (
            <div
              key={`empty-${ri}`}
              className="grid grid-cols-2 border-t border-gray-300"
            >
              <div className="p-4 border-r border-gray-300">
                <PrintRoomEntry room={null} />
              </div>
              <div className="p-4">
                <PrintRoomEntry room={null} />
              </div>
            </div>
          ))}
      </div>

      {/* Footer */}
      <div className="mt-5 pt-4 border-t border-gray-200 text-center">
        <p className="text-sm font-bold text-gray-800">
          Double-check each value before placing your order.
        </p>
        <p className="text-xs text-gray-400 mt-1">Measurement summary sheet</p>
      </div>
    </div>
  );
}

function PrintRoomEntry({ room }: { room: RoomEntry | null }) {
  return (
    <div className="space-y-2 text-xs">
      <div className="flex items-end gap-1">
        <span className="text-gray-600 font-medium whitespace-nowrap">
          Room Name:
        </span>
        <span className="flex-1 border-b border-gray-400 min-w-0 pb-0.5 font-semibold truncate">
          {room?.roomName ?? ""}
        </span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1">
          <span className="text-gray-600">Inside Mount:</span>
          <Checkbox checked={room?.mountType === "inside"} />
        </div>
        <div className="flex items-center gap-1">
          <span className="text-gray-600">Outside Mount:</span>
          <Checkbox checked={room?.mountType === "outside"} />
        </div>
      </div>
      <div className="flex items-end gap-6">
        <div className="flex items-end gap-1">
          <span className="text-gray-600 font-medium">Width:</span>
          <span className="border-b border-gray-400 w-20 pb-0.5 font-bold text-gray-900">
            {room ? measurementToString(room.finalWidth) : ""}
          </span>
        </div>
        <div className="flex items-end gap-1">
          <span className="text-gray-600 font-medium">Height:</span>
          <span className="border-b border-gray-400 w-20 pb-0.5 font-bold text-gray-900">
            {room ? measurementToString(room.finalHeight) : ""}
          </span>
        </div>
      </div>
    </div>
  );
}

function Checkbox({ checked }: { checked: boolean }) {
  return (
    <div
      className={`w-3.5 h-3.5 border border-gray-500 rounded-sm flex items-center justify-center
      ${checked ? "bg-brand-500 border-brand-600" : "bg-white"}`}
    >
      {checked && (
        <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
          <path
            d="M1.5 4.5l2 2 4-4"
            stroke="white"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}

function StepBadge({ n }: { n: number }) {
  return (
    <div className="w-6 h-6 rounded-full bg-brand-500 text-white text-xs font-bold flex items-center justify-center shrink-0">
      {n}
    </div>
  );
}

function BrandLogo() {
  return (
    <div className="flex items-center gap-2">
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="4" fill="#0f766e" />
        {/* Stylized blind slats */}
        {[5, 10, 15, 20].map((y) => (
          <rect
            key={y}
            x="4"
            y={y}
            width="20"
            height="2.5"
            rx="1"
            fill="white"
            opacity={y === 5 ? 1 : 0.6}
          />
        ))}
      </svg>
      <span className="font-black text-lg tracking-tight text-gray-900">
        BLINDS<span className="text-brand-500"> TRACKER</span>
      </span>
    </div>
  );
}

function RulerSVG() {
  return (
    <svg
      width="90"
      height="45"
      viewBox="0 0 90 45"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Fraction labels */}
      {['1/8"', '1/4"', '3/8"', '1/2"', '5/8"', '3/4"', '7/8"'].map(
        (label, i) => (
          <text
            key={i}
            x={6 + i * 11}
            y="8"
            fontSize="5"
            fill="#6b7280"
            textAnchor="middle"
          >
            {label}
          </text>
        ),
      )}
      {/* Ruler body */}
      <rect
        x="2"
        y="12"
        width="86"
        height="18"
        rx="2"
        fill="white"
        stroke="#9ca3af"
        strokeWidth="1"
      />
      {/* Tick marks */}
      {Array.from({ length: 9 }).map((_, i) => (
        <line
          key={i}
          x1={2 + i * 10.75}
          y1="12"
          x2={2 + i * 10.75}
          y2={i % 8 === 0 ? "30" : "24"}
          stroke="#6b7280"
          strokeWidth={i % 8 === 0 ? "1.5" : "1"}
        />
      ))}
      <text
        x="84"
        y="26"
        fontSize="9"
        fill="#374151"
        fontWeight="bold"
        textAnchor="middle"
      >
        1
      </text>
    </svg>
  );
}
