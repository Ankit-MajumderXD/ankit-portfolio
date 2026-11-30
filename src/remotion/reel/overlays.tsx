import { AbsoluteFill } from "remotion";
import { prog } from "./motion";
import { Waveform } from "./primitives";
import { monoLabel, useNow } from "./hooks";
import { NARRATION_SECONDS, color, font, layout } from "./theme";
import { captions, chapters } from "./timeline";

/** Phrase-level captions in sync with the narration, above Instagram's UI. */
export function Captions() {
  const { t } = useNow();
  const cue = captions.find((c) => t >= c.start - 0.05 && t < c.holdUntil);
  const visible = cue && !cue.hidden;
  const fade = cue ? Math.min(prog(t, cue.start - 0.05, 0.2), 1 - prog(t, cue.holdUntil - 0.15, 0.15)) : 0;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Scrim keeps captions readable over any scene. */}
      <AbsoluteFill
        style={{
          top: 1180,
          background: "linear-gradient(to bottom, rgba(10,12,15,0) 0%, rgba(10,12,15,0.78) 45%, rgba(10,12,15,0.9) 100%)",
        }}
      />
      <div style={{ position: "absolute", left: layout.x, top: layout.captionTop, width: 840 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14, opacity: 0.9 * (1 - prog(t, 128, 0.4)) }}>
          <Waveform width={64} height={22} bars={9} mode="scroll" step={2} minBar={2} />
          <span style={{ ...monoLabel, fontSize: 18, color: color.cobalt }}>Mirna</span>
        </div>
        {visible && (
          <div
            key={cue.start}
            style={{
              opacity: fade,
              transform: `translateY(${(1 - fade) * 8}px)`,
              fontFamily: font.body,
              fontWeight: 500,
              fontSize: 44,
              lineHeight: 1.28,
              color: color.fg,
              textShadow: "0 2px 18px rgba(0,0,0,0.6)",
            }}
          >
            {cue.text}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
}

/** Top bar: title, current chapter and a thin progress line. */
export function Hud() {
  const { t } = useNow();
  const opacity = prog(t, 1.2, 0.8) * (1 - prog(t, 129.2, 0.8));
  let index = 0;
  chapters.forEach((c, i) => {
    if (t >= c.from) index = i;
  });
  const progress = Math.min(1, t / NARRATION_SECONDS);

  return (
    <div style={{ position: "absolute", left: layout.x, top: layout.hudTop, width: layout.width, opacity }}>
      <div style={{ display: "flex", justifyContent: "space-between", ...monoLabel, fontSize: 18 }}>
        <span>Ankit Majumder</span>
        <span>
          <span style={{ color: color.fg }}>{String(index + 1).padStart(2, "0")}</span>
          {` / ${String(chapters.length).padStart(2, "0")} · ${chapters[index].label}`}
        </span>
      </div>
      <div style={{ marginTop: 14, height: 2, backgroundColor: color.faint }}>
        <div style={{ width: `${progress * 100}%`, height: 2, backgroundColor: color.cobalt }} />
      </div>
    </div>
  );
}

/** Final fade to black over the held tail. */
export function FadeOut() {
  const { t } = useNow();
  return <AbsoluteFill style={{ backgroundColor: "#000", opacity: prog(t, 130.55, 0.8), pointerEvents: "none" }} />;
}
