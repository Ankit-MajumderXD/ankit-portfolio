import { Easing, interpolate } from "remotion";
import { narrationEnvelope } from "./narrationEnvelope";
import { REEL } from "./theme";

export const EASE = Easing.bezier(0.16, 1, 0.3, 1);
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

export const toFrames = (seconds: number) => Math.round(seconds * REEL.fps);

/** Eased 0→1 progress from `start` over `duration` seconds, clamped. */
export function prog(t: number, start: number, duration = 0.8, easing = EASE) {
  return interpolate(t, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
}

export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** Narration loudness (0–1) at a frame, averaged over ±radius frames. */
export function loudness(frame: number, radius = 0) {
  let sum = 0;
  let count = 0;
  for (let f = frame - radius; f <= frame + radius; f++) {
    sum += narrationEnvelope[f] ?? 0;
    count++;
  }
  return sum / count;
}
