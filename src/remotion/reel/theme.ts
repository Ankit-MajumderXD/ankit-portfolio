// Design values for the vertical Instagram Reel (1080×1920, 30 fps).
// Separate from the landscape test composition and from the website theme.

export const REEL = { width: 1080, height: 1920, fps: 30 } as const;

// The narration lives in the Remotion media folder (see remotion.config.ts).
export const NARRATION_FILE = "intro-en-mirna.wav";
export const NARRATION_SECONDS = 130.35;
// Short held picture after the voice ends.
export const TAIL_SECONDS = 1;
export const REEL_DURATION_FRAMES = Math.ceil((NARRATION_SECONDS + TAIL_SECONDS) * REEL.fps);

export const color = {
  bg: "#0a0c0f", // dark charcoal
  bgRaised: "#10141a",
  fg: "#eef0f3",
  muted: "#8d97a5",
  faint: "rgba(238, 240, 243, 0.10)",
  hairline: "rgba(238, 240, 243, 0.16)",
  cobalt: "#3d6bff", // subtle cobalt blue
  cobaltSoft: "rgba(61, 107, 255, 0.28)",
  cobaltGlow: "rgba(61, 107, 255, 0.45)",
  cobaltDeep: "#132459",
  electric: "#9eeaff", // restrained electric accent
  electricGlow: "rgba(158, 234, 255, 0.55)",
} as const;

export const font = {
  display: '"Instrument Serif", ui-serif, Georgia, serif',
  body: '"Inter", ui-sans-serif, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, Menlo, monospace',
} as const;

// Instagram covers roughly the top ~250 px, the bottom ~420 px and a column of
// buttons on the right of the lower half, so key content stays inside these.
export const layout = {
  x: 84, // left/right margin
  width: 912, // 1080 − 2 × 84
  hudTop: 196,
  // Captions start here (fixed, so the label never jumps); two lines end
  // above y = 1480, clear of Instagram's bottom UI.
  captionTop: 1330,
} as const;
