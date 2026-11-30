import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill } from "remotion";
import { monoLabel, useNow } from "./hooks";
import { EASE_IN_OUT, lerp, loudness, prog } from "./motion";
import { REEL, color, layout } from "./theme";

/** A scene that is mounted only around its time range, with soft cross-fades. */
export function SceneShell({ from, to, children }: { from: number; to: number; children: ReactNode }) {
  const { t } = useNow();
  if (t < from - 0.5 || t > to + 0.3) return null;
  const fadeIn = from <= 0 ? prog(t, 0, 0.6) : prog(t, from - 0.15, 0.45, EASE_IN_OUT);
  const fadeOut = 1 - prog(t, to - 0.2, 0.4, EASE_IN_OUT);
  return <AbsoluteFill style={{ opacity: Math.min(fadeIn, fadeOut) }}>{children}</AbsoluteFill>;
}

/** Fade, small rise and de-blur, starting at `at` seconds. */
export function Rise({
  at,
  children,
  duration = 0.8,
  distance = 26,
  style,
}: {
  at: number;
  children: ReactNode;
  duration?: number;
  distance?: number;
  style?: CSSProperties;
}) {
  const { t } = useNow();
  const p = prog(t, at, duration);
  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${(1 - p) * distance}px)`,
        filter: p < 1 ? `blur(${(1 - p) * 8}px)` : undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
}


/** Small uppercase label with a cobalt rule drawing in front of it. */
export function Kicker({ at, label, top }: { at: number; label: string; top: number }) {
  const { t } = useNow();
  const p = prog(t, at, 0.9);
  return (
    <div style={{ position: "absolute", left: layout.x, top, display: "flex", alignItems: "center", gap: 18 }}>
      <div style={{ width: 56 * p, height: 2, backgroundColor: color.cobalt }} />
      <div style={{ ...monoLabel, color: color.fg, opacity: p }}>{label}</div>
    </div>
  );
}

/** Project status, with a softly pulsing electric dot. */
export function StatusPill({ label }: { label: string }) {
  const { t } = useNow();
  const pulse = 0.55 + 0.45 * Math.sin(t * 4);
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        padding: "10px 20px",
        border: `1.5px solid ${color.cobaltSoft}`,
        borderRadius: 999,
        backgroundColor: "rgba(61, 107, 255, 0.10)",
        ...monoLabel,
        fontSize: 20,
        color: color.fg,
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: 999,
          backgroundColor: color.electric,
          opacity: pulse,
          boxShadow: `0 0 12px ${color.electricGlow}`,
        }}
      />
      {label}
    </div>
  );
}

/**
 * Bars that follow Mirna's real voice. "emanate" spreads the newest sound out
 * from the centre; "scroll" moves it from right to left.
 */
export function Waveform({
  width,
  height,
  bars,
  mode = "emanate",
  step = 1,
  barColor = color.cobalt,
  minBar = 3,
}: {
  width: number;
  height: number;
  bars: number;
  mode?: "emanate" | "scroll";
  step?: number;
  barColor?: string;
  minBar?: number;
}) {
  const { frame } = useNow();
  const slot = width / bars;
  const barWidth = Math.max(2, slot * 0.42);
  const centre = (bars - 1) / 2;
  return (
    <svg width={width} height={height} style={{ display: "block", overflow: "visible" }}>
      {Array.from({ length: bars }, (_, i) => {
        const distance = mode === "emanate" ? Math.abs(i - centre) : bars - 1 - i;
        const value = loudness(frame - Math.round(distance * step), 1);
        const falloff = mode === "emanate" ? 1 - (distance / bars) * 0.7 : 1;
        const h = Math.max(minBar, value * height * falloff);
        return (
          <rect
            key={i}
            x={i * slot + (slot - barWidth) / 2}
            y={(height - h) / 2}
            width={barWidth}
            height={h}
            rx={barWidth / 2}
            fill={barColor}
            opacity={lerp(0.35, 1, value)}
          />
        );
      })}
    </svg>
  );
}

/** Full-frame background: charcoal, a slow cobalt glow and a vignette. */
export function Backdrop() {
  const { t } = useNow();
  const gx = 50 + 18 * Math.sin(t * 0.11);
  const gy = 38 + 10 * Math.cos(t * 0.083);
  return (
    <AbsoluteFill style={{ backgroundColor: color.bg }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(60% 40% at ${gx}% ${gy}%, rgba(61,107,255,0.16), rgba(61,107,255,0) 70%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: "radial-gradient(120% 80% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </AbsoluteFill>
  );
}

/** Fine film grain, re-seeded every other frame. */
export function Grain() {
  const { frame } = useNow();
  return (
    <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <svg width={REEL.width} height={REEL.height}>
        <filter id="reel-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={Math.floor(frame / 2) % 12} />
        </filter>
        <rect width="100%" height="100%" filter="url(#reel-grain)" />
      </svg>
    </AbsoluteFill>
  );
}
