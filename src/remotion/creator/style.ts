import type { CSSProperties } from "react";
import { Easing, staticFile, useCurrentFrame } from "remotion";
import portraitSrc from "../../assets/profile.png";
import { FPS } from "./kit";
import { ink, mono, sans } from "./theme";

// Style helpers and media for the approved creator-edit look.

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const sec = (frame: number) => frame / FPS;

export function useT() {
  const frame = useCurrentFrame();
  return { frame, t: frame / FPS };
}

export const heavy = (size: number, colour = ink): CSSProperties => ({
  fontFamily: sans,
  fontWeight: 900,
  fontSize: size,
  lineHeight: 0.86,
  letterSpacing: "-0.045em",
  textTransform: "uppercase",
  color: colour,
});

export const label = (size = 28, colour = ink): CSSProperties => ({
  fontFamily: mono,
  fontWeight: 500,
  fontSize: size,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  color: colour,
});

/** A text block on a solid colour bar (lime highlight or ink label). */
export const boxed = (size: number, bg: string, colour: string): CSSProperties => ({
  ...heavy(size, colour),
  backgroundColor: bg,
  padding: `${size * 0.11}px ${size * 0.15}px ${size * 0.03}px`,
  display: "inline-block",
});

export const media = {
  portrait: portraitSrc,
  deskGrading: staticFile("creator/desk-grading.jpeg"),
  fieldLaptop: staticFile("creator/field-laptop.jpeg"),
  streamDesk: staticFile("creator/stream-desk.jpeg"),
  logo: staticFile("creator/ankit-logo.jpeg"),
} as const;

/** Speed ramp: fast at the start, settling slowly (for punch-ins). */
export const rampEase = Easing.bezier(0.05, 0.9, 0.2, 1);

export type Photo = { readonly src: string; readonly w: number; readonly h: number };

/** Approved photos with their pixel sizes (for focal-point crops). */
export const photos = {
  portrait: { src: portraitSrc, w: 1023, h: 1537 },
  deskGrading: { src: staticFile("creator/desk-grading.jpeg"), w: 1200, h: 1500 },
  fieldLaptop: { src: staticFile("creator/field-laptop.jpeg"), w: 1200, h: 1500 },
  streamDesk: { src: staticFile("creator/stream-desk.jpeg"), w: 1200, h: 1600 },
  statue: { src: staticFile("creator/statue.jpeg"), w: 968, h: 1600 },
  colourPoster: { src: staticFile("creator/colour-poster.jpeg"), w: 735, h: 1271 },
  cropFrame: { src: staticFile("creator/crop-frame.jpeg"), w: 1080, h: 1349 },
  eye: { src: staticFile("creator/eye.jpeg"), w: 1200, h: 1600 },
  aiLikeness: { src: staticFile("creator/ai-likeness.jpeg"), w: 1086, h: 1448 },
  awsEvent: { src: staticFile("creator/aws-event.jpeg"), w: 1280, h: 991 },
  laptopLounge: { src: staticFile("creator/laptop-lounge.jpeg"), w: 1070, h: 1280 },
  deskCode: { src: staticFile("creator/desk-code.jpeg"), w: 736, h: 920 },
  mirna: { src: staticFile("creator/mirna.jpeg"), w: 736, h: 1104 },
} as const satisfies Record<string, Photo>;
