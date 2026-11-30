import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import portrait from "../../assets/profile.png";
import { NARRATION_FILE } from "../reel/theme";
import { FPS, shake, slam, useCreatorFonts, words } from "./kit";
import { ink, lime, mono, paper, sans, serif, stone } from "./theme";

// Style sample for the creator-edit direction: hard cuts on the words, slams,
// a speed-ramped punch-in, an iris match cut, a freeze frame, a split screen
// and word-by-word captions. Uses only the real portrait.

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const sec = (frame: number) => frame / FPS;

const heavy = (size: number, colour = ink): CSSProperties => ({
  fontFamily: sans,
  fontWeight: 900,
  fontSize: size,
  lineHeight: 0.86,
  letterSpacing: "-0.045em",
  textTransform: "uppercase",
  color: colour,
});

/** Hard cut: content exists only between `from` and `to` seconds. */
function Shot({ from, to, bg, children }: { from: number; to: number; bg?: string; children: ReactNode }) {
  const t = sec(useCurrentFrame());
  if (t < from || t >= to) return null;
  return <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden" }}>{children}</AbsoluteFill>;
}

/** Word that slams in (scale overshoot) at `at` seconds. */
function Slam({ at, children, style, from = 1.6 }: { at: number; children: ReactNode; style?: CSSProperties; from?: number }) {
  const frame = useCurrentFrame();
  if (sec(frame) < at) return null;
  const p = slam(frame, at);
  return <div style={{ transform: `scale(${interpolate(p, [0, 1], [from, 1])})`, transformOrigin: "left center", ...style }}>{children}</div>;
}

/** Letters rise out of a mask one after another. */
function MaskRise({ at, text, style }: { at: number; text: string; style: CSSProperties }) {
  const frame = useCurrentFrame();
  return (
    <div style={{ display: "flex", overflow: "hidden", paddingBottom: 8 }}>
      {text.split("").map((ch, i) => {
        const p = interpolate(frame, [at * FPS + i * 1.4, at * FPS + i * 1.4 + 7], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
        return (
          <span key={i} style={{ ...style, display: "inline-block", transform: `translateY(${p * 110}%)` }}>
            {ch}
          </span>
        );
      })}
    </div>
  );
}

/** One white frame on impact. */
function Flash({ at }: { at: number }) {
  const frame = useCurrentFrame();
  const f = Math.round(at * FPS);
  return frame >= f && frame < f + 2 ? <AbsoluteFill style={{ backgroundColor: "#fff", opacity: frame === f ? 0.9 : 0.4 }} /> : null;
}

/** Film grain, subtle and natural. */
function Grain() {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: 0.06, mixBlendMode: "multiply", pointerEvents: "none" }}>
      <svg width={1080} height={1920}>
        <filter id="cs-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(frame / 2) % 9} />
        </filter>
        <rect width="100%" height="100%" filter="url(#cs-grain)" />
      </svg>
    </AbsoluteFill>
  );
}

const photoGrade: CSSProperties = { filter: "contrast(1.06) saturate(1.04) brightness(1.02)" };

function Photo({ style, position = "50% 35%", scale = 1 }: { style?: CSSProperties; position?: string; scale?: number }) {
  return (
    <Img
      src={portrait}
      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: position, transform: `scale(${scale})`, ...photoGrade, ...style }}
    />
  );
}

/** Creator-style captions: 1–3 words at a time, current word in lime. */
function WordCaptions({ from, to }: { from: number; to: number }) {
  const t = sec(useCurrentFrame());
  if (t < from || t >= to) return null;
  const i = words.findIndex((w) => t >= w.start - 0.03 && t < w.end + 0.25);
  if (i < 0) return null;
  const chunkStart = i - (i % 3);
  const chunk = words.slice(chunkStart, chunkStart + 3).filter((w) => w.start - 0.03 <= t + 0.5);
  return (
    <div style={{ position: "absolute", top: 1360, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ display: "flex", gap: 16, padding: "14px 26px", borderRadius: 18, backgroundColor: "rgba(19,18,16,0.86)" }}>
        {chunk.map((w, k) => {
          const active = chunkStart + k === i;
          return (
            <span key={w.start} style={{ fontFamily: sans, fontWeight: 800, fontSize: 54, letterSpacing: "-0.02em", color: active ? lime : paper }}>
              {w.word}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export const CreatorSample: React.FC = () => {
  useCreatorFonts();
  const frame = useCurrentFrame();
  const t = sec(frame);

  // Impacts drive the camera shake.
  const s = [shake(frame, 0.03, 22), shake(frame, 6.29, 26), shake(frame, 2.35, 10)].reduce(
    (a, b) => ({ x: a.x + b.x, y: a.y + b.y }),
    { x: 0, y: 0 },
  );

  // Iris match cut into the photo, then a speed-ramped punch-in (fast → slow).
  const iris = interpolate(t, [5.95, 6.28], [0, 1250], { ...clamp, easing: Easing.in(Easing.cubic) });
  const ramp = interpolate(t, [5.95, 6.9], [1.75, 1.06], { ...clamp, easing: Easing.bezier(0.05, 0.9, 0.2, 1) });
  const rampBlur = interpolate(t, [5.95, 6.25, 6.5], [10, 4, 0], clamp);

  // Freeze frame: the photo shrinks into a print with a white border.
  const freeze = interpolate(t, [6.85, 7.05], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  // Whip pan out at the end of the sample.
  const whip = interpolate(t, [16.0, 16.25], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });

  const introWords = [
    { w: "I'm", at: 4.01 },
    { w: "here", at: 4.2 },
    { w: "to", at: 4.4 },
    { w: "introduce", at: 4.52 },
    { w: "you", at: 4.97 },
    { w: "to", at: 5.14 },
    { w: "my", at: 5.28 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: ink }}>
      <Audio src={staticFile(NARRATION_FILE)} />
      <AbsoluteFill style={{ transform: `translate(${s.x - whip * 1080}px, ${s.y}px)`, filter: whip > 0 ? `blur(${whip * 30}px)` : undefined }}>
        {/* 1 · "Hi," */}
        <Shot from={0} to={0.5} bg={ink}>
          <div style={{ position: "absolute", left: 90, top: 700 }}>
            <Slam at={0.03} from={2.2}>
              <div style={heavy(420, lime)}>Hi,</div>
            </Slam>
          </div>
        </Shot>

        {/* 2 · "I'm Mirna," */}
        <Shot from={0.5} to={1.45} bg={paper}>
          <div style={{ position: "absolute", left: 80, top: 640 }}>
            <MaskRise at={0.57} text="I'M" style={heavy(150)} />
            <MaskRise at={0.8} text="MIRNA" style={heavy(300)} />
          </div>
        </Shot>

        {/* 3 · "Ankit's virtual assistant." — each word cuts in on the beat */}
        <Shot from={1.45} to={3.1} bg={lime}>
          <div style={{ position: "absolute", left: 80, top: 560, display: "flex", flexDirection: "column", gap: 18 }}>
            <Slam at={1.48}>
              <div style={heavy(210)}>Ankit’s</div>
            </Slam>
            <Slam at={1.95}>
              <div style={heavy(210)}>virtual</div>
            </Slam>
            <Slam at={2.35}>
              <div style={{ ...heavy(156), color: paper, backgroundColor: ink, padding: "14px 22px 8px", display: "inline-block" }}>assistant.</div>
            </Slam>
          </div>
        </Shot>

        {/* 4 · "And today," — a breath */}
        <Shot from={3.1} to={3.95} bg={ink}>
          <div style={{ position: "absolute", top: 860, width: "100%", textAlign: "center", fontFamily: serif, fontStyle: "italic", fontSize: 150, color: paper, opacity: interpolate(t, [3.17, 3.35], [0, 1], clamp) }}>
            and today,
          </div>
        </Shot>

        {/* 5 · "I'm here to introduce you to my creator —" */}
        <Shot from={3.95} to={6.28} bg={paper}>
          <div style={{ position: "absolute", left: 80, top: 520, width: 920, display: "flex", flexWrap: "wrap", gap: "6px 30px" }}>
            {introWords.map((w) =>
              t >= w.at ? (
                <span key={w.at} style={{ ...heavy(132), transform: `translateY(${(1 - slam(frame, w.at, 420)) * 40}px)` }}>
                  {w.w}
                </span>
              ) : null,
            )}
          </div>
          <div style={{ position: "absolute", left: 80, top: 1010 }}>
            <Slam at={5.45} from={1.9}>
              <div style={{ ...heavy(196), backgroundColor: lime, padding: "18px 24px 6px", display: "inline-block" }}>creator</div>
            </Slam>
          </div>
          {/* Iris: a dot grows from the end of "creator" and opens onto the photo. */}
          <div
            style={{
              position: "absolute",
              left: 860 - iris,
              top: 1110 - iris,
              width: iris * 2,
              height: iris * 2,
              borderRadius: "50%",
              overflow: "hidden",
              backgroundColor: ink,
            }}
          >
            <div style={{ position: "absolute", left: iris - 860, top: iris - 1110, width: 1080, height: 1920 }}>
              <Photo scale={ramp} style={{ filter: `blur(${rampBlur}px) contrast(1.06) saturate(1.04)` }} />
            </div>
          </div>
        </Shot>

        {/* 6 · "Ankit." — speed-ramped punch-in, slam, flash */}
        <Shot from={6.28} to={6.85} bg={ink}>
          <Photo scale={ramp} style={{ filter: `blur(${rampBlur}px) contrast(1.06) saturate(1.04)` }} />
          <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(19,18,16,0) 55%, rgba(19,18,16,0.7) 100%)" }} />
          <div style={{ position: "absolute", left: 70, top: 1180 }}>
            <Slam at={6.29} from={1.8}>
              <div style={heavy(250, paper)}>Ankit.</div>
            </Slam>
          </div>
        </Shot>

        {/* 7 · Freeze frame: the shot becomes a print, taped to the page */}
        <Shot from={6.85} to={7.33} bg={paper}>
          <div
            style={{
              position: "absolute",
              left: interpolate(freeze, [0, 1], [0, 150]),
              top: interpolate(freeze, [0, 1], [0, 330]),
              width: interpolate(freeze, [0, 1], [1080, 780]),
              height: interpolate(freeze, [0, 1], [1920, 1100]),
              border: `${18 * freeze}px solid #fff`,
              boxShadow: `0 ${30 * freeze}px ${70 * freeze}px rgba(0,0,0,0.28)`,
              transform: `rotate(${-4 * freeze}deg)`,
              overflow: "hidden",
            }}
          >
            <Photo scale={1.06} />
          </div>
          <div
            style={{
              position: "absolute",
              left: 300,
              top: 1360,
              padding: "14px 28px",
              backgroundColor: lime,
              transform: `rotate(3deg) scale(${slam(frame, 6.95)})`,
              fontFamily: mono,
              fontWeight: 500,
              fontSize: 30,
              letterSpacing: "0.12em",
              color: ink,
            }}
          >
            ANKIT MAJUMDER
          </div>
        </Shot>

        {/* 8 · Split screen: three crops slide in, then the degree */}
        <Shot from={7.33} to={10.3} bg={ink}>
          {[
            { at: 7.33, pos: "38% 30%", scale: 2.1, dir: -1 },
            { at: 7.45, pos: "50% 35%", scale: 1.0, dir: 1 },
            { at: 7.57, pos: "60% 75%", scale: 1.7, dir: -1 },
          ].map((p, i) => {
            const k = interpolate(t, [p.at, p.at + 0.28], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
            return (
              <div key={i} style={{ position: "absolute", left: i * 360, top: k * 1920 * p.dir, width: 356, height: 1920, overflow: "hidden" }}>
                <div style={{ position: "absolute", left: -i * 360, width: 1080, height: 1920 }}>
                  <Photo position={p.pos} scale={p.scale} />
                </div>
              </div>
            );
          })}
          <div style={{ position: "absolute", left: 60, top: 620, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
            <Slam at={7.62}>
              <div style={{ ...heavy(150), backgroundColor: lime, padding: "16px 22px 4px" }}>2nd year</div>
            </Slam>
            <Slam at={8.4}>
              <div style={{ ...heavy(96, paper), backgroundColor: ink, padding: "14px 22px 4px" }}>Computer science</div>
            </Slam>
            <Slam at={9.1}>
              <div style={{ ...heavy(96, paper), backgroundColor: ink, padding: "14px 22px 4px" }}>& engineering</div>
            </Slam>
          </div>
        </Shot>

        {/* 9 · "specialising in Artificial Intelligence and Machine Learning" */}
        <Shot from={10.3} to={13.62} bg={paper}>
          <div style={{ position: "absolute", left: 80, top: 370, fontFamily: mono, fontWeight: 500, fontSize: 30, letterSpacing: "0.14em", color: stone, opacity: interpolate(t, [10.42, 10.6], [0, 1], clamp) }}>
            SPECIALISING IN
          </div>
          <div style={{ position: "absolute", left: 60, top: 440 }}>
            <Slam at={11.0} from={2}>
              <div style={heavy(380)}>AI</div>
            </Slam>
            <Slam at={11.2}>
              <div style={{ fontFamily: mono, fontSize: 28, letterSpacing: "0.12em", color: ink, marginTop: 6 }}>ARTIFICIAL INTELLIGENCE</div>
            </Slam>
          </div>
          <div style={{ position: "absolute", left: 90, top: 860, fontFamily: serif, fontStyle: "italic", fontSize: 190, color: ink, opacity: interpolate(t, [12.1, 12.3], [0, 1], clamp) }}>
            &
          </div>
          <div style={{ position: "absolute", left: 300, top: 890 }}>
            <Slam at={12.4} from={2}>
              <div style={{ ...heavy(330), backgroundColor: lime, padding: "10px 20px 0" }}>ML</div>
            </Slam>
            <Slam at={12.6}>
              <div style={{ fontFamily: mono, fontSize: 28, letterSpacing: "0.12em", color: ink, marginTop: 14 }}>MACHINE LEARNING</div>
            </Slam>
          </div>
          {/* A small print of the portrait drifts in at the corner. */}
          <div
            style={{
              position: "absolute",
              left: 690,
              top: interpolate(t, [10.4, 10.9], [-500, 430], { ...clamp, easing: Easing.out(Easing.cubic) }),
              width: 270,
              height: 340,
              border: "12px solid #fff",
              boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
              transform: `rotate(${6 + Math.sin(t * 1.3) * 1.5}deg)`,
              overflow: "hidden",
            }}
          >
            <Photo scale={1.15} position="50% 25%" />
          </div>
        </Shot>

        {/* 10 · "at EPCET, Bengaluru." — letters land as they are spoken */}
        <Shot from={13.62} to={16.6} bg={paper}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 900, overflow: "hidden" }}>
            <Photo position="50% 28%" scale={interpolate(t, [13.62, 16.2], [1.18, 1.3], clamp)} />
          </div>
          <div style={{ position: "absolute", left: 70, top: 960, display: "flex" }}>
            {"EPCET".split("").map((ch, i) => {
              const at = 13.79 + i * 0.15;
              return t >= at ? (
                <span key={i} style={{ ...heavy(250), display: "inline-block", transform: `translateY(${(1 - slam(frame, at, 420)) * 60}px)` }}>
                  {ch}
                </span>
              ) : null;
            })}
          </div>
          <div style={{ position: "absolute", left: 76, top: 1210 }}>
            <Slam at={14.6} from={1.4}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 16, padding: "16px 28px", backgroundColor: ink, borderRadius: 999 }}>
                <svg width={34} height={34} viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, letterSpacing: "-0.01em", color: paper }}>Bengaluru</span>
              </div>
            </Slam>
          </div>
        </Shot>
      </AbsoluteFill>

      {/* Whip lands on a hint of what comes next. */}
      {whip > 0 && (
        <AbsoluteFill style={{ backgroundColor: ink, transform: `translateX(${(1 - whip) * 1080}px)` }}>
          <div style={{ position: "absolute", top: 900, width: "100%", textAlign: "center", fontFamily: mono, fontSize: 28, letterSpacing: "0.2em", color: stone }}>
            SAMPLE ENDS · STORY CONTINUES
          </div>
        </AbsoluteFill>
      )}

      <WordCaptions from={7.33} to={16.0} />
      <Flash at={6.29} />
      <Flash at={1.45} />
      <Grain />
    </AbsoluteFill>
  );
};
