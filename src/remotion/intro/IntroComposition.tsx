import { useEffect, useState } from "react";
import {
  AbsoluteFill,
  Easing,
  continueRender,
  delayRender,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
// The same self-hosted fonts the site uses (Latin subset).
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import { colors, fonts, safeArea } from "./theme";

export type IntroProps = {
  /** Narration/caption language; Hindi content arrives in a later phase. */
  readonly language: "en" | "hi";
};

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

// Hold the render until the web fonts are ready, so no frame is drawn with a
// fallback font.
function useFontsReady() {
  const [handle] = useState(() => delayRender("Loading intro fonts"));
  useEffect(() => {
    Promise.all([
      document.fonts.load('400 160px "Instrument Serif"'),
      document.fonts.load('italic 400 160px "Instrument Serif"'),
      document.fonts.load('400 44px "Inter"'),
      document.fonts.load('500 28px "JetBrains Mono"'),
    ]).finally(() => continueRender(handle));
  }, [handle]);
}

// Fade + small rise, driven only by the frame (no CSS transitions).
function Rise({ from, children }: { from: number; children: React.ReactNode }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = interpolate(frame, [from, from + 0.9 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  return (
    <div style={{ opacity: progress, transform: `translateY(${(1 - progress) * 28}px)` }}>
      {children}
    </div>
  );
}

function AccentRule() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const width = interpolate(frame, [1.4 * fps, 2.6 * fps], [0, 520], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  return <div style={{ width, height: 3, backgroundColor: colors.accent, marginTop: 56 }} />;
}

// Minimal placeholder scene: proves the setup (fonts, timing, layout).
// The real scenes and narration come in later phases.
export const IntroComposition: React.FC<IntroProps> = () => {
  useFontsReady();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.canvas,
        color: colors.fg,
        padding: `${safeArea.y}px ${safeArea.x}px`,
        justifyContent: "center",
      }}
    >
      <Rise from={0.2 * fps}>
        <p
          style={{
            margin: 0,
            fontFamily: fonts.mono,
            fontWeight: 500,
            fontSize: 28,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: colors.accent,
          }}
        >
          Introduction
        </p>
      </Rise>

      <Rise from={0.5 * fps}>
        <h1
          style={{
            margin: "36px 0 0",
            fontFamily: fonts.display,
            fontWeight: 400,
            fontSize: 176,
            lineHeight: 0.95,
            letterSpacing: "-0.02em",
          }}
        >
          Ankit <em style={{ color: colors.fgMuted }}>Majumder</em>
        </h1>
      </Rise>

      <Rise from={0.9 * fps}>
        <p
          style={{
            margin: "40px 0 0",
            fontFamily: fonts.body,
            fontSize: 48,
            lineHeight: 1.3,
            color: colors.fgMuted,
          }}
        >
          AI · Engineering · Experimentation
        </p>
      </Rise>

      <AccentRule />
    </AbsoluteFill>
  );
};
