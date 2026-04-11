export enum ThemePreset {
  LimestoneBrass = "limestone-brass",
  CharcoalTerracotta = "charcoal-terracotta",
  TaupeOlive = "taupe-olive",
  InkRosewood = "ink-rosewood",
}

export const DEFAULT_THEME = ThemePreset.LimestoneBrass;

export const THEME_LABELS: Record<ThemePreset, string> = {
  [ThemePreset.LimestoneBrass]: "Limestone + Brass",
  [ThemePreset.CharcoalTerracotta]: "Charcoal + Terracotta",
  [ThemePreset.TaupeOlive]: "Taupe + Olive",
  [ThemePreset.InkRosewood]: "Ink + Rosewood",
};

export const THEME_PRESETS = Object.values(ThemePreset);
