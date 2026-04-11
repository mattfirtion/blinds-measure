import React from "react";
import { Measurement, FRACTIONS, FractionEighths } from "../types";

interface FractionInputProps {
  value: Measurement;
  onChange: (m: Measurement) => void;
  label?: string;
  id?: string;
  disabled?: boolean;
}

export function FractionInput({
  value,
  onChange,
  label,
  id,
  disabled,
}: FractionInputProps) {
  const inputId = id ?? "frac-input";

  function handleWhole(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value;
    const num = raw === "" ? 0 : parseInt(raw, 10);
    if (!isNaN(num) && num >= 0 && num <= 999) {
      onChange({ ...value, whole: num });
    }
  }

  function handleEighths(e: React.ChangeEvent<HTMLSelectElement>) {
    const eighths = parseInt(e.target.value, 10) as FractionEighths;
    onChange({ ...value, eighths });
  }

  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-medium text-theme-muted uppercase tracking-wide"
        >
          {label}
        </label>
      )}
      <div className="flex items-center gap-1">
        <input
          id={inputId}
          type="number"
          min={0}
          max={999}
          value={value.whole === 0 ? "" : value.whole}
          placeholder="0"
          onChange={handleWhole}
          disabled={disabled}
          className="w-16 rounded-lg border border-theme-border bg-theme-panelAlt text-theme-text px-2 py-2 text-center text-sm font-medium
                     focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200
                     disabled:bg-theme-panel disabled:text-theme-muted"
        />
        <span className="text-theme-muted text-sm font-medium select-none">
          in
        </span>
        <select
          value={value.eighths}
          onChange={handleEighths}
          disabled={disabled}
          className="rounded-lg border border-theme-border bg-theme-panelAlt text-theme-text px-2 py-2 text-sm font-medium
                     focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200
                     disabled:bg-theme-panel disabled:text-theme-muted"
          aria-label="fraction"
        >
          {FRACTIONS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label === "0" ? "0" : f.label + '"'}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
