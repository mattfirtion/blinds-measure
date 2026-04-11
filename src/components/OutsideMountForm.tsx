import {
  OutsideMeasurements,
  measurementToString,
  Measurement,
} from "../types";
import { FractionInput } from "./FractionInput";

interface OutsideMountFormProps {
  value: OutsideMeasurements;
  onChange: (m: OutsideMeasurements) => void;
}

export function OutsideMountForm({ value, onChange }: OutsideMountFormProps) {
  const hasInput =
    value.width.whole > 0 ||
    value.width.eighths > 0 ||
    value.height.whole > 0 ||
    value.height.eighths > 0;

  return (
    <div className="space-y-6">
      {/* Tip banner */}
      <div className="flex items-start gap-3 rounded-xl bg-amber-950/40 border border-amber-700 px-4 py-3">
        <svg
          className="shrink-0 mt-0.5 text-amber-500"
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
        >
          <path d="M9 1L1 16h16L9 1z" fill="#f59e0b" stroke="#d97706" />
          <text
            x="9"
            y="14"
            textAnchor="middle"
            fill="white"
            fontSize="9"
            fontWeight="bold"
          >
            !
          </text>
        </svg>
        <p className="text-xs text-amber-100 leading-relaxed">
          Measure the overall area to be covered. Add approximately{" "}
          <strong>3"</strong> to both the width and height for optimum{" "}
          <strong>light control and privacy</strong>.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-3">
          <OutsideDiagram />
          <p className="text-xs text-theme-muted text-center">
            Measure the overall area to be covered
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <FractionInput
              label="Width"
              value={value.width}
              onChange={(m) => onChange({ ...value, width: m })}
              id="outside-width"
            />
            <p className="text-xs text-amber-300 font-medium pl-1">
              + 3" recommended →{" "}
              {addInches(value.width, 3)
                ? measurementToString(addInches(value.width, 3))
                : "—"}
            </p>
          </div>

          <div className="space-y-2">
            <FractionInput
              label="Height"
              value={value.height}
              onChange={(m) => onChange({ ...value, height: m })}
              id="outside-height"
            />
            <p className="text-xs text-amber-300 font-medium pl-1">
              + 3" recommended →{" "}
              {addInches(value.height, 3)
                ? measurementToString(addInches(value.height, 3))
                : "—"}
            </p>
          </div>
        </div>
      </div>

      {/* Result */}
      {hasInput && (
        <div className="rounded-xl border-2 border-brand-500 bg-brand-900/30 p-4">
          <p className="text-xs font-semibold text-brand-700 uppercase tracking-wide mb-2">
            Recorded Measurements
          </p>
          <div className="flex gap-8">
            <div>
              <p className="text-xs text-brand-600">Width</p>
              <p className="text-xl font-bold text-brand-800">
                {measurementToString(value.width)}
              </p>
            </div>
            <div>
              <p className="text-xs text-brand-600">Height</p>
              <p className="text-xl font-bold text-brand-800">
                {measurementToString(value.height)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function addInches(m: Measurement, inches: number): Measurement | null {
  if (m.whole === 0 && m.eighths === 0) return null;
  return { whole: m.whole + inches, eighths: m.eighths };
}

function OutsideDiagram() {
  return (
    <svg
      width="100%"
      height="100"
      viewBox="0 0 160 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Wall area */}
      <rect
        x="4"
        y="4"
        width="152"
        height="92"
        rx="3"
        fill="#f3f4f6"
        stroke="#d1d5db"
        strokeWidth="1.5"
      />
      {/* Window opening (inner) */}
      <rect
        x="30"
        y="25"
        width="100"
        height="55"
        rx="1"
        fill="var(--brand-100)"
        stroke="var(--brand-300)"
        strokeWidth="1.5"
      />
      {/* Blind overlay - covers more than window */}
      {/* Width arrow - full width */}
      <line x1="8" y1="8" x2="152" y2="8" stroke="#ef4444" strokeWidth="1.5" />
      <path d="M8 8 l4 -3 l0 6 z" fill="#ef4444" />
      <path d="M152 8 l-4 -3 l0 6 z" fill="#ef4444" />
      <text
        x="80"
        y="6"
        textAnchor="middle"
        fontSize="7"
        fill="#ef4444"
        fontWeight="600"
      >
        Width (+ 3")
      </text>
      {/* Height arrow - full height */}
      <line
        x1="156"
        y1="10"
        x2="156"
        y2="90"
        stroke="#ef4444"
        strokeWidth="1.5"
      />
      <path d="M156 10 l-3 4 l6 0 z" fill="#ef4444" />
      <path d="M156 90 l-3 -4 l6 0 z" fill="#ef4444" />
      <text
        x="158"
        y="55"
        textAnchor="start"
        fontSize="7"
        fill="#ef4444"
        fontWeight="600"
        transform="rotate(90,158,55) translate(-20,0)"
      >
        Height (+ 3")
      </text>
    </svg>
  );
}
