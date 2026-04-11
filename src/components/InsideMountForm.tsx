import {
  InsideMeasurements,
  Measurement,
  computeFinalInsideMeasurements,
  measurementToString,
} from "../types";
import { FractionInput } from "./FractionInput";

interface InsideMountFormProps {
  value: InsideMeasurements;
  onChange: (m: InsideMeasurements) => void;
}

export function InsideMountForm({ value, onChange }: InsideMountFormProps) {
  function updateWidth(index: 0 | 1 | 2, m: Measurement) {
    const widths = [...value.widths] as InsideMeasurements["widths"];
    widths[index] = m;
    onChange({ ...value, widths });
  }

  function updateHeight(index: 0 | 1 | 2, m: Measurement) {
    const heights = [...value.heights] as InsideMeasurements["heights"];
    heights[index] = m;
    onChange({ ...value, heights });
  }

  const { finalWidth, finalHeight } = computeFinalInsideMeasurements(value);
  const hasAnyInput =
    value.widths.some((w) => w.whole > 0 || w.eighths > 0) ||
    value.heights.some((h) => h.whole > 0 || h.eighths > 0);

  return (
    <div className="space-y-6">
      {/* Tip banner */}
      <div className="flex items-start gap-3 rounded-xl bg-brand-950/35 border border-brand-700 px-4 py-3">
        <svg
          className="shrink-0 mt-0.5 text-brand-500"
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
        >
          <circle
            cx="9"
            cy="9"
            r="8.5"
            fill="currentColor"
            stroke="currentColor"
          />
          <text
            x="9"
            y="13"
            textAnchor="middle"
            fill="white"
            fontSize="11"
            fontWeight="bold"
          >
            i
          </text>
        </svg>
        <p className="text-xs text-brand-100 leading-relaxed">
          Measure the <strong>inside</strong> of the window frame in{" "}
          <strong>3 places</strong> for width and height. We'll record the{" "}
          <strong>narrowest width</strong> and <strong>tallest height</strong>{" "}
          automatically.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Width measurements */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-brand-500 flex items-center justify-center shrink-0">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M6 1v10M1 6h10"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h4 className="font-semibold text-theme-text text-sm">
              Width Measurements
            </h4>
          </div>
          <WidthDiagram />
          <div className="space-y-2">
            {(["Top", "Middle", "Bottom"] as const).map((pos, i) => (
              <div key={pos} className="flex items-center gap-3">
                <span className="text-xs text-theme-muted w-14 shrink-0">
                  {pos}
                </span>
                <FractionInput
                  value={value.widths[i as 0 | 1 | 2]}
                  onChange={(m) => updateWidth(i as 0 | 1 | 2, m)}
                  id={`width-${i}`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Height measurements */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-brand-500 flex items-center justify-center shrink-0">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M6 1v10M1 6h10"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h4 className="font-semibold text-theme-text text-sm">
              Height Measurements
            </h4>
          </div>
          <HeightDiagram />
          <div className="space-y-2">
            {(["Left", "Center", "Right"] as const).map((pos, i) => (
              <div key={pos} className="flex items-center gap-3">
                <span className="text-xs text-theme-muted w-14 shrink-0">
                  {pos}
                </span>
                <FractionInput
                  value={value.heights[i as 0 | 1 | 2]}
                  onChange={(m) => updateHeight(i as 0 | 1 | 2, m)}
                  id={`height-${i}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Auto-calculated result */}
      {hasAnyInput && (
        <div className="rounded-xl border-2 border-brand-500 bg-brand-900/30 p-4">
          <p className="text-xs font-semibold text-brand-700 uppercase tracking-wide mb-2">
            Calculated Final Measurements
          </p>
          <div className="flex gap-8">
            <div>
              <p className="text-xs text-brand-600">Narrowest Width</p>
              <p className="text-xl font-bold text-brand-800">
                {measurementToString(finalWidth)}
              </p>
            </div>
            <div>
              <p className="text-xs text-brand-600">Tallest Height</p>
              <p className="text-xl font-bold text-brand-800">
                {measurementToString(finalHeight)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function WidthDiagram() {
  return (
    <svg
      width="100%"
      height="80"
      viewBox="0 0 160 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Window frame */}
      <rect
        x="20"
        y="8"
        width="120"
        height="64"
        rx="2"
        fill="var(--brand-100)"
        stroke="var(--brand-600)"
        strokeWidth="1.5"
      />
      {/* 3 horizontal measurement arrows */}
      {[22, 40, 58].map((y, i) => (
        <g key={i}>
          <line
            x1="26"
            y1={y}
            x2="134"
            y2={y}
            stroke="#ef4444"
            strokeWidth="1.5"
            strokeDasharray={i === 1 ? "none" : "3 2"}
          />
          <path d={`M26 ${y} l4 -3 l0 6 z`} fill="#ef4444" />
          <path d={`M134 ${y} l-4 -3 l0 6 z`} fill="#ef4444" />
        </g>
      ))}
      {/* Labels */}
      <text x="80" y="75" textAnchor="middle" fontSize="8" fill="#6b7280">
        Top / Middle / Bottom
      </text>
    </svg>
  );
}

function HeightDiagram() {
  return (
    <svg
      width="100%"
      height="80"
      viewBox="0 0 160 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Window frame */}
      <rect
        x="20"
        y="4"
        width="120"
        height="68"
        rx="2"
        fill="var(--brand-100)"
        stroke="var(--brand-600)"
        strokeWidth="1.5"
      />
      {/* 3 vertical measurement arrows */}
      {[32, 80, 128].map((x, i) => (
        <g key={i}>
          <line
            x1={x}
            y1="10"
            x2={x}
            y2="66"
            stroke="#ef4444"
            strokeWidth="1.5"
            strokeDasharray={i === 1 ? "none" : "3 2"}
          />
          <path d={`M${x} 10 l-3 4 l6 0 z`} fill="#ef4444" />
          <path d={`M${x} 66 l-3 -4 l6 0 z`} fill="#ef4444" />
        </g>
      ))}
      <text x="80" y="78" textAnchor="middle" fontSize="8" fill="#6b7280">
        Left / Center / Right
      </text>
    </svg>
  );
}
