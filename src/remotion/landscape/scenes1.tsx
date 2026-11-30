import { Easing, interpolate } from "remotion";
import { act2Beats as b2, act3Beats as b3 } from "../creator/beats";
import { clamp, useT } from "../creator/style";
import { Crop } from "../creator/ui";
import { mirna, shots } from "./media";
import { ink, lime, paper } from "../creator/theme";
import { margin } from "./constants";
import { PhotoCard, Rise, Rule, Scene } from "./parts";
import { body, coral, kicker, muted, quote, title } from "./typography";

// First half (0–57 s): Mirna, Ankit, curiosity, interests, systems.

const abs = (x: number, y: number) => ({ position: "absolute", left: x, top: y }) as const;

/* 1 · Mirna introduces herself (0–6.28 s) */
export function MirnaIntro() {
  const { t } = useT();
  const firstOut = interpolate(t, [2.85, 3.1], [1, 0], clamp);
  const introWords = [
    { at: 4.01, text: "I’m here to" },
    { at: 4.52, text: "introduce you" },
    { at: 5.14, text: "to my" },
  ];
  return (
    <Scene from={0} to={6.28} bg={paper}>
      <PhotoCard photo={mirna.photo} x={1110} y={100} w={600} h={830} fx={mirna.fx} fy={mirna.fy} from={0} to={3.4} until={3.1} colour={ink} tilt={2} />
      <PhotoCard photo={shots.halo} x={1060} y={130} w={700} h={780} fx={0.48} fy={0.42} from={3.0} to={6.28} colour={lime} tilt={-2} zoomFrom={1.25} zoomTo={1.05} />
      <div style={{ opacity: firstOut }}>
        <Rise at={0.05} style={abs(margin, 330)}>
          <div style={kicker()}>Hi, I’m</div>
        </Rise>
        <Rise at={0.6} style={abs(margin - 8, 380)}>
          <div style={title(230)}>Mirna</div>
        </Rise>
        <Rule at={1.2} x={margin} y={610} w={320} />
        <Rise at={1.48} style={abs(margin, 660)}>
          <div style={quote(68)}>Ankit’s virtual assistant.</div>
        </Rise>
      </div>
      <Rise at={3.17} style={abs(margin, 300)}>
        <div style={quote(64)}>And today,</div>
      </Rise>
      {introWords.map((w, i) => (
        <Rise key={w.at} at={w.at} style={abs(margin, 400 + i * 96)}>
          <div style={title(92)}>{w.text}</div>
        </Rise>
      ))}
      <Rise at={5.45} style={abs(margin, 690)}>
        <div style={{ ...title(92), display: "inline-block", backgroundColor: lime, padding: "12px 18px 2px" }}>creator —</div>
      </Rise>
    </Scene>
  );
}

/* 2 · Ankit: name and credentials (6.28–16.24 s) */
export function Identity() {
  const rows = [
    { at: 7.4, labelText: "Degree · 2nd year", value: "B.E. Computer Science & Engineering" },
    { at: 10.42, labelText: "Specialisation", value: "Artificial Intelligence & Machine Learning" },
    { at: 13.79, labelText: "Campus", value: "EPCET, Bengaluru" },
  ];
  return (
    <Scene from={6.28} to={16.24} bg={paper}>
      <PhotoCard photo={shots.aiAnkit} x={190} y={100} w={620} h={830} fx={0.47} fy={0.42} from={6.28} to={16.24} colour={ink} dx={-36} tilt={-2} duotone />
      <Rise at={6.35} style={abs(1020, 210)}>
        <div style={kicker()}>Meet</div>
      </Rise>
      <Rise at={6.29} style={abs(1012, 260)}>
        <div style={title(140)}>Ankit</div>
      </Rise>
      <Rise at={6.5} style={abs(1012, 390)}>
        <div style={title(140)}>Majumder</div>
      </Rise>
      <Rule at={6.9} x={1020} y={545} w={260} />
      {rows.map((r, i) => (
        <Rise key={r.value} at={r.at} style={abs(1020, 630 + i * 112)}>
          <div style={{ ...kicker(muted), fontSize: 22 }}>{r.labelText}</div>
          <div style={{ ...body(38), marginTop: 8 }}>{r.value}</div>
        </Rise>
      ))}
    </Scene>
  );
}

/* 3 · Curiosity (16.24–28.45 s) */
export function Curiosity() {
  const { t } = useT();
  const items = [
    { at: b2.exploring, word: "Exploring", note: "emerging technologies" },
    { at: b2.experimenting, word: "Experimenting", note: "with new ideas" },
    { at: b2.understanding, word: "Understanding", note: "how intelligent systems solve real-world challenges" },
  ];
  const active = items.filter((i) => t >= i.at).length - 1;
  return (
    <Scene from={16.24} to={28.45} bg={paper}>
      <PhotoCard photo={shots.desk} x={1140} y={100} w={620} h={830} fx={0.45} fy={0.55} from={16.24} to={b2.experimenting} until={b2.experimenting} colour={coral} tilt={2} />
      <PhotoCard photo={shots.code} x={1140} y={100} w={620} h={830} fx={0.45} fy={0.45} from={b2.experimenting - 0.1} to={b2.understanding} until={b2.understanding} colour={lime} tilt={-2} />
      <PhotoCard photo={shots.lightFace} x={1140} y={100} w={620} h={830} fx={0.5} fy={0.5} from={b2.understanding - 0.1} to={28.45} colour={coral} tilt={2} />
      <Rise at={16.4} style={abs(margin, 200)}>
        <div style={kicker()}>Curiosity</div>
      </Rise>
      <Rise at={16.6} style={abs(margin, 250)}>
        <div style={quote(76)}>Technology isn’t limited</div>
      </Rise>
      <Rise at={b2.domain - 0.35} style={abs(margin, 335)}>
        <div style={quote(76)}>to one domain.</div>
      </Rise>
      {items.map((item, i) => (
        <Rise key={item.word} at={item.at} style={abs(margin, 500 + i * 130)}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 24, opacity: i === active ? 1 : 0.4 }}>
            <span style={{ ...kicker(), fontSize: 24 }}>{String(i + 1).padStart(2, "0")}</span>
            <div>
              <div style={body(60)}>{item.word}</div>
              <div style={{ ...kicker(muted), fontSize: 20, marginTop: 8, letterSpacing: "0.08em" }}>{item.note}</div>
            </div>
          </div>
        </Rise>
      ))}
    </Scene>
  );
}

/* 4 · Interests: thread-drawn hands reach to touch; each interest connects
   to the meeting point of the fingertips as it is spoken (28.45–41.33 s). */
export function Interests() {
  const { t } = useT();
  const items = [
    { at: b2.ai, text: "Artificial Intelligence" },
    { at: b2.ml, text: "Machine Learning" },
    { at: b2.retrieval, text: "Retrieval-Augmented Generation (RAG)" },
    { at: b2.agentic, text: "Agentic AI" },
    { at: b2.multimodal, text: "Multimodal Intelligence" },
    { at: b2.vision, text: "Computer Vision" },
    { at: b2.automation, text: "Intelligent Automation" },
  ];
  const active = items.filter((i) => t >= i.at).length - 1;
  const from = 28.45;
  const to = 41.33;
  // The fingertips sit at the centre of the image box (1340, 540) once zoomed in.
  const spark = { x: 1340, y: 540 };
  const zoom = interpolate(t, [from, to], [1.3, 1.55], clamp);
  const reveal = interpolate(t, [from, from + 1.2], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const last = active >= 0 ? items[active].at : from;
  const pulse = active >= 0 ? 1 + 0.9 * Math.exp(-(t - last) * 5) : 0;
  const draw = active >= 0 ? interpolate(t, [last, last + 0.45], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 0;
  const rowY = (i: number) => 360 + i * 84;
  const lineStart = { x: 960, y: active >= 0 ? rowY(active) + 22 : 0 };

  return (
    <Scene from={from} to={to} bg={ink}>
      {/* Hands: screen-blended so only the white threads show; left edge fades out. */}
      <div
        style={{
          position: "absolute",
          left: 760,
          top: 0,
          opacity: reveal,
          mixBlendMode: "screen",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 30%)",
          maskImage: "linear-gradient(to right, transparent 0%, black 30%)",
        }}
      >
        <Crop photo={shots.interestsHands} fx={0.402} fy={0.5} zoom={zoom} boxW={1160} boxH={1080} imgStyle={{ filter: "contrast(1.1)" }} />
      </div>

      {/* A lime thread from the spoken interest to the fingertips. */}
      {active >= 0 && (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <line
            x1={lineStart.x}
            y1={lineStart.y}
            x2={lineStart.x + (spark.x - lineStart.x) * draw}
            y2={lineStart.y + (spark.y - lineStart.y) * draw}
            stroke={lime}
            strokeWidth={3}
          />
        </svg>
      )}
      {active >= 0 && (
        <div
          style={{
            position: "absolute",
            left: spark.x - 11,
            top: spark.y - 11,
            width: 22,
            height: 22,
            borderRadius: 999,
            backgroundColor: lime,
            transform: `scale(${pulse})`,
          }}
        />
      )}

      <Rise at={28.6} style={abs(margin, 170)}>
        <div style={kicker(lime)}>Fields of interest</div>
      </Rise>
      <Rise at={28.74} style={abs(margin, 220)}>
        <div style={quote(80, paper)}>His interests span</div>
      </Rise>
      {items.map((item, i) => (
        <Rise key={item.text} at={item.at} style={abs(margin, rowY(i))}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 22, opacity: i === active ? 1 : 0.5 }}>
            <span style={{ ...kicker(lime), fontSize: 22 }}>{String(i + 1).padStart(2, "0")}</span>
            <span style={body(i === 2 ? 38 : 44, paper)}>{item.text}</span>
          </div>
        </Rise>
      ))}
    </Scene>
  );
}

/* 5 · How systems work together (41.33–53.48 s) */
export function Systems() {
  const { t } = useT();
  const tiles = [
    { at: b2.llm, lines: ["Large language", "models"] },
    { at: b2.vector, lines: ["Vector", "databases"] },
    { at: b2.semantic, lines: ["Semantic", "search"] },
    { at: b2.agents, lines: ["Autonomous", "AI agents"] },
  ];
  const gather = interpolate(t, [b2.together, b2.together + 0.6], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const gap = 40 - 32 * gather;
  const w = 380;
  const x0 = (1920 - (4 * w + 3 * gap)) / 2;
  return (
    <Scene from={41.33} to={53.48} bg={paper}>
      <Rise at={41.45} style={abs(margin, 170)}>
        <div style={kicker()}>Particularly fascinated by</div>
      </Rise>
      <Rise at={41.6} style={abs(margin, 220)}>
        <div style={quote(76)}>how the pieces work together</div>
      </Rise>
      {tiles.map((tile, i) => (
        <Rise key={tile.lines[0]} at={tile.at} style={abs(x0 + i * (w + gap), 400)}>
          <div style={{ width: w, height: 280, boxSizing: "border-box", border: `4px solid ${ink}`, backgroundColor: i === 0 ? ink : paper, padding: 28, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <span style={{ ...kicker(i === 0 ? lime : ink), fontSize: 22 }}>{String(i + 1).padStart(2, "0")}</span>
            <div>
              {tile.lines.map((line) => (
                <div key={line} style={body(44, i === 0 ? paper : ink)}>
                  {line}
                </div>
              ))}
            </div>
          </div>
        </Rise>
      ))}
      <Rule at={b2.together + 0.2} x={x0} y={720} w={4 * w + 3 * 8} />
      <Rise at={b2.context} style={abs(x0, 770)}>
        <div style={body(56)}>→ Context-aware, capable applications</div>
      </Rise>
    </Scene>
  );
}

/* 6 · Section card (53.48–57.02 s) */
export function WorkIntro() {
  return (
    <Scene from={53.48} to={57.02} bg={ink}>
      <div style={{ position: "absolute", top: 330, width: "100%", textAlign: "center" }}>
        <Rise at={53.6}>
          <div style={kicker(lime)}>Selected work</div>
        </Rise>
        <Rise at={b3.interests} style={{ marginTop: 34 }}>
          <div style={quote(104, paper)}>From interests</div>
        </Rise>
        <Rise at={b3.ideas - 0.3} style={{ marginTop: 18 }}>
          <div style={title(150, lime)}>to ideas.</div>
        </Rise>
        <Rise at={b3.ideas + 0.2} style={{ marginTop: 40 }}>
          <div style={kicker(paper)}>4 projects</div>
        </Rise>
      </div>
    </Scene>
  );
}
