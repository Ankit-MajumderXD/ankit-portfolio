import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { act3Beats as b } from "../beats";
import { boxed, clamp, heavy, label, photos, useT, type Photo } from "../style";
import { ink, lime, paper, sans } from "../theme";
import { Crop, LetterDrop, Pop, Shot, Slam, Stamp } from "../ui";

// Act 3 · The four projects (53.48–84.54 s). No project screenshots exist, so
// each project is told with kinetic type and its real status from the site.
// Photos appear only as texture or cutaways, never presented as the product.

const at = (x: number, y: number, children: ReactNode, style?: CSSProperties) => (
  <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>
);

/** Huge outlined project number drifting behind the title. */
function BigIndex({ n, colour, from }: { n: string; colour: string; from: number }) {
  const { t } = useT();
  return (
    <div
      style={{
        position: "absolute",
        right: -40,
        top: 250 - (t - from) * 14,
        fontFamily: sans,
        fontWeight: 900,
        fontSize: 620,
        lineHeight: 1,
        letterSpacing: "-0.06em",
        color: "transparent",
        WebkitTextStroke: `4px ${colour}`,
        opacity: 0.35,
      }}
    >
      {n}
    </div>
  );
}

/** A tinted vertical strip of a real photo, used as texture on a title card. */
function Strip({ photo, fx, fy, blend }: { photo: Photo; fx: number; fy: number; blend: "screen" | "multiply" }) {
  return (
    <div style={{ position: "absolute", left: 800, top: 0, opacity: 0.4 }}>
      <Crop photo={photo} fx={fx} fy={fy} zoom={1.2} boxW={280} boxH={1920} imgStyle={{ filter: "grayscale(1) contrast(1.2)", mixBlendMode: blend }} />
    </div>
  );
}

export function Act3() {
  const { t } = useT();
  const astroSplit = interpolate(t, [b.astro - 0.04, b.astro + 0.3], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const bridge = interpolate(t, [b.farmers, b.farmers + 0.5], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const link = interpolate(t, [b.doctors, b.doctors + 0.6], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  return (
    <AbsoluteFill>
      {/* "And these interests translate into some exciting ideas." */}
      <Shot from={53.48} to={57.02} bg={paper}>
        <Crop photo={photos.colourPoster} fx={0.75} fy={0.92} zoom={interpolate(t, [53.48, 57.02], [2.4, 2.6], clamp)} />
        {at(70, 420, <Pop at={53.85}><div style={label(30)}>And these</div></Pop>)}
        {at(70, 490, <Slam at={b.interests}><div style={heavy(160)}>Interests</div></Slam>)}
        {at(80, 680, <Pop at={b.interests + 0.6}><div style={heavy(150, ink)}>↓</div></Pop>)}
        {at(70, 840, <Slam at={b.ideas - 0.3} from={2}><div style={boxed(230, lime, ink)}>Ideas.</div></Slam>)}
        {at(76, 1140, <Pop at={b.ideas + 0.2}><div style={label(30)}>4 projects</div></Pop>)}
      </Shot>

      {/* 01 · Chõra — Concept */}
      <Shot from={57.02} to={62.14} bg={ink}>
        <Strip photo={photos.deskGrading} fx={0.5} fy={0.3} blend="screen" />
        <BigIndex n="01" colour={paper} from={57.02} />
        {at(76, 400, <div style={label(28, paper)}>Project 01 / 04</div>)}
        {at(60, 470, <LetterDrop at={b.chora} step={0.07} text="CHÕRA" style={heavy(230, paper)} />)}
        {at(70, 720, <Stamp at={b.chora + 0.55} text="Concept" colour={lime} />)}
        {at(70, 870, <Pop at={b.predictive}><div style={boxed(76, lime, ink)}>Predictive</div></Pop>)}
        {at(70, 965, <Pop at={b.predictive + 0.35}><div style={boxed(76, paper, ink)}>mission control</div></Pop>)}
        {at(70, 1130, <Pop at={b.deepSea}><div style={boxed(60, ink, lime)}>for deep-sea exploration</div></Pop>)}
      </Shot>

      {/* 02 · Astro Rescue AI — In development; split screen, then computer vision */}
      <Shot from={62.14} to={b.computer - 0.04} bg={paper}>
        <div style={{ position: "absolute", left: 540, top: -1920 * astroSplit, width: 540, height: 1920, backgroundColor: lime }} />
        {at(76, 400, <div style={label(28)}>Project 02 / 04</div>)}
        {at(60, 470, <Slam at={b.astro}><div style={heavy(190)}>Astro</div></Slam>)}
        {at(60, 640, <Slam at={b.rescue}><div style={heavy(190)}>Rescue</div></Slam>)}
        {at(60, 810, <Slam at={b.aiWord}><div style={boxed(190, ink, lime)}>AI</div></Slam>)}
        {at(70, 1060, <Stamp at={b.development} text="In development" rotate={-4} size={34} />)}
      </Shot>
      <Shot from={b.computer - 0.04} to={70.98} bg={ink}>
        {at(76, 400, <div style={label(28, paper)}>Astro Rescue AI</div>)}
        {at(60, 520, <Slam at={b.computer}><div style={heavy(150, paper)}>Computer</div></Slam>)}
        {at(60, 660, <Slam at={b.computer + 0.3}><div style={boxed(150, lime, ink)}>vision</div></Slam>)}
        {at(70, 880, <Pop at={b.satellite}><div style={boxed(64, paper, ink)}>satellite-rescue</div></Pop>)}
        {at(70, 970, <Pop at={b.satellite + 0.4}><div style={boxed(64, paper, ink)}>scenarios</div></Pop>)}
        {at(70, 1100, <Pop at={b.safer}><div style={boxed(60, lime, ink)}>safer space operations</div></Pop>)}
      </Shot>

      {/* 03 · Miro Fish — Research & prototype */}
      <Shot from={70.98} to={77.8} bg={lime}>
        <Strip photo={photos.fieldLaptop} fx={0.6} fy={0.5} blend="multiply" />
        <BigIndex n="03" colour={ink} from={70.98} />
        {at(76, 400, <div style={label(28)}>Project 03 / 04</div>)}
        {at(60, 470, <Slam at={b.miro}><div style={heavy(210)}>Miro Fish</div></Slam>)}
        {at(70, 690, <Stamp at={b.research} text="Research & prototype" size={34} rotate={-4} />)}
        {at(70, 840, <Pop at={b.digital}><div style={boxed(60, ink, paper)}>digital information</div></Pop>)}
        {at(70, 925, <Pop at={b.digital + 0.3}><div style={boxed(60, ink, paper)}>systems</div></Pop>)}
        {at(70, 1050, <Slam at={b.students} from={1.4}><div style={boxed(64, paper, ink)}>Students</div></Slam>)}
        <div style={{ position: "absolute", left: 420, top: 1088, width: 240 * bridge, height: 10, backgroundColor: ink }} />
        {at(670, 1050, <Slam at={b.farmers} from={1.4}><div style={boxed(64, paper, ink)}>Farmers</div></Slam>)}
      </Shot>

      {/* 04 · Fidus — typography only (logo removed) */}
      <Shot from={77.8} to={84.54} bg={ink}>
        <BigIndex n="04" colour={paper} from={77.8} />
        {at(76, 400, <div style={label(28, paper)}>Project 04 / 04</div>)}
        {at(60, 470, <LetterDrop at={b.fidus} step={0.07} text="FIDUS" style={heavy(250, paper)} />)}
        {at(70, 720, <Pop at={b.fidus + 0.45}><div style={boxed(70, lime, ink)}>Health & Trust</div></Pop>)}
        {at(70, 850, <Stamp at={b.healthcare} text="In development" colour={lime} size={34} />)}
        {at(70, 990, <Pop at={b.healthcare + 0.5}><div style={label(30, paper)}>Healthcare platform</div></Pop>)}
        {at(70, 1070, <Pop at={b.patients}><div style={boxed(60, paper, ink)}>Patients</div></Pop>)}
        <div style={{ position: "absolute", left: 110, top: 1140, width: 8, height: 50 * link, backgroundColor: lime }} />
        {at(70, 1195, <Pop at={b.doctors}><div style={boxed(60, lime, ink)}>Verified doctors</div></Pop>)}
      </Shot>
    </AbsoluteFill>
  );
}
