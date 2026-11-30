import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { act2Beats as b } from "../beats";
import { boxed, clamp, heavy, label, media, photos, rampEase, useT, type Photo } from "../style";
import { ink, lime, paper } from "../theme";
import { Crop, Duotone, Pic, Pop, Print, Shot, Slam } from "../ui";

// Act 2 · Curiosity, interests and how systems connect (16.24–53.48 s).

const at = (x: number, y: number, children: ReactNode, style?: CSSProperties) => (
  <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>
);

/** Interest card: index, big words, hard-cut background. */
function Interest({ from, to, index, bg, children }: { from: number; to: number; index: number; bg: string; children: ReactNode }) {
  const fg = bg === ink ? paper : ink;
  return (
    <Shot from={from} to={to} bg={bg}>
      {at(80, 360, <div style={label(28, fg)}>{`Interest ${String(index).padStart(2, "0")} / 07`}</div>)}
      {children}
    </Shot>
  );
}

/** Camera-viewfinder corners that close in around a box. */
function Viewfinder({ x, y, w, h, start, colour = ink }: { x: number; y: number; w: number; h: number; start: number; colour?: string }) {
  const { t } = useT();
  const p = interpolate(t, [start, start + 0.35], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const g = 50 * p;
  const c = 54;
  const s: CSSProperties = { position: "absolute", width: c, height: c, borderColor: colour, borderStyle: "solid", borderWidth: 0 };
  return (
    <>
      <div style={{ ...s, left: x - g, top: y - g, borderTopWidth: 8, borderLeftWidth: 8 }} />
      <div style={{ ...s, left: x + w - c + g, top: y - g, borderTopWidth: 8, borderRightWidth: 8 }} />
      <div style={{ ...s, left: x - g, top: y + h - c + g, borderBottomWidth: 8, borderLeftWidth: 8 }} />
      <div style={{ ...s, left: x + w - c + g, top: y + h - c + g, borderBottomWidth: 8, borderRightWidth: 8 }} />
    </>
  );
}

/** A quick detail cutaway from a real photo, with a small settling punch-in. */
function Cutaway({ from, to, photo, fx, fy, zoom }: { from: number; to: number; photo: Photo; fx: number; fy: number; zoom: number }) {
  const { t } = useT();
  const z = interpolate(t, [from, to], [zoom * 1.15, zoom], { ...clamp, easing: rampEase });
  return (
    <Shot from={from} to={to} bg={ink}>
      <Crop photo={photo} fx={fx} fy={fy} zoom={z} />
    </Shot>
  );
}

/**
 * Flat, editorial concept graphic: related terms drift in, then link to a
 * central "LLMs" as it is spoken. No glow, no sci-fi.
 */
const terms = [
  { w: "context", x: 90, y: 640 },
  { w: "embeddings", x: 640, y: 640 },
  { w: "retrieval", x: 50, y: 830 },
  { w: "reasoning", x: 830, y: 830 },
  { w: "tokens", x: 130, y: 1010 },
  { w: "prompts", x: 450, y: 1010 },
  { w: "agents", x: 760, y: 1010 },
];

function ConceptMap() {
  const { frame, t } = useT();
  const hub = { x: 540, y: 800 };
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {terms.map((term, i) => {
          const p = interpolate(t, [b.llm + 0.1 + i * 0.07, b.llm + 0.45 + i * 0.07], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
          return <line key={term.w} x1={hub.x} y1={hub.y} x2={hub.x + (term.x + 60 - hub.x) * p} y2={hub.y + (term.y - 10 - hub.y) * p} stroke={ink} strokeWidth={3} />;
        })}
      </svg>
      {terms.map((term, i) => {
        const appear = interpolate(t, [41.6 + i * 0.18, 41.9 + i * 0.18], [0, 1], clamp);
        const drift = Math.sin(frame / 22 + i) * 6;
        return (
          <div key={term.w} style={{ position: "absolute", left: term.x, top: term.y - 30 + drift, opacity: appear }}>
            <div style={{ ...label(30), padding: "10px 16px", border: `3px solid ${ink}`, backgroundColor: paper }}>{term.w}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: hub.x - 210, top: hub.y - 100 }}>
        <Slam at={b.llm} from={2} origin="center">
          <div style={{ ...boxed(170, ink, paper), textTransform: "none" }}>LLMs</div>
        </Slam>
      </div>
    </AbsoluteFill>
  );
}

export function Act2() {
  const { t } = useT();

  // Speed-ramped punch-ins on the photos.
  const deskRamp = interpolate(t, [b.exploring, b.exploring + 0.8], [1.4, 1.06], { ...clamp, easing: rampEase });
  const printDrop = interpolate(t, [b.experimenting + 0.34, b.experimenting + 0.66], [-1400, 330], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
  const splitIn = interpolate(t, [b.understanding, b.understanding + 0.3], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const strike = interpolate(t, [b.domain + 0.25, b.domain + 0.55], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const gather = interpolate(t, [b.together, b.together + 0.3], [1, 0], { ...clamp, easing: Easing.in(Easing.cubic) });

  const tiles = [
    { at: b.llm, x: 64, y: 380, bg: ink, fg: paper, lines: ["LLMs"], size: 150, upper: false, border: false },
    { at: b.vector, x: 560, y: 380, bg: lime, fg: ink, lines: ["Vector", "databases"], size: 70, upper: true, border: false },
    { at: b.semantic, x: 64, y: 820, bg: paper, fg: ink, lines: ["Semantic", "search"], size: 76, upper: true, border: true },
    { at: b.agents, x: 560, y: 820, bg: ink, fg: lime, lines: ["AI", "agents"], size: 96, upper: true, border: false },
  ];

  return (
    <AbsoluteFill>
      {/* "But for Ankit, technology isn't limited to one domain." */}
      <Shot from={16.24} to={16.62} bg={lime}>
        {at(220, 470, <Slam at={16.24} from={1.3} origin="center"><div style={{ transform: "rotate(-4deg)" }}><Duotone photo={photos.aiLikeness} w={640} h={820} fy={0.32} zoom={1.5} /></div></Slam>)}
      </Shot>
      <Shot from={16.62} to={b.exploring - 0.02} bg={ink}>
        {at(80, 470, <Pop at={16.64}><div style={label(34, paper)}>But for Ankit,</div></Pop>)}
        {at(70, 560, <Slam at={b.technology} from={1.9}><div style={heavy(136, lime)}>Technology</div></Slam>)}
        {at(70, 720, <Pop at={b.isnt}><div style={heavy(120, paper)}>isn’t limited</div></Pop>)}
        {at(
          70,
          860,
          <Pop at={b.domain - 0.35}>
            <div style={{ position: "relative", display: "inline-block" }}>
              <div style={heavy(120, paper)}>to one domain.</div>
              <div style={{ position: "absolute", left: 200, top: 46, width: 690 * strike, height: 16, backgroundColor: lime, transform: "rotate(-3deg)" }} />
            </div>
          </Pop>,
        )}
      </Shot>

      {/* "He's constantly exploring emerging technologies," — his editing desk */}
      <Shot from={b.exploring - 0.02} to={b.emerging + 0.1} bg={ink}>
        <Pic src={media.deskGrading} position="50% 35%" scale={deskRamp} />
        <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(19,18,16,0) 40%, rgba(19,18,16,0.75) 75%)" }} />
        {at(70, 930, <Slam at={b.exploring}><div style={boxed(150, lime, ink)}>Exploring</div></Slam>)}
      </Shot>
      <Shot from={b.emerging + 0.1} to={b.experimenting} bg={ink}>
        <Crop photo={photos.laptopLounge} fx={0.62} fy={0.72} zoom={interpolate(t, [b.emerging + 0.1, b.emerging + 0.9], [2.0, 1.55], { ...clamp, easing: rampEase })} />
        <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(19,18,16,0) 40%, rgba(19,18,16,0.75) 75%)" }} />
        {at(70, 930, <Slam at={b.exploring}><div style={boxed(150, lime, ink)}>Exploring</div></Slam>)}
        {at(70, 1110, <Pop at={b.emerging}><div style={boxed(70, ink, paper)}>emerging technologies</div></Pop>)}
      </Shot>

      {/* "experimenting with new ideas," — his field setup drops in as a print */}
      <Shot from={b.experimenting} to={b.experimenting + 0.34} bg={ink}>
        <Crop photo={photos.cropFrame} fx={0.52} fy={0.42} zoom={interpolate(t, [b.experimenting, b.experimenting + 0.34], [1.35, 1.15], clamp)} />
      </Shot>
      <Shot from={b.experimenting + 0.34} to={b.understanding} bg={paper}>
        <div style={{ position: "absolute", left: 0, top: printDrop - 330, width: 1080, height: 1920 }}>
          <Print src={media.fieldLaptop} x={150} y={300} w={780} h={820} rotate={-4} position="50% 60%" tape="New ideas" />
        </div>
        {at(70, 1190, <Slam at={b.experimenting + 0.4}><div style={heavy(100)}>Experimenting</div></Slam>)}
      </Shot>

      {/* "and understanding how intelligent systems can solve real-world challenges." — split screen */}
      <Shot from={b.understanding} to={28.45} bg={ink}>
        <div style={{ position: "absolute", left: -1080 * splitIn, top: 0, width: 1080, height: 900, overflow: "hidden" }}>
          <Pic src={media.streamDesk} position="50% 45%" scale={interpolate(t, [24.2, 28.45], [1.05, 1.18], clamp)} />
        </div>
        <div style={{ position: "absolute", left: 1080 * splitIn, top: 1020, width: 1080, height: 900, overflow: "hidden" }}>
          <Pic src={media.deskGrading} position="45% 30%" scale={interpolate(t, [24.2, 28.45], [1.7, 1.55], clamp)} />
        </div>
        <div style={{ position: "absolute", left: 0, top: 900, width: 1080, height: 120, backgroundColor: ink }} />
        {at(60, 905, <Slam at={b.understanding + 0.05} from={1.4}><div style={heavy(110, lime)}>Understanding</div></Slam>)}
        {at(60, 1050, <Pop at={b.intelligentSystems}><div style={boxed(64, paper, ink)}>intelligent systems</div></Pop>)}
        {at(60, 1150, <Pop at={b.realWorld}><div style={boxed(64, lime, ink)}>→ real-world challenges</div></Pop>)}
      </Shot>

      {/* "His interests span …" */}
      <Shot from={28.45} to={b.ai - 0.04} bg={ink}>
        {at(70, 640, <Pop at={b.his}><div style={heavy(150, paper)}>His</div></Pop>)}
        {at(70, 790, <Pop at={b.interests}><div style={heavy(150, paper)}>interests</div></Pop>)}
        {at(70, 940, <Slam at={b.span}><div style={boxed(150, lime, ink)}>span</div></Slam>)}
      </Shot>

      <Interest from={b.ai - 0.04} to={b.ml - 0.04} index={1} bg={paper}>
        {at(70, 620, <Slam at={b.ai}><div style={heavy(118)}>Artificial</div></Slam>)}
        {at(70, 740, <Slam at={b.ai + 0.25}><div style={boxed(118, lime, ink)}>intelligence</div></Slam>)}
      </Interest>
      <Interest from={b.ml - 0.04} to={b.retrieval - 0.04} index={2} bg={ink}>
        {at(70, 620, <Slam at={b.ml}><div style={heavy(150, paper)}>Machine</div></Slam>)}
        {at(70, 760, <Slam at={b.ml + 0.25}><div style={heavy(150, lime)}>learning</div></Slam>)}
      </Interest>
      <Interest from={b.retrieval - 0.04} to={b.agentic - 0.04} index={3} bg={lime}>
        {at(70, 470, <Pop at={b.retrieval}><div style={heavy(112)}>Retrieval-</div></Pop>)}
        {at(70, 580, <Pop at={b.retrieval + 0.4}><div style={heavy(112)}>augmented</div></Pop>)}
        {at(70, 690, <Pop at={b.retrieval + 0.8}><div style={heavy(112)}>generation</div></Pop>)}
        {at(70, 860, <Slam at={b.rag} from={2.2}><div style={boxed(230, ink, lime)}>RAG</div></Slam>)}
      </Interest>
      <Interest from={b.agentic - 0.04} to={b.multimodal - 0.04} index={4} bg={paper}>
        {at(70, 620, <Slam at={b.agentic}><div style={heavy(170)}>Agentic</div></Slam>)}
        {at(70, 790, <Slam at={b.agentic + 0.3}><div style={boxed(170, lime, ink)}>AI</div></Slam>)}
      </Interest>
      <Interest from={b.multimodal - 0.04} to={b.vision - 0.04} index={5} bg={ink}>
        {at(70, 660, <Slam at={b.multimodal}><div style={heavy(130, paper)}>Multimodal</div></Slam>)}
        {at(76, 800, <Pop at={b.multimodal + 0.5}><div style={label(40, lime)}>intelligence</div></Pop>)}
      </Interest>
      <Interest from={b.vision - 0.04} to={b.automation - 0.04} index={6} bg={paper}>
        {at(70, 600, <Slam at={b.vision}><div style={heavy(150)}>Computer</div></Slam>)}
        {at(70, 800, <Slam at={b.vision + 0.3}><div style={heavy(150)}>vision</div></Slam>)}
        <Viewfinder x={40} y={770} w={640} h={200} start={b.vision + 0.35} />
      </Interest>
      <Interest from={b.automation - 0.04} to={41.33} index={7} bg={lime}>
        {at(70, 620, <Slam at={b.automation}><div style={heavy(120)}>Intelligent</div></Slam>)}
        {at(70, 740, <Slam at={b.automation + 0.35}><div style={boxed(120, ink, lime)}>automation</div></Slam>)}
      </Interest>

      {/* Quick detail cutaways from his own photos between interests. */}
      <Cutaway from={b.ml - 0.38} to={b.ml - 0.04} photo={photos.fieldLaptop} fx={0.72} fy={0.27} zoom={2.6} />
      <Cutaway from={b.retrieval - 0.38} to={b.retrieval - 0.04} photo={photos.deskGrading} fx={0.75} fy={0.67} zoom={2.4} />
      <Cutaway from={b.agentic - 0.38} to={b.agentic - 0.04} photo={photos.streamDesk} fx={0.24} fy={0.53} zoom={2.4} />
      <Cutaway from={b.multimodal - 0.36} to={b.multimodal - 0.04} photo={photos.streamDesk} fx={0.36} fy={0.72} zoom={2.4} />

      {/* Match cut: the viewfinder lands on an eye. */}
      <Shot from={b.vision + 0.72} to={b.automation - 0.04} bg={ink}>
        <Crop photo={photos.eye} fx={0.6} fy={0.4} zoom={interpolate(t, [b.vision + 0.72, b.automation], [1.7, 1.5], clamp)} />
        <Viewfinder x={240} y={640} w={600} h={420} start={b.vision + 0.72} colour={paper} />
      </Shot>

      {/* "He's particularly fascinated by how large language models," — words cluster around LLMs */}
      <Shot from={41.33} to={b.vector - 0.04} bg={paper}>
        <ConceptMap />
        {at(70, 380, <Pop at={41.5}><div style={label(30)}>Particularly</div></Pop>)}
        {at(70, 430, <Slam at={b.fascinated}><div style={boxed(120, lime, ink)}>Fascinated</div></Slam>)}
        {at(70, 1120, <Pop at={b.llm + 0.3}><div style={label(30)}>Large language models</div></Pop>)}
      </Shot>

      {/* Vector databases, semantic search and AI agents snap together */}
      <Shot from={b.vector - 0.04} to={53.48} bg={paper}>
        {tiles.map((tile, i) => {
          const dx = (i % 2 === 0 ? -1 : 1) * 24 * gather;
          const dy = (i < 2 ? -1 : 1) * 24 * gather;
          const body = (
            <div
              style={{
                width: 456,
                height: 420,
                backgroundColor: tile.bg,
                border: tile.border ? `6px solid ${ink}` : undefined,
                boxSizing: "border-box",
                padding: 32,
                display: "flex",
                flexDirection: "column",
                justifyContent: i < 2 ? "flex-start" : "flex-end",
                transform: `translate(${dx}px, ${dy}px) rotate(${(i % 2 ? 1.5 : -1.5) * gather}deg)`,
              }}
            >
              {tile.lines.map((line) => (
                <div key={line} style={{ ...heavy(tile.size, tile.fg), textTransform: tile.upper ? "uppercase" : "none" }}>
                  {line}
                </div>
              ))}
            </div>
          );
          return (
            <div key={tile.lines[0]} style={{ position: "absolute", left: tile.x, top: tile.y }}>
              {tile.at <= b.vector ? body : <Slam at={tile.at} from={1.5} origin="center">{body}</Slam>}
            </div>
          );
        })}
        {at(
          -40,
          690,
          <Slam at={b.context} from={1.3} origin="center">
            <div style={{ width: 1160, padding: "26px 0 18px", backgroundColor: lime, transform: "rotate(-4deg)", textAlign: "center", ...heavy(116) }}>Context-aware</div>
          </Slam>,
        )}
        {at(
          -40,
          860,
          <Slam at={b.applications - 0.35} from={1.3} origin="center">
            <div style={{ width: 1160, padding: "22px 0 14px", backgroundColor: ink, transform: "rotate(-4deg)", textAlign: "center", ...heavy(70, paper) }}>
              & capable applications
            </div>
          </Slam>,
        )}
      </Shot>
    </AbsoluteFill>
  );
}
