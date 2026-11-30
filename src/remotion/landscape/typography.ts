import type { CSSProperties } from "react";
import { ink, mono, sans, serif, stone } from "../creator/theme";

// Typography for the landscape edit: restrained, editorial.

export const kicker = (colour = ink): CSSProperties => ({
  fontFamily: mono,
  fontWeight: 500,
  fontSize: 26,
  letterSpacing: "0.16em",
  textTransform: "uppercase",
  color: colour,
});

export const title = (size: number, colour = ink): CSSProperties => ({
  fontFamily: sans,
  fontWeight: 900,
  fontSize: size,
  lineHeight: 0.9,
  letterSpacing: "-0.04em",
  textTransform: "uppercase",
  color: colour,
});

export const body = (size: number, colour = ink, weight = 800): CSSProperties => ({
  fontFamily: sans,
  fontWeight: weight,
  fontSize: size,
  lineHeight: 1.12,
  letterSpacing: "-0.015em",
  color: colour,
});

export const quote = (size: number, colour = ink): CSSProperties => ({
  fontFamily: serif,
  fontStyle: "italic",
  fontSize: size,
  lineHeight: 1.05,
  color: colour,
});

export const muted = stone;

// Warm secondary accent for photo blocks (used sparingly alongside lime).
export const coral = "#ff7a59";
