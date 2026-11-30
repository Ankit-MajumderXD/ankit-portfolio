// Design values for the intro video, mirrored from src/index.css as plain JS.
// Remotion Studio and rendering use their own bundler (not Vite/Tailwind),
// so the composition styles itself with inline styles from these values.

export const colors = {
  canvas: "#0e1011", // dark charcoal
  surface: "#15181a",
  fg: "#ecebe6",
  fgMuted: "#a3a7a9",
  line: "rgba(236, 235, 230, 0.08)",
  accent: "#c6f135", // Acid Lime
  accent2: "#22d3ee", // cyan
} as const;

export const fonts = {
  display: '"Instrument Serif", ui-serif, Georgia, serif',
  body: '"Inter", ui-sans-serif, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, Menlo, monospace',
} as const;

// Video layout (1920×1080): keep key content inside these margins.
export const safeArea = {
  x: 140,
  y: 120,
} as const;

export const video = {
  width: 1920,
  height: 1080,
  fps: 30,
} as const;
