export type MountType = 'inside' | 'outside';

export type FractionEighths = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface Measurement {
  whole: number;
  eighths: FractionEighths;
}

export interface InsideMeasurements {
  widths: [Measurement, Measurement, Measurement];
  heights: [Measurement, Measurement, Measurement];
}

export interface OutsideMeasurements {
  width: Measurement;
  height: Measurement;
}

export interface RoomEntry {
  id: string;
  roomName: string;
  mountType: MountType | null;
  insideMeasurements: InsideMeasurements;
  outsideMeasurements: OutsideMeasurements;
  finalWidth: Measurement | null;
  finalHeight: Measurement | null;
  step: 1 | 2 | 3; // which step this room is on
}

export interface AppState {
  rooms: RoomEntry[];
  activeRoomId: string | null;
}

export const FRACTIONS: { value: FractionEighths; label: string; decimal: number }[] = [
  { value: 0, label: '0',   decimal: 0 },
  { value: 1, label: '1/8', decimal: 0.125 },
  { value: 2, label: '1/4', decimal: 0.25 },
  { value: 3, label: '3/8', decimal: 0.375 },
  { value: 4, label: '1/2', decimal: 0.5 },
  { value: 5, label: '5/8', decimal: 0.625 },
  { value: 6, label: '3/4', decimal: 0.75 },
  { value: 7, label: '7/8', decimal: 0.875 },
];

export function measurementToDecimal(m: Measurement): number {
  return m.whole + m.eighths / 8;
}

export function measurementToString(m: Measurement | null): string {
  if (!m) return '—';
  const f = FRACTIONS.find(f => f.value === m.eighths);
  if (m.eighths === 0) return `${m.whole}"`;
  return `${m.whole} ${f?.label}"`;
}

export function emptyMeasurement(): Measurement {
  return { whole: 0, eighths: 0 };
}

export function emptyInsideMeasurements(): InsideMeasurements {
  return {
    widths: [emptyMeasurement(), emptyMeasurement(), emptyMeasurement()],
    heights: [emptyMeasurement(), emptyMeasurement(), emptyMeasurement()],
  };
}

export function emptyOutsideMeasurements(): OutsideMeasurements {
  return {
    width: emptyMeasurement(),
    height: emptyMeasurement(),
  };
}

export function createRoom(id: string): RoomEntry {
  return {
    id,
    roomName: '',
    mountType: null,
    insideMeasurements: emptyInsideMeasurements(),
    outsideMeasurements: emptyOutsideMeasurements(),
    finalWidth: null,
    finalHeight: null,
    step: 1,
  };
}

export function computeFinalInsideMeasurements(ins: InsideMeasurements): {
  finalWidth: Measurement;
  finalHeight: Measurement;
} {
  // Narrowest width
  const widths = ins.widths.map(measurementToDecimal);
  const minWidth = Math.min(...widths);
  const minWidthWhole = Math.floor(minWidth);
  const minWidthEighths = Math.round((minWidth - minWidthWhole) * 8) as FractionEighths;

  // Tallest height
  const heights = ins.heights.map(measurementToDecimal);
  const maxHeight = Math.max(...heights);
  const maxHeightWhole = Math.floor(maxHeight);
  const maxHeightEighths = Math.round((maxHeight - maxHeightWhole) * 8) as FractionEighths;

  return {
    finalWidth: { whole: minWidthWhole, eighths: minWidthEighths },
    finalHeight: { whole: maxHeightWhole, eighths: maxHeightEighths },
  };
}
