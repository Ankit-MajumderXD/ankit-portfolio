import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, Img, interpolate } from "remotion";
import { FPS, slam, words } from "./kit";
import { clamp, label, useT, type Photo } from "./style";
import { ink, lime, paper, sans } from "./theme";

// Shared building blocks of the approved CreatorSample style.

const grade: CSSProperties = { filter: "contrast(1.06) saturate(1.04) brightness(1.02)" };

/** A real photo, cover-cropped, naturally graded. */
export function Pic({ src, position = "50% 40%", scale = 1, style }: { src: string; position?: string; scale?: number; style?: CSSProperties }) {
  return (
    <Img
      src={src}
      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: position, transform: `scale(${scale})`, ...grade, ...style }}
    />
  );
}

/** Hard cut: content exists only between `from` and `to` seconds. */
export function Shot({ from, to, bg, children }: { from: number; to: number; bg?: string; children: ReactNode }) {
  const { t } = useT();
  if (t < from || t >= to) return null;
  return <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>{children}</AbsoluteFill>;
}

/** Slams in with a scale overshoot at `at` seconds. */
export function Slam({
  at,
  children,
  style,
  from = 1.6,
  origin = "left center",
}: {
  at: number;
  children: ReactNode;
  style?: CSSProperties;
  from?: number;
  origin?: string;
}) {
  const { frame, t } = useT();
  if (t < at) return null;
  const p = slam(frame, at);
  return <div style={{ transform: `scale(${interpolate(p, [0, 1], [from, 1])})`, transformOrigin: origin, ...style }}>{children}</div>;
}

/** Pops up from below with a quick spring. */
export function Pop({ at, children, style, distance = 40 }: { at: number; children: ReactNode; style?: CSSProperties; distance?: number }) {
  const { frame, t } = useT();
  if (t < at) return null;
  return <div style={{ transform: `translateY(${(1 - slam(frame, at, 420)) * distance}px)`, ...style }}>{children}</div>;
}

/** Letters rise out of a mask one after another. */
export function MaskRise({ at, text, style }: { at: number; text: string; style: CSSProperties }) {
  const { frame } = useT();
  return (
    <div style={{ display: "flex", overflow: "hidden", paddingBottom: 8 }}>
      {text.split("").map((ch, i) => {
        const p = interpolate(frame, [at * FPS + i * 1.4, at * FPS + i * 1.4 + 7], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <span key={i} style={{ ...style, display: "inline-block", whiteSpace: "pre", transform: `translateY(${p * 110}%)` }}>
            {ch}
          </span>
        );
      })}
    </div>
  );
}

/** Letters land one by one (e.g. spelled-out names). */
export function LetterDrop({ at, text, step, style }: { at: number; text: string; step: number; style: CSSProperties }) {
  const { frame, t } = useT();
  return (
    <div style={{ display: "flex" }}>
      {text.split("").map((ch, i) => {
        const a = at + i * step;
        return t >= a ? (
          <span key={i} style={{ ...style, display: "inline-block", whiteSpace: "pre", transform: `translateY(${(1 - slam(frame, a, 420)) * 60}px)` }}>
            {ch}
          </span>
        ) : null;
      })}
    </div>
  );
}

/** Rubber-stamp label that thumps down with a slight rotation. */
export function Stamp({ at, text, colour = ink, rotate = -6, size = 40 }: { at: number; text: string; colour?: string; rotate?: number; size?: number }) {
  const { frame, t } = useT();
  if (t < at) return null;
  const p = slam(frame, at, 320);
  return (
    <div
      style={{
        display: "inline-block",
        transform: `rotate(${rotate}deg) scale(${interpolate(p, [0, 1], [2.4, 1])})`,
        opacity: Math.min(1, p * 1.6),
        border: `${size * 0.12}px solid ${colour}`,
        borderRadius: size * 0.2,
        padding: `${size * 0.28}px ${size * 0.5}px ${size * 0.2}px`,
        ...label(size, colour),
        fontWeight: 500,
        letterSpacing: "0.12em",
      }}
    >
      {text}
    </div>
  );
}

/** A photo as a white-bordered print, optionally taped. */
export function Print({
  src,
  x,
  y,
  w,
  h,
  rotate = 0,
  position,
  scale = 1.06,
  tape,
}: {
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rotate?: number;
  position?: string;
  scale?: number;
  tape?: string;
}) {
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, transform: `rotate(${rotate}deg)` }}>
      <div style={{ width: "100%", height: "100%", border: "14px solid #fff", boxShadow: "0 26px 60px rgba(0,0,0,0.3)", overflow: "hidden" }}>
        <Pic src={src} position={position} scale={scale} />
      </div>
      {tape && (
        <div style={{ position: "absolute", left: "18%", bottom: -24, padding: "12px 24px", backgroundColor: lime, transform: "rotate(3deg)", ...label(26), whiteSpace: "nowrap" }}>
          {tape}
        </div>
      )}
    </div>
  );
}

/** One white frame on impact. */
export function Flash({ at }: { at: number }) {
  const { frame } = useT();
  const f = Math.round(at * FPS);
  return frame >= f && frame < f + 2 ? <AbsoluteFill style={{ backgroundColor: "#fff", opacity: frame === f ? 0.9 : 0.4 }} /> : null;
}

/** Film grain, subtle and natural. */
export function Grain() {
  const { frame } = useT();
  return (
    <AbsoluteFill style={{ opacity: 0.06, mixBlendMode: "multiply", pointerEvents: "none" }}>
      <svg width={1080} height={1920}>
        <filter id="cr-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(frame / 2) % 9} />
        </filter>
        <rect width="100%" height="100%" filter="url(#cr-grain)" />
      </svg>
    </AbsoluteFill>
  );
}

/** Creator-style captions: 1–3 words at a time, the current word in lime. */
export function WordCaptions({ from, to }: { from: number; to: number }) {
  const { t } = useT();
  if (t < from || t >= to) return null;
  const i = words.findIndex((w) => t >= w.start - 0.03 && t < w.end + 0.25);
  if (i < 0) return null;
  const current = words[i];
  const chunk = words.filter((w) => w.chunk === current.chunk);
  return (
    <div style={{ position: "absolute", top: 1360, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", gap: 16, padding: "14px 26px", borderRadius: 18, backgroundColor: "rgba(19,18,16,0.86)" }}>
        {chunk.map((w) => (
          <span key={w.start} style={{ fontFamily: sans, fontWeight: 800, fontSize: 54, letterSpacing: "-0.02em", whiteSpace: "nowrap", color: w === current ? lime : paper }}>
            {w.word}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * A photo cropped around a focal point (fx, fy in 0–1 of the image), zoomed,
 * inside a box. Keeps the crop covered, so edges never show.
 */
export function Crop({
  photo,
  fx = 0.5,
  fy = 0.5,
  zoom = 1,
  boxW = 1080,
  boxH = 1920,
  style,
  imgStyle,
}: {
  photo: Photo;
  fx?: number;
  fy?: number;
  zoom?: number;
  boxW?: number;
  boxH?: number;
  style?: CSSProperties;
  imgStyle?: CSSProperties;
}) {
  const s = Math.max(boxW / photo.w, boxH / photo.h) * zoom;
  const w = photo.w * s;
  const h = photo.h * s;
  const left = Math.min(0, Math.max(boxW - w, boxW / 2 - fx * w));
  const top = Math.min(0, Math.max(boxH - h, boxH / 2 - fy * h));
  return (
    <div style={{ position: "relative", width: boxW, height: boxH, overflow: "hidden", ...style }}>
      <Img src={photo.src} style={{ position: "absolute", left, top, width: w, height: h, ...grade, ...imgStyle }} />
    </div>
  );
}

/**
 * Stylised duotone cut-out (ink on lime) for the AI-generated likeness:
 * an obviously graphic treatment, never a realistic photo.
 */
export function Duotone({ photo, w, h, fx = 0.5, fy = 0.3, zoom = 1.4 }: { photo: Photo; w: number; h: number; fx?: number; fy?: number; zoom?: number }) {
  return (
    <div style={{ width: w, height: h, backgroundColor: lime, border: "12px solid #fff", boxShadow: "0 20px 50px rgba(0,0,0,0.3)", overflow: "hidden" }}>
      <Crop
        photo={photo}
        fx={fx}
        fy={fy}
        zoom={zoom}
        boxW={w - 24}
        boxH={h - 24}
        imgStyle={{ filter: "grayscale(1) contrast(1.6) brightness(1.15)", mixBlendMode: "multiply" }}
      />
    </div>
  );
}
