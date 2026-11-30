import type { ReactNode } from "react";
import { AbsoluteFill, Img, random } from "remotion";
import fidusLogo from "../../../assets/case-studies/fidus-hero.png";
import { lerp, prog } from "../motion";
import { Kicker, Rise, StatusPill } from "../primitives";
import { monoLabel, useNow } from "../hooks";
import { color, font, layout } from "../theme";

// Project visuals are original motion graphics. The site's project cover
// images are not used because their source and licence are unconfirmed.

const serif = (size: number, italic = false) =>
  ({
    fontFamily: font.display,
    fontSize: size,
    fontStyle: italic ? "italic" : "normal",
    fontWeight: 400,
    lineHeight: 0.98,
    color: color.fg,
    letterSpacing: "-0.01em",
  }) as const;

const projects = [
  { index: "01", title: "Chõra" },
  { index: "02", title: "Astro Rescue AI" },
  { index: "03", title: "Miro Fish" },
  { index: "04", title: "Fidus" },
];

/* 6 · Section card (53.48–57.02 s) */
export function WorkIntroScene() {
  return (
    <AbsoluteFill>
      <Kicker at={53.6} label="Selected work" top={330} />
      <div style={{ position: "absolute", left: layout.x, top: 430 }}>
        <Rise at={53.8}>
          <div style={serif(136)}>From interests</div>
        </Rise>
        <Rise at={54.5}>
          <div style={{ ...serif(136, true), color: color.electric }}>to ideas.</div>
        </Rise>
      </div>
      <div style={{ position: "absolute", left: layout.x, top: 800, width: layout.width }}>
        {projects.map((p, i) => (
          <Rise key={p.index} at={54.9 + i * 0.28} distance={12}>
            <div
              style={{
                display: "flex",
                gap: 28,
                padding: "22px 0",
                borderTop: `1px solid ${color.hairline}`,
                alignItems: "baseline",
              }}
            >
              <span style={{ ...monoLabel, color: color.cobalt }}>{p.index}</span>
              <span style={serif(56)}>{p.title}</span>
            </div>
          </Rise>
        ))}
      </div>
    </AbsoluteFill>
  );
}

/** Shared layout for the four project scenes. */
function ProjectLayout({
  from,
  index,
  title,
  titleSize = 150,
  status,
  descriptor,
  descriptorAt,
  visual,
}: {
  from: number;
  index: string;
  title: string;
  titleSize?: number;
  status: string;
  descriptor: string;
  descriptorAt: number;
  visual: ReactNode;
}) {
  return (
    <AbsoluteFill>
      {visual}
      <Kicker at={from + 0.15} label={`Project ${index} / 04`} top={330} />
      <div style={{ position: "absolute", left: layout.x, top: 955, width: layout.width }}>
        <Rise at={from + 0.25}>
          <div style={serif(titleSize)}>{title}</div>
        </Rise>
        <Rise at={from + 0.6} distance={12} style={{ marginTop: 26 }}>
          <StatusPill label={status} />
        </Rise>
        <Rise at={descriptorAt} distance={12} style={{ marginTop: 24 }}>
          <div style={{ ...monoLabel, fontSize: 20, lineHeight: 1.6, maxWidth: 820 }}>{descriptor}</div>
        </Rise>
      </div>
    </AbsoluteFill>
  );
}

/* 7 · Chõra: sonar rings, telemetry dial and rising particles (57.02–62.14 s) */
export function ChoraScene() {
  const { t } = useNow();
  const cx = 540;
  const cy = 640;
  const appear = prog(t, 57.0, 1.2);
  return (
    <ProjectLayout
      from={57.02}
      index="01"
      title="Chõra"
      status="Concept"
      descriptor="Predictive mission control · intelligent systems for deep-sea exploration"
      descriptorAt={59.45}
      visual={
        <svg width={1080} height={1920} style={{ position: "absolute", opacity: appear }}>
          <defs>
            <radialGradient id="chora-depth" cx="50%" cy="33%" r="45%">
              <stop offset="0%" stopColor="rgba(61,107,255,0.30)" />
              <stop offset="100%" stopColor="rgba(61,107,255,0)" />
            </radialGradient>
          </defs>
          <rect width="1080" height="1920" fill="url(#chora-depth)" />
          {[0, 1, 2, 3].map((i) => {
            const p = (t * 0.32 + i / 4) % 1;
            return <circle key={i} cx={cx} cy={cy} r={40 + p * 380} fill="none" stroke={color.electric} strokeOpacity={(1 - p) * 0.45} strokeWidth={1.5} />;
          })}
          <g transform={`rotate(${t * 6} ${cx} ${cy})`}>
            {Array.from({ length: 72 }, (_, i) => {
              const a = (i / 72) * Math.PI * 2;
              const long = i % 6 === 0;
              const r1 = 250;
              const r2 = long ? 276 : 262;
              return (
                <line
                  key={i}
                  x1={cx + Math.cos(a) * r1}
                  y1={cy + Math.sin(a) * r1}
                  x2={cx + Math.cos(a) * r2}
                  y2={cy + Math.sin(a) * r2}
                  stroke={color.fg}
                  strokeOpacity={long ? 0.5 : 0.2}
                  strokeWidth={1.5}
                />
              );
            })}
          </g>
          <circle cx={cx} cy={cy} r={6} fill={color.electric} />
          {Array.from({ length: 70 }, (_, i) => {
            const x = random(`chora-x-${i}`) * 1080;
            const speed = 18 + random(`chora-s-${i}`) * 40;
            const y = (((random(`chora-y-${i}`) * 1920 - t * speed) % 1920) + 1920) % 1920;
            const r = 1 + random(`chora-r-${i}`) * 2.5;
            return <circle key={i} cx={x} cy={y} r={r} fill={color.electric} opacity={0.15 + random(`chora-o-${i}`) * 0.45} />;
          })}
        </svg>
      }
    />
  );
}

/* 8 · Astro Rescue AI: orbit, satellite and vision tracking brackets (62.14–70.98 s) */
export function AstroScene() {
  const { t, frame } = useNow();
  const cx = 540;
  const cy = 640;
  const appear = prog(t, 62.1, 1.2);
  const tilt = (-18 * Math.PI) / 180;
  const orbit = (angle: number, rx: number, ry: number) => {
    const x = Math.cos(angle) * rx;
    const y = Math.sin(angle) * ry;
    return { x: cx + x * Math.cos(tilt) - y * Math.sin(tilt), y: cy + x * Math.sin(tilt) + y * Math.cos(tilt) };
  };
  const sat = orbit(t * 0.75, 360, 120);
  const lock = prog(t, 65.68, 0.8);
  const box = lerp(90, 52, lock);
  const corner = 16;

  return (
    <ProjectLayout
      from={62.14}
      index="02"
      title="Astro Rescue AI"
      titleSize={118}
      status="In development"
      descriptor="Computer vision for satellite-rescue scenarios and safer space operations"
      descriptorAt={65.68}
      visual={
        <svg width={1080} height={1920} style={{ position: "absolute", opacity: appear }}>
          <defs>
            <radialGradient id="astro-planet" cx="38%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#1b2a5e" />
              <stop offset="70%" stopColor="#0c1224" />
              <stop offset="100%" stopColor="#070a12" />
            </radialGradient>
          </defs>
          {Array.from({ length: 90 }, (_, i) => (
            <circle
              key={i}
              cx={random(`astro-x-${i}`) * 1080}
              cy={260 + random(`astro-y-${i}`) * 820}
              r={0.8 + random(`astro-r-${i}`) * 1.4}
              fill={color.fg}
              opacity={0.15 + 0.35 * Math.abs(Math.sin(frame / 25 + i))}
            />
          ))}
          <ellipse cx={cx} cy={cy} rx={470} ry={170} fill="none" stroke={color.fg} strokeOpacity={0.08} transform={`rotate(12 ${cx} ${cy})`} />
          <ellipse cx={cx} cy={cy} rx={360} ry={120} fill="none" stroke={color.cobalt} strokeOpacity={0.5} strokeDasharray="4 10" transform={`rotate(-18 ${cx} ${cy})`} />
          <circle cx={cx} cy={cy} r={170} fill="url(#astro-planet)" stroke={color.cobalt} strokeOpacity={0.7} strokeWidth={2} />
          <circle cx={cx} cy={cy} r={182} fill="none" stroke={color.cobaltGlow} strokeWidth={10} strokeOpacity={0.25} />
          <circle cx={sat.x} cy={sat.y} r={7} fill={color.electric} />
          <g stroke={color.electric} strokeWidth={2} fill="none" opacity={0.4 + 0.6 * lock}>
            <path d={`M${sat.x - box / 2} ${sat.y - box / 2 + corner} v${-corner} h${corner}`} />
            <path d={`M${sat.x + box / 2 - corner} ${sat.y - box / 2} h${corner} v${corner}`} />
            <path d={`M${sat.x + box / 2} ${sat.y + box / 2 - corner} v${corner} h${-corner}`} />
            <path d={`M${sat.x - box / 2 + corner} ${sat.y + box / 2} h${-corner} v${-corner}`} />
          </g>
        </svg>
      }
    />
  );
}

/* 9 · Miro Fish: information flowing between students and farmers (70.98–77.8 s) */
const clusterNode = (side: "s" | "f", i: number) => {
  const baseX = side === "s" ? 230 : 850;
  const a = random(`miro-a-${side}-${i}`) * Math.PI * 2;
  const r = 30 + random(`miro-r-${side}-${i}`) * 95;
  return { x: baseX + Math.cos(a) * r * 0.8, y: 640 + Math.sin(a) * r };
};

export function MiroScene() {
  const { t } = useNow();
  const hub = { x: 540, y: 640 };
  const appear = prog(t, 70.95, 1.2);
  const nodes = [
    ...Array.from({ length: 8 }, (_, i) => clusterNode("s", i)),
    ...Array.from({ length: 8 }, (_, i) => clusterNode("f", i)),
  ];

  return (
    <ProjectLayout
      from={70.98}
      index="03"
      title="Miro Fish"
      status="Research & prototype"
      descriptor="Exploring digital information systems that connect students and farmers"
      descriptorAt={73.23}
      visual={
        <AbsoluteFill style={{ opacity: appear }}>
          <svg width={1080} height={1920} style={{ position: "absolute" }}>
            {nodes.map((n, i) => {
              const draw = prog(t, 71.3 + i * 0.06, 0.8);
              const p = ((t - 71.5) * 0.4 + random(`miro-p-${i}`)) % 1;
              const towardsHub = i < 8;
              const q = towardsHub ? p : 1 - p;
              return (
                <g key={i}>
                  <line x1={n.x} y1={n.y} x2={lerp(n.x, hub.x, draw)} y2={lerp(n.y, hub.y, draw)} stroke={color.cobalt} strokeOpacity={0.35} strokeWidth={1.2} />
                  <circle cx={n.x} cy={n.y} r={6} fill={color.fg} opacity={0.85} />
                  {t > 72.2 && <circle cx={lerp(n.x, hub.x, q)} cy={lerp(n.y, hub.y, q)} r={4} fill={color.electric} opacity={Math.sin(q * Math.PI)} />}
                </g>
              );
            })}
            <circle cx={hub.x} cy={hub.y} r={58} fill="rgba(61,107,255,0.14)" stroke={color.cobalt} strokeWidth={1.5} />
            <circle cx={hub.x} cy={hub.y} r={8} fill={color.electric} />
          </svg>
          <div style={{ position: "absolute", left: 230 - 150, top: 800, width: 300, textAlign: "center", ...monoLabel, fontSize: 20, color: color.fg }}>
            Students
          </div>
          <div style={{ position: "absolute", left: 850 - 150, top: 800, width: 300, textAlign: "center", ...monoLabel, fontSize: 20, color: color.fg }}>
            Farmers
          </div>
          <div style={{ position: "absolute", left: hub.x - 150, top: hub.y + 76, width: 300, textAlign: "center", ...monoLabel, fontSize: 16 }}>
            Information
          </div>
        </AbsoluteFill>
      }
    />
  );
}

/* 10 · Fidus: the real Fidus logo (77.8–84.54 s) */
export function FidusScene() {
  const { t } = useNow();
  const reveal = prog(t, 78.0, 1.4);
  return (
    <ProjectLayout
      from={77.8}
      index="04"
      title="Fidus"
      status="In development"
      descriptor="Healthcare platform · connecting patients with verified doctors"
      descriptorAt={80.97}
      visual={
        <AbsoluteFill>
          <AbsoluteFill
            style={{
              background: "radial-gradient(50% 22% at 50% 33%, rgba(222,176,92,0.10), rgba(222,176,92,0) 70%)",
              opacity: reveal,
            }}
          />
          <Img
            src={fidusLogo}
            style={{
              position: "absolute",
              left: 90,
              top: 420,
              width: 900,
              height: 450,
              mixBlendMode: "screen",
              opacity: reveal,
              transform: `scale(${lerp(1.06, 1, reveal)})`,
              filter: `blur(${(1 - reveal) * 10}px)`,
            }}
          />
        </AbsoluteFill>
      }
    />
  );
}
