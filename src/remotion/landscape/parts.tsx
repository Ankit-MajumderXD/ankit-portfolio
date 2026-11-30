import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { clamp, useT, type Photo } from "../creator/style";
import { ink, lime, paper } from "../creator/theme";
import { body, kicker } from "./typography";
import { Crop } from "../creator/ui";
import { captionLines } from "./captions";
import { LANDSCAPE, captionTop } from "./constants";

// Calm, editorial building blocks: crossfading scenes, soft rises, wiping
// photo panels and a single-line caption bar.

const EASE = Easing.bezier(0.22, 1, 0.36, 1);

/** A scene that fades in over the previous one (no hard flashes or shake). */
export function Scene({ from, to, bg, children }: { from: number; to: number; bg: string; children: ReactNode }) {
  const { t } = useT();
  if (t < from || t >= to + 0.35) return null;
  const fade = from <= 0 ? 1 : interpolate(t, [from, from + 0.35], [0, 1], { ...clamp, easing: EASE });
  return <AbsoluteFill style={{ backgroundColor: bg, opacity: fade, overflow: "hidden" }}>{children}</AbsoluteFill>;
}

/** Gentle fade-and-rise entrance; optional fade-out. */
export function Rise({
  at,
  until,
  children,
  style,
  distance = 26,
  duration = 0.6,
}: {
  at: number;
  until?: number;
  children: ReactNode;
  style?: CSSProperties;
  distance?: number;
  duration?: number;
}) {
  const { t } = useT();
  const p = interpolate(t, [at, at + duration], [0, 1], { ...clamp, easing: EASE });
  const out = until === undefined ? 1 : interpolate(t, [until - 0.25, until], [1, 0], clamp);
  if (p <= 0) return null;
  return <div style={{ opacity: p * out, transform: `translateY(${(1 - p) * distance}px)`, ...style }}>{children}</div>;
}

/** A photo panel that wipes open and drifts slowly (Ken Burns). */
export function Panel({
  photo,
  x,
  y = 0,
  w,
  h = LANDSCAPE.height,
  fx,
  fy,
  from,
  to,
  zoomFrom = 1.08,
  zoomTo = 1.0,
  wipe = "left",
  imgStyle,
  tint,
}: {
  photo: Photo;
  x: number;
  y?: number;
  w: number;
  h?: number;
  fx: number;
  fy: number;
  from: number;
  to: number;
  zoomFrom?: number;
  zoomTo?: number;
  wipe?: "left" | "right" | "none";
  imgStyle?: CSSProperties;
  /** Background colour inside the panel (for duotone blends). */
  tint?: string;
}) {
  const { t } = useT();
  const open = wipe === "none" ? 1 : interpolate(t, [from, from + 0.7], [0, 1], { ...clamp, easing: EASE });
  const zoom = interpolate(t, [from, to], [zoomFrom, zoomTo], clamp);
  const clip = wipe === "right" ? `inset(0 0 0 ${(1 - open) * 100}%)` : `inset(0 ${(1 - open) * 100}% 0 0)`;
  return (
    <div style={{ position: "absolute", left: x, top: y, clipPath: clip }}>
      <Crop photo={photo} fx={fx} fy={fy} zoom={zoom} boxW={w} boxH={h} imgStyle={imgStyle} style={tint ? { backgroundColor: tint } : undefined} />
    </div>
  );
}

/** A thin accent rule that draws in. */
export function Rule({ at, x, y, w, colour = lime, thickness = 8 }: { at: number; x: number; y: number; w: number; colour?: string; thickness?: number }) {
  const { t } = useT();
  const p = interpolate(t, [at, at + 0.7], [0, 1], { ...clamp, easing: EASE });
  return <div style={{ position: "absolute", left: x, top: y, width: w * p, height: thickness, backgroundColor: colour }} />;
}

/** Status pill with a small lime dot. */
export function Status({ text, dark = false }: { text: string; dark?: boolean }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        padding: "12px 24px",
        borderRadius: 999,
        border: `3px solid ${dark ? paper : ink}`,
        ...kicker(dark ? paper : ink),
        fontSize: 24,
      }}
    >
      <span style={{ width: 14, height: 14, borderRadius: 999, backgroundColor: lime, border: `2px solid ${ink}` }} />
      {text}
    </div>
  );
}

/** Single-line caption bar, centred near the bottom. */
export function CaptionBar({ until }: { until: number }) {
  const { t } = useT();
  if (t >= until) return null;
  const line = captionLines.find((l) => !l.hidden && t >= l.start - 0.04 && t < l.end + 0.25);
  if (!line) return null;
  return (
    <div style={{ position: "absolute", top: captionTop, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ padding: "10px 26px", borderRadius: 12, backgroundColor: "rgba(19,18,16,0.82)", ...body(36, paper, 500) }}>{line.text}</div>
    </div>
  );
}

/** Very subtle film grain for a natural finish. */
export function SoftGrain() {
  const { frame } = useT();
  return (
    <AbsoluteFill style={{ opacity: 0.04, mixBlendMode: "multiply", pointerEvents: "none" }}>
      <svg width={LANDSCAPE.width} height={LANDSCAPE.height}>
        <filter id="ls-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed={Math.floor(frame / 2) % 9} />
        </filter>
        <rect width="100%" height="100%" filter="url(#ls-grain)" />
      </svg>
    </AbsoluteFill>
  );
}

/**
 * A real photo as a white-bordered print that lands on a sliding colour block,
 * with a slight settling tilt, gentle float and slow push-in.
 */
export function PhotoCard({
  photo,
  fx,
  fy,
  x,
  y,
  w,
  h,
  from,
  to,
  colour = lime,
  dx = 36,
  dy = 36,
  tilt = -2,
  zoomFrom = 1.14,
  zoomTo = 1.0,
  until,
  duotone = false,
}: {
  photo: Photo;
  fx: number;
  fy: number;
  x: number;
  y: number;
  w: number;
  h: number;
  from: number;
  to: number;
  colour?: string;
  dx?: number;
  dy?: number;
  tilt?: number;
  zoomFrom?: number;
  zoomTo?: number;
  /** Slide out just before this time (for swaps within a scene). */
  until?: number;
  /** Stylised ink-on-lime duotone (used for the AI-generated likeness). */
  duotone?: boolean;
}) {
  const { frame, t } = useT();
  const exit = until === undefined ? 0 : interpolate(t, [until - 0.3, until], [0, 1], { ...clamp, easing: EASE });
  if (exit >= 1) return null;
  const block = interpolate(t, [from, from + 0.5], [0, 1], { ...clamp, easing: EASE }) * (1 - exit);
  const land = interpolate(t, [from + 0.15, from + 0.9], [0, 1], { ...clamp, easing: EASE });
  const zoom = interpolate(t, [from, to], [zoomFrom, zoomTo], clamp);
  const float = Math.sin(frame / 38) * 5;
  if (block <= 0) return null;
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: x + dx,
          top: y + dy,
          width: w,
          height: h,
          backgroundColor: colour,
          clipPath: dx >= 0 ? `inset(0 ${(1 - block) * 100}% 0 0)` : `inset(0 0 0 ${(1 - block) * 100}%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: x,
          top: y + float + (1 - land) * 70,
          opacity: land * (1 - exit),
          translate: `${-80 * exit}px 0`,
          transform: `rotate(${interpolate(land, [0, 1], [tilt * 3, tilt])}deg)`,
          border: "14px solid #fff",
          boxShadow: "0 30px 70px rgba(0,0,0,0.28)",
        }}
      >
        <div style={{ backgroundColor: duotone ? lime : undefined }}>
          <Crop
            photo={photo}
            fx={fx}
            fy={fy}
            zoom={zoom}
            boxW={w - 28}
            boxH={h - 28}
            imgStyle={duotone ? { filter: "grayscale(1) contrast(1.5) brightness(1.12)", mixBlendMode: "multiply" } : { filter: "contrast(1.06) saturate(1.12)" }}
          />
        </div>
      </div>
    </>
  );
}
