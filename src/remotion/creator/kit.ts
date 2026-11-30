import { useEffect, useState } from "react";
import { continueRender, delayRender, random, spring } from "remotion";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-800.css";
import "@fontsource/inter/latin-900.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import { captions } from "../reel/timeline";

export const FPS = 30;

export function useCreatorFonts() {
  const [handle] = useState(() => delayRender("Loading creator fonts"));
  useEffect(() => {
    Promise.all([
      document.fonts.load('500 40px "Inter"'),
      document.fonts.load('800 40px "Inter"'),
      document.fonts.load('900 40px "Inter"'),
      document.fonts.load('italic 400 40px "Instrument Serif"'),
      document.fonts.load('500 24px "JetBrains Mono"'),
    ]).finally(() => continueRender(handle));
  }, [handle]);
}

/** Punchy overshoot (0 → 1 with a slight bounce) starting at `at` seconds. */
export function slam(frame: number, at: number, stiffness = 260) {
  return spring({ frame: frame - Math.round(at * FPS), fps: FPS, config: { damping: 14, stiffness, mass: 0.6 } });
}

/** Camera shake that decays over `duration` seconds after an impact. */
export function shake(frame: number, at: number, strength = 18, duration = 0.25) {
  const age = frame / FPS - at;
  if (age < 0 || age > duration) return { x: 0, y: 0 };
  const k = strength * (1 - age / duration);
  return { x: (random(`sx${frame}`) - 0.5) * 2 * k, y: (random(`sy${frame}`) - 0.5) * 2 * k };
}

export type TimedWord = { readonly word: string; readonly start: number; readonly end: number; readonly chunk: number };

/**
 * Word timings estimated inside each caption phrase, by character share.
 * Words are grouped into short caption chunks (max 3 words / ~22 characters)
 * that never cross a phrase boundary.
 */
let chunkId = 0;
export const words: TimedWord[] = captions.flatMap((cue) => {
  const parts = cue.text.split(" ");
  const total = parts.reduce((n, w) => n + w.length + 1, 0);
  let acc = 0;
  let chunkChars = 0;
  let chunkCount = 0;
  chunkId++;
  return parts.map((word) => {
    if (chunkCount > 0 && (chunkCount >= 3 || chunkChars + word.length > 22)) {
      chunkId++;
      chunkChars = 0;
      chunkCount = 0;
    }
    chunkChars += word.length + 1;
    chunkCount++;
    const start = cue.start + ((cue.end - cue.start) * acc) / total;
    acc += word.length + 1;
    return { word, start, end: cue.start + ((cue.end - cue.start) * acc) / total, chunk: chunkId };
  });
});

/** Start time of the first spoken word beginning with `prefix`, at or after `after` seconds. */
export function wordAt(prefix: string, after = 0): number {
  const p = prefix.toLowerCase();
  const hit = words.find((w) => w.start >= after - 0.01 && w.word.toLowerCase().startsWith(p));
  if (!hit) throw new Error(`No narration word starting with "${prefix}" after ${after}s`);
  return hit.start;
}
