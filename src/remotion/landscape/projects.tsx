import type { CSSProperties } from "react";
import { Easing, interpolate } from "remotion";
import { act3Beats as b3 } from "../creator/beats";
import { clamp, useT } from "../creator/style";
import { ink, lime, paper } from "../creator/theme";
import { Crop } from "../creator/ui";
import { shots } from "./media";
import { Rise, Rule, Scene, Status } from "./parts";
import { body, coral, kicker, quote, title } from "./typography";

// The four projects (57.02–84.54 s). Each has its own concept visual and its
// own treatment; the visuals are mood images, never shown as product screens.

const EASE = Easing.bezier(0.22, 1, 0.36, 1);
const abs = (x: number, y: number): CSSProperties => ({ position: "absolute", left: x, top: y });
const TEXT_X = 880;

/** Right-hand text column shared by all four projects. */
function ProjectText({
  from,
  n,
  name,
  size,
  dark,
  sub,
  status,
  lines,
}: {
  from: number;
  n: string;
  name: string;
  size: number;
  dark: boolean;
  sub?: { at: number; text: string };
  status: { at: number; text: string };
  lines: { at: number; text: string }[];
}) {
  const fg = dark ? paper : ink;
  const top = 250;
  return (
    <>
      <Rise at={from + 0.1} style={abs(TEXT_X, 170)}>
        <div style={kicker(dark ? lime : ink)}>{`Project ${n} / 04`}</div>
      </Rise>
      <Rise at={from + 0.2} style={abs(TEXT_X - 6, top)}>
        <div style={{ ...title(size, fg), whiteSpace: "nowrap" }}>{name}</div>
      </Rise>
      {sub && (
        <Rise at={sub.at} style={abs(TEXT_X, top + size * 0.95 + 8)}>
          <div style={quote(56, fg)}>{sub.text}</div>
        </Rise>
      )}
      <Rule at={from + 0.4} x={TEXT_X} y={sub ? 520 : 460} w={180} />
      <Rise at={status.at} style={abs(TEXT_X, sub ? 550 : 490)}>
        <Status text={status.text} dark={dark} />
      </Rise>
      {lines.map((line, i) => (
        <Rise key={line.text} at={line.at} style={abs(TEXT_X, (sub ? 650 : 590) + i * 88)}>
          <div style={{ ...body(44, fg), maxWidth: 920 }}>{line.text}</div>
        </Rise>
      ))}
    </>
  );
}

/* 01 · Chõra — immersive: the jellyfish rises slowly through the deep */
function Chora() {
  const { t } = useT();
  const from = 57.02;
  const to = 62.14;
  const fy = interpolate(t, [from, to], [0.56, 0.44], clamp);
  const open = interpolate(t, [from, from + 0.8], [0, 1], { ...clamp, easing: EASE });
  return (
    <Scene from={from} to={to} bg={ink}>
      <div style={{ position: "absolute", left: 0, top: 0, opacity: open }}>
        <Crop photo={shots.projChora} fx={0.5} fy={fy} zoom={interpolate(t, [from, to], [1.35, 1.2], clamp)} boxW={820} boxH={1080} />
      </div>
      <div style={{ position: "absolute", left: 520, top: 0, width: 320, height: 1080, background: `linear-gradient(to right, rgba(19,18,16,0), ${ink})` }} />
      <ProjectText
        from={from}
        n="01"
        name="Chõra"
        size={180}
        dark
        status={{ at: b3.chora + 0.5, text: "Concept" }}
        lines={[
          { at: b3.predictive, text: "Predictive mission control" },
          { at: b3.deepSea, text: "Intelligent systems for deep-sea exploration" },
        ]}
      />
    </Scene>
  );
}

/* 02 · Astro Rescue AI — porthole: the view opens through a round window */
function Astro() {
  const { t } = useT();
  const from = 62.14;
  const to = 70.98;
  const r = interpolate(t, [from + 0.1, from + 0.9], [0, 340], { ...clamp, easing: EASE });
  const spin = (t - from) * 3;
  const cx = 420;
  const cy = 520;
  return (
    <Scene from={from} to={to} bg={paper}>
      <div style={{ position: "absolute", left: cx - r - 26, top: cy - r - 26, width: (r + 26) * 2, height: (r + 26) * 2, borderRadius: "50%", border: `6px solid ${lime}` }} />
      <div style={{ position: "absolute", left: cx - r - 12, top: cy - r - 12, width: (r + 12) * 2, height: (r + 12) * 2, borderRadius: "50%", border: `10px solid ${ink}` }} />
      <div style={{ position: "absolute", left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: "50%", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: r - 340, top: r - 340, transform: `rotate(${spin}deg) scale(1.15)` }}>
          <Crop photo={shots.projAstro} fx={0.3} fy={0.5} zoom={1.0} boxW={680} boxH={680} />
        </div>
      </div>
      <ProjectText
        from={from}
        n="02"
        name="Astro Rescue AI"
        size={92}
        dark={false}
        status={{ at: b3.development, text: "In development" }}
        lines={[
          { at: b3.computer, text: "Computer vision techniques" },
          { at: b3.satellite, text: "Satellite-rescue scenarios" },
          { at: b3.safer, text: "Safer space operations" },
        ]}
      />
    </Scene>
  );
}

/* 03 · Miro Fish — roots: the illustration grows in from top to bottom */
function Miro() {
  const { t } = useT();
  const from = 70.98;
  const to = 77.8;
  const grow = interpolate(t, [from + 0.15, from + 1.6], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const block = interpolate(t, [from, from + 0.5], [0, 1], { ...clamp, easing: EASE });
  return (
    <Scene from={from} to={to} bg={paper}>
      <div style={{ position: "absolute", left: 196, top: 126, width: 520, height: 860, backgroundColor: lime, clipPath: `inset(0 0 ${(1 - block) * 100}% 0)` }} />
      <div style={{ position: "absolute", left: 160, top: 90, border: "14px solid #fff", boxShadow: "0 30px 70px rgba(0,0,0,0.25)", clipPath: `inset(0 0 ${(1 - grow) * 100}% 0)` }}>
        <Crop photo={shots.projMiro} fx={0.5} fy={0.55} zoom={interpolate(t, [from, to], [1.12, 1.0], clamp)} boxW={492} boxH={832} />
      </div>
      <ProjectText
        from={from}
        n="03"
        name="Miro Fish"
        size={150}
        dark={false}
        status={{ at: b3.research, text: "Research & prototype" }}
        lines={[
          { at: b3.digital, text: "Digital information systems" },
          { at: b3.students, text: "Connecting students and farmers" },
        ]}
      />
    </Scene>
  );
}

/* 04 · Fidus — lens: a slow zoom into the sample, viewfinder corners tighten */
function Fidus() {
  const { t } = useT();
  const from = 77.8;
  const to = 84.54;
  const zoom = interpolate(t, [from, to], [1.0, 1.8], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const land = interpolate(t, [from + 0.1, from + 0.8], [0, 1], { ...clamp, easing: EASE });
  const tighten = interpolate(t, [b3.healthcare, b3.healthcare + 0.6], [40, 0], { ...clamp, easing: EASE });
  const x = 140;
  const y = 120;
  const w = 640;
  const h = 800;
  const c = 60;
  const corner: CSSProperties = { position: "absolute", width: c, height: c, borderColor: lime, borderStyle: "solid", borderWidth: 0 };
  return (
    <Scene from={from} to={to} bg={ink}>
      <div style={{ position: "absolute", left: x + 36, top: y + 36, width: w, height: h, backgroundColor: coral, opacity: land }} />
      <div style={{ position: "absolute", left: x, top: y + (1 - land) * 60, opacity: land, border: "14px solid #fff" }}>
        <Crop photo={shots.projFidus} fx={0.45} fy={0.58} zoom={zoom} boxW={w - 28} boxH={h - 28} />
      </div>
      {t >= b3.healthcare && (
        <>
          <div style={{ ...corner, left: x - 30 - tighten, top: y - 30 - tighten, borderTopWidth: 8, borderLeftWidth: 8 }} />
          <div style={{ ...corner, left: x + w - c + 30 + tighten, top: y - 30 - tighten, borderTopWidth: 8, borderRightWidth: 8 }} />
          <div style={{ ...corner, left: x - 30 - tighten, top: y + h - c + 30 + tighten, borderBottomWidth: 8, borderLeftWidth: 8 }} />
          <div style={{ ...corner, left: x + w - c + 30 + tighten, top: y + h - c + 30 + tighten, borderBottomWidth: 8, borderRightWidth: 8 }} />
        </>
      )}
      <ProjectText
        from={from}
        n="04"
        name="Fidus"
        size={180}
        dark
        sub={{ at: b3.fidus + 0.45, text: "Health & Trust" }}
        status={{ at: b3.healthcare, text: "In development" }}
        lines={[
          { at: b3.healthcare + 0.5, text: "Healthcare platform" },
          { at: b3.patients, text: "Connecting patients with verified doctors" },
        ]}
      />
    </Scene>
  );
}

export function Projects() {
  return (
    <>
      <Chora />
      <Astro />
      <Miro />
      <Fidus />
    </>
  );
}
