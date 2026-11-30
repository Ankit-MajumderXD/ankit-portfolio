import { AbsoluteFill, Img, interpolate } from "remotion";
import portrait from "../../../assets/profile.png";
import { EASE_IN_OUT, lerp, loudness, prog } from "../motion";
import { Kicker, Rise, Waveform } from "../primitives";
import { monoLabel, useNow } from "../hooks";
import { color, font, layout } from "../theme";

const serif = (size: number, italic = false) =>
  ({
    fontFamily: font.display,
    fontSize: size,
    fontStyle: italic ? "italic" : "normal",
    fontWeight: 400,
    lineHeight: 1,
    color: color.fg,
    letterSpacing: "-0.01em",
  }) as const;

/* 1 · Mirna introduces herself (0–7.05 s) */
export function MirnaScene() {
  const { t, frame } = useNow();
  const level = loudness(frame, 2);
  const collapse = prog(t, 6.7, 0.35, EASE_IN_OUT);
  const ring = 128 + level * 28;
  const ringIn = prog(t, 0.1, 1.2);

  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: 455, width: "100%", textAlign: "center" }}>
        <Rise at={0.5}>
          <div style={{ ...serif(176), letterSpacing: "0.02em" }}>Mirna</div>
        </Rise>
        <Rise at={1.45} style={{ marginTop: 26 }}>
          <div style={{ ...monoLabel, color: color.electric }}>Ankit’s virtual assistant</div>
        </Rise>
      </div>

      <div
        style={{
          position: "absolute",
          left: 540 - ring,
          top: 900 - ring,
          width: ring * 2,
          height: ring * 2,
          borderRadius: "50%",
          border: `1.5px solid ${color.cobalt}`,
          boxShadow: `0 0 ${40 + level * 70}px ${color.cobaltGlow}, inset 0 0 ${30 + level * 40}px ${color.cobaltSoft}`,
          opacity: ringIn * (1 - collapse),
          transform: `scale(${lerp(0.6, 1, ringIn)})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: layout.x,
          top: 900 - 95,
          transform: `scaleX(${1 - collapse})`,
          opacity: prog(t, 0, 0.8),
        }}
      >
        <Waveform width={layout.width} height={190} bars={61} step={1.3} />
      </div>
      {/* The waveform folds into a single line of light that opens onto the portrait. */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 899,
          height: 2,
          backgroundColor: color.fg,
          boxShadow: `0 0 24px ${color.electricGlow}`,
          opacity: collapse,
        }}
      />

      <div style={{ position: "absolute", top: 1110, width: "100%", textAlign: "center" }}>
        <Rise at={3.95}>
          <div style={{ ...monoLabel }}>Introducing my creator</div>
        </Rise>
        <Rise at={6.25} duration={0.5} style={{ marginTop: 20 }}>
          <div style={serif(112, true)}>Ankit.</div>
        </Rise>
      </div>
    </AbsoluteFill>
  );
}

/* 2 · Portrait and credentials (7.05–16.24 s) */
export function IdentityScene() {
  const { t } = useNow();
  const open = prog(t, 7.0, 0.9, EASE_IN_OUT);
  const push = interpolate(t, [7.0, 16.5], [1.0, 1.08]);
  const rows = [
    { at: 7.45, text: "Second year · B.E. Computer Science & Engineering" },
    { at: 10.42, text: "Specialisation · AI & ML" },
    { at: 13.79, text: "EPCET · Bengaluru" },
  ];

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ clipPath: `inset(${(1 - open) * 47}% 0 ${(1 - open) * 53}% 0)` }}>
        <Img
          src={portrait}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${push})`,
            filter: "saturate(0.78) contrast(1.06) brightness(0.9)",
          }}
        />
        <AbsoluteFill style={{ backgroundColor: color.cobaltDeep, mixBlendMode: "soft-light", opacity: 0.6 }} />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,12,15,0.55) 0%, rgba(10,12,15,0) 24%, rgba(10,12,15,0) 44%, rgba(10,12,15,0.82) 62%, #0a0c0f 86%)",
          }}
        />
      </AbsoluteFill>

      <Kicker at={7.6} label="The creator" top={935} />
      <div style={{ position: "absolute", left: layout.x, top: 990, width: layout.width }}>
        <Rise at={7.4}>
          <div style={serif(128)}>
            Ankit <span style={{ fontStyle: "italic" }}>Majumder</span>
          </div>
        </Rise>
        <div style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 14 }}>
          {rows.map((row) => (
            <Rise key={row.text} at={row.at} distance={14}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, ...monoLabel, fontSize: 21, color: color.fg }}>
                <span style={{ width: 8, height: 8, backgroundColor: color.cobalt, borderRadius: 2 }} />
                {row.text}
              </div>
            </Rise>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* 3 · Not limited to one domain (16.24–28.45 s) */
export function CuriosityScene() {
  const { t } = useNow();
  const grid = prog(t, 16.2, 2.0);
  const drift = (t - 16.24) * 6;
  const verbs = [
    { at: 19.81, word: "Exploring", note: "Emerging technologies" },
    { at: 22.63, word: "Experimenting", note: "New ideas" },
    { at: 24.19, word: "Understanding", note: "Intelligent systems → real-world challenges" },
  ];
  const active = verbs.filter((v) => t >= v.at).length - 1;

  return (
    <AbsoluteFill>
      {/* Blueprint grid drawing in from the centre. */}
      <svg width={1080} height={1920} style={{ position: "absolute", opacity: 0.07 * grid }}>
        {Array.from({ length: 13 }, (_, i) => (
          <line key={`v${i}`} x1={i * 90 + (drift % 90)} x2={i * 90 + (drift % 90)} y1={960 - 960 * grid} y2={960 + 960 * grid} stroke={color.fg} />
        ))}
        {Array.from({ length: 22 }, (_, i) => (
          <line key={`h${i}`} y1={i * 90} y2={i * 90} x1={540 - 540 * grid} x2={540 + 540 * grid} stroke={color.fg} />
        ))}
      </svg>

      <Kicker at={16.4} label="Curiosity" top={330} />
      <div style={{ position: "absolute", left: layout.x, top: 410 }}>
        <Rise at={16.6}>
          <div style={serif(124)}>Not limited</div>
        </Rise>
        <Rise at={17.5}>
          <div style={{ ...serif(124, true), color: color.electric }}>to one domain.</div>
        </Rise>
      </div>

      <div style={{ position: "absolute", left: layout.x, top: 780, display: "flex", flexDirection: "column", gap: 34 }}>
        {verbs.map((v, i) => {
          const line = prog(t, v.at + 0.2, 0.9);
          return (
            <Rise key={v.word} at={v.at}>
              <div style={{ opacity: i === active ? 1 : 0.42 }}>
                <div style={{ ...monoLabel, fontSize: 19 }}>
                  <span style={{ color: color.cobalt }}>{String(i + 1).padStart(2, "0")}</span>
                  {"  "}
                  {v.note}
                </div>
                <div style={{ ...serif(92), marginTop: 6 }}>{v.word}</div>
                <div style={{ marginTop: 10, width: 260 * line, height: 2, backgroundColor: color.cobalt }} />
              </div>
            </Rise>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

/* 4 · Fields of interest as a growing network (28.45–41.33 s) */
const interestNodes = [
  { at: 28.9, x: 120, y: 470, label: "Artificial Intelligence" },
  { at: 31.32, x: 560, y: 590, label: "Machine Learning" },
  { at: 32.6, x: 300, y: 730, label: "RAG", note: "Retrieval-Augmented Generation" },
  { at: 35.43, x: 620, y: 880, label: "Agentic AI" },
  { at: 36.68, x: 130, y: 1000, label: "Multimodal", note: "Intelligence" },
  { at: 38.56, x: 540, y: 1110, label: "Computer Vision" },
  { at: 39.7, x: 170, y: 1230, label: "Intelligent Automation" },
] as const;

const interestLinks: readonly [number, number, number][] = [
  [0, 1, 31.5],
  [1, 2, 32.8],
  [0, 2, 33.3],
  [2, 3, 35.6],
  [2, 4, 36.9],
  [3, 5, 38.7],
  [4, 6, 39.9],
  [5, 6, 40.2],
];

export function InterestsScene() {
  const { t, frame } = useNow();
  return (
    <AbsoluteFill>
      <Kicker at={28.6} label="Fields of interest" top={330} />
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {interestLinks.map(([a, b, at]) => {
          const p = prog(t, at, 0.9);
          const A = interestNodes[a];
          const B = interestNodes[b];
          return (
            <line
              key={`${a}-${b}`}
              x1={A.x}
              y1={A.y}
              x2={lerp(A.x, B.x, p)}
              y2={lerp(A.y, B.y, p)}
              stroke={color.cobalt}
              strokeOpacity={0.55}
              strokeWidth={1.5}
            />
          );
        })}
        {interestNodes.map((n, i) => {
          const p = prog(t, n.at, 0.6);
          const halo = 18 + 8 * Math.sin(frame / 9 + i);
          return (
            <g key={n.label} opacity={p}>
              <circle cx={n.x} cy={n.y} r={halo * p} fill={color.cobaltSoft} />
              <circle cx={n.x} cy={n.y} r={8} fill={color.electric} />
            </g>
          );
        })}
      </svg>
      {interestNodes.map((n) => (
        <div key={n.label} style={{ position: "absolute", left: n.x + 30, top: n.y - 30 }}>
          <Rise at={n.at} distance={12}>
            <div style={serif(50)}>{n.label}</div>
            {"note" in n && <div style={{ ...monoLabel, fontSize: 18, marginTop: 8 }}>{n.note}</div>}
          </Rise>
        </div>
      ))}
    </AbsoluteFill>
  );
}

/* 5 · How the pieces work together, shown as a concept diagram (41.33–53.48 s) */
const systemNodes = [
  { at: 41.8, x: 540, y: 500, label: "Large language models" },
  { at: 44.99, x: 810, y: 770, label: "Vector databases" },
  { at: 46.22, x: 540, y: 1040, label: "Semantic search" },
  { at: 47.63, x: 270, y: 770, label: "AI agents" },
] as const;

export function SystemsScene() {
  const { t } = useNow();
  const centre = { x: 540, y: 770 };
  const core = prog(t, 50.05, 0.9);
  const flowing = t >= 48.2;

  return (
    <AbsoluteFill>
      <Kicker at={41.5} label="How systems connect" top={330} />
      <div style={{ position: "absolute", right: layout.x, top: 322 }}>
        <Rise at={42.2} distance={10}>
          <div style={{ ...monoLabel, fontSize: 17, padding: "6px 14px", border: `1px solid ${color.hairline}`, borderRadius: 999 }}>
            Concept
          </div>
        </Rise>
      </div>

      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {systemNodes.map((n, i) => {
          const next = systemNodes[(i + 1) % systemNodes.length];
          const ringP = prog(t, Math.max(n.at, next.at) + 0.3, 1.0);
          const spokeP = prog(t, 48.0 + i * 0.25, 0.9);
          return (
            <g key={n.label}>
              <line x1={n.x} y1={n.y} x2={lerp(n.x, next.x, ringP)} y2={lerp(n.y, next.y, ringP)} stroke={color.hairline} strokeWidth={1.5} />
              <line x1={n.x} y1={n.y} x2={lerp(n.x, centre.x, spokeP)} y2={lerp(n.y, centre.y, spokeP)} stroke={color.cobalt} strokeOpacity={0.6} strokeWidth={1.5} />
              {flowing &&
                [0, 0.5].map((offset) => {
                  const p = ((t - 48.2) * 0.45 + offset + i * 0.13) % 1;
                  return (
                    <circle
                      key={offset}
                      cx={lerp(n.x, centre.x, p)}
                      cy={lerp(n.y, centre.y, p)}
                      r={5}
                      fill={color.electric}
                      opacity={Math.sin(p * Math.PI) * prog(t, 48.2, 0.6)}
                    />
                  );
                })}
            </g>
          );
        })}
        <circle cx={centre.x} cy={centre.y} r={86 * core} fill="rgba(61,107,255,0.14)" stroke={color.cobalt} strokeWidth={1.5} />
      </svg>

      {systemNodes.map((n) => (
        <div key={n.label} style={{ position: "absolute", left: n.x - 140, top: n.y - 52, width: 280 }}>
          <Rise at={n.at} distance={12}>
            <div
              style={{
                padding: "18px 20px",
                borderRadius: 18,
                border: `1px solid ${color.hairline}`,
                backgroundColor: "rgba(16,20,26,0.92)",
                textAlign: "center",
                ...serif(40),
                lineHeight: 1.08,
              }}
            >
              {n.label}
            </div>
          </Rise>
        </div>
      ))}
      <div style={{ position: "absolute", left: centre.x - 150, top: centre.y - 24, width: 300, textAlign: "center", opacity: core }}>
        <div style={{ ...monoLabel, fontSize: 16, color: color.electric, lineHeight: 1.5 }}>Context-aware applications</div>
      </div>
    </AbsoluteFill>
  );
}
