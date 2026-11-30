import { captions } from "../reel/timeline";

// One-line captions: words timed by character share inside each narration
// phrase, grouped into lines of at most 7 words / ~44 characters that never
// cross a phrase boundary.

export type CaptionLine = { readonly text: string; readonly start: number; readonly end: number; readonly hidden: boolean };

export const captionLines: CaptionLine[] = captions.flatMap((cue) => {
  const parts = cue.text.split(" ");
  const total = parts.reduce((n, w) => n + w.length + 1, 0);
  const lines: CaptionLine[] = [];
  let acc = 0;
  let current: string[] = [];
  let lineStart = cue.start;
  parts.forEach((word, i) => {
    const wordStart = cue.start + ((cue.end - cue.start) * acc) / total;
    const chars = current.join(" ").length;
    if (current.length > 0 && (current.length >= 7 || chars + word.length + 1 > 44)) {
      lines.push({ text: current.join(" "), start: lineStart, end: wordStart, hidden: Boolean(cue.hidden) });
      current = [];
      lineStart = wordStart;
    }
    current.push(word);
    acc += word.length + 1;
    if (i === parts.length - 1) lines.push({ text: current.join(" "), start: lineStart, end: cue.end, hidden: Boolean(cue.hidden) });
  });
  return lines;
});
