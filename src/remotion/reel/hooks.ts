import { useEffect, useState, type CSSProperties } from "react";
import { continueRender, delayRender, useCurrentFrame } from "remotion";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import { REEL, color, font } from "./theme";

/** Current frame and time in seconds (absolute, matching timeline.ts). */
export function useNow() {
  const frame = useCurrentFrame();
  return { frame, t: frame / REEL.fps };
}

/** Hold rendering until the web fonts are ready (no fallback-font frames). */
export function useReelFonts() {
  const [handle] = useState(() => delayRender("Loading reel fonts"));
  useEffect(() => {
    Promise.all([
      document.fonts.load('400 120px "Instrument Serif"'),
      document.fonts.load('italic 400 120px "Instrument Serif"'),
      document.fonts.load('400 40px "Inter"'),
      document.fonts.load('500 40px "Inter"'),
      document.fonts.load('400 24px "JetBrains Mono"'),
      document.fonts.load('500 24px "JetBrains Mono"'),
    ]).finally(() => continueRender(handle));
  }, [handle]);
}

export const monoLabel: CSSProperties = {
  fontFamily: font.mono,
  fontWeight: 500,
  fontSize: 22,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: color.muted,
};
