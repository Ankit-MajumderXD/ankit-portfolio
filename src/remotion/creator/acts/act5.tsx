import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, Img, interpolate } from "remotion";
import { act5Beats as b } from "../beats";
import { slam } from "../kit";
import { boxed, clamp, heavy, label, media, photos, rampEase, useT } from "../style";
import { ink, lime, paper, serif } from "../theme";
import { Crop, MaskRise, Pic, Pop, Shot, Slam } from "../ui";

// Act 5 · Ambition, connect, thanks and the end card (104.68–131.35 s).

const at = (x: number, y: number, children: ReactNode, style?: CSSProperties) => (
  <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>
);

function LogoCard({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: size,
        height: size * 1.12,
        backgroundColor: "#000",
        borderRadius: 28,
        overflow: "hidden",
        boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
      }}
    >
      <Img src={media.logo} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
}

export function Act5() {
  const { frame, t } = useT();
  const push = interpolate(t, [b.boundaries, b.boundaries + 1.6], [1, 1.45], { ...clamp, easing: Easing.in(Easing.quad) });
  const statuePush = interpolate(t, [104.68, b.become - 0.25], [1.75, 1.5], { ...clamp, easing: rampEase });
  const buildPush = interpolate(t, [b.build - 0.3, 112.17], [1.12, 1.0], clamp);
  const eventDrift = interpolate(t, [112.17, 118.7], [1.0, 1.1], clamp);
  const irisStart = b.ankit - 0.33;
  const iris = interpolate(t, [irisStart, b.ankit], [0, 1250], { ...clamp, easing: Easing.in(Easing.cubic) });
  const ramp = interpolate(t, [irisStart, b.ankit + 0.6], [1.75, 1.06], { ...clamp, easing: rampEase });
  const freeze = interpolate(t, [b.see - 0.05, b.see + 0.15], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const logoIn = slam(frame, b.lets - 0.2, 220);

  return (
    <AbsoluteFill>
      {/* "His bigger ambition?" */}
      <Shot from={104.68} to={b.become - 0.25} bg={ink}>
        <Crop photo={photos.statue} fx={0.5} fy={0.68} zoom={statuePush} />
        <AbsoluteFill style={{ backgroundColor: "rgba(19,18,16,0.5)" }} />
        {at(70, 640, <Pop at={104.95}><div style={heavy(150, paper)}>His bigger</div></Pop>)}
        {at(70, 800, <Slam at={b.ambition} from={1.8}><div style={boxed(170, lime, ink)}>ambition?</div></Slam>)}
      </Shot>

      {/* "To become an AI engineer," */}
      <Shot from={b.become - 0.25} to={b.explore - 0.04} bg={paper}>
        {at(70, 440, <Pop at={b.become - 0.2}><div style={heavy(110)}>To become an</div></Pop>)}
        {at(60, 600, <Slam at={b.aiWord} from={2}><div style={heavy(300)}>AI</div></Slam>)}
        {at(60, 860, <Slam at={b.engineer} from={1.6}><div style={boxed(150, lime, ink)}>engineer</div></Slam>)}
      </Shot>

      {/* "explore the boundaries of technology," — the word outgrows the frame */}
      <Shot from={b.explore - 0.04} to={b.build - 0.3} bg={ink}>
        {at(70, 600, <Pop at={b.explore}><div style={heavy(120, paper)}>Explore the</div></Pop>)}
        <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", transform: `scale(${push})` }}>
          <Slam at={b.boundaries} origin="center">
            <div style={heavy(170, lime)}>boundaries</div>
          </Slam>
        </div>
        {at(70, 1020, <Pop at={b.boundaries + 0.55}><div style={label(34, paper)}>of technology</div></Pop>)}
      </Shot>

      {/* "and eventually build something of his own." — Ankit at work, then his logo */}
      <Shot from={b.build - 0.3} to={112.17} bg={paper}>
        <Crop photo={photos.laptopLounge} fx={0.78} fy={0.5} zoom={1.7 * buildPush} boxH={880} />
        {at(70, 910, <Slam at={b.build}><div style={heavy(130)}>Build</div></Slam>)}
        {at(70, 1030, <Pop at={b.build + 0.25}><div style={heavy(110)}>something</div></Pop>)}
        {at(70, 1150, <Slam at={b.own - 0.5}><div style={boxed(120, lime, ink)}>of his own.</div></Slam>)}
        {t >= b.own - 0.2 && (
          <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `translateY(${(1 - slam(frame, b.own - 0.2, 240)) * -900}px) rotate(-5deg)` }}>
            <LogoCard x={730} y={870} size={240} />
          </div>
        )}
      </Shot>

      {/* Connect — split screen: Ankit at the AWS event / his streaming desk */}
      <Shot from={112.17} to={118.7} bg={ink}>
        <Crop photo={photos.awsEvent} fx={0.44} fy={0.45} zoom={eventDrift} boxH={860} />
        <div style={{ position: "absolute", left: 0, top: 868 }}>
          <Crop photo={photos.streamDesk} fx={0.55} fy={0.45} zoom={1.1} boxH={1052} imgStyle={{ filter: "brightness(0.55) contrast(1.05)" }} />
        </div>
        {at(70, 770, <Slam at={b.connect - 0.2} from={1.8}><div style={boxed(170, lime, ink)}>Connect</div></Slam>)}
        {at(70, 990, <Pop at={b.connect + 0.4}><div style={{ ...boxed(36, paper, ink), textTransform: "none" }}>linkedin.com/in/ankit-majumder-a52818370</div></Pop>)}
        {at(70, 1065, <Pop at={b.connect + 0.8}><div style={{ ...boxed(36, paper, ink), textTransform: "none" }}>github.com/Ankit-MajumderXD</div></Pop>)}
        {/* One word at a time, swapping on the beat. */}
        {t >= b.collaborate && t < b.follow && at(70, 1170, <Pop at={b.collaborate}><div style={heavy(84, paper)}>Collaborate</div></Pop>)}
        {t >= b.follow && t < b.reach && at(70, 1170, <Pop at={b.follow}><div style={heavy(74, paper)}>Follow the journey</div></Pop>)}
        {t >= b.reach && at(70, 1170, <Slam at={b.reach}><div style={boxed(84, lime, ink)}>Reach out</div></Slam>)}
      </Shot>

      {/* "And if you're already part of his journey — thank you…" */}
      <Shot from={118.7} to={123.61} bg={lime}>
        <Crop photo={photos.deskGrading} fx={0.5} fy={0.4} zoom={1.1} style={{ opacity: 0.14 }} imgStyle={{ filter: "grayscale(1) blur(6px) contrast(1.1)", mixBlendMode: "multiply" }} />
        {at(
          70,
          560,
          <Pop at={b.already - 0.3}>
            <div style={{ fontFamily: serif, fontStyle: "italic", fontSize: 92, lineHeight: 1.05, color: ink }}>
              already part of
              <br />
              his journey —
            </div>
          </Pop>,
        )}
        {at(60, 820, <Slam at={b.thank} from={2.1}><div style={heavy(230)}>Thank</div></Slam>)}
        {at(60, 1020, <Slam at={b.thank + 0.2} from={2.1}><div style={boxed(230, ink, lime)}>you.</div></Slam>)}
      </Shot>

      {/* Callback ending: "I'm Mirna," */}
      <Shot from={123.61} to={b.mirna + 0.9} bg={ink}>
        <div style={{ position: "absolute", left: 80, top: 700 }}>
          <MaskRise at={b.mirna - 0.3} text="I'M" style={heavy(150, paper)} />
          <MaskRise at={b.mirna - 0.05} text="MIRNA," style={heavy(260, lime)} />
        </div>
      </Shot>

      {/* "and that's my creator," → iris → "Ankit." */}
      <Shot from={b.mirna + 0.9} to={b.ankit} bg={paper}>
        {at(80, 560, <Pop at={b.mirna + 1.0}><div style={heavy(120)}>And that’s my</div></Pop>)}
        {at(80, 1000, <Slam at={b.creator} from={1.9}><div style={boxed(196, lime, ink)}>creator,</div></Slam>)}
        <div style={{ position: "absolute", left: 860 - iris, top: 1110 - iris, width: iris * 2, height: iris * 2, borderRadius: "50%", overflow: "hidden", backgroundColor: ink }}>
          <div style={{ position: "absolute", left: iris - 860, top: iris - 1110, width: 1080, height: 1920 }}>
            <Pic src={media.portrait} position="50% 35%" scale={ramp} />
          </div>
        </div>
      </Shot>
      <Shot from={b.ankit} to={b.see - 0.05} bg={ink}>
        <Pic src={media.portrait} position="50% 35%" scale={ramp} />
        <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(19,18,16,0) 55%, rgba(19,18,16,0.7) 100%)" }} />
        {at(70, 1040, <Slam at={b.ankit} from={1.8}><div style={heavy(250, paper)}>Ankit.</div></Slam>)}
      </Shot>

      {/* "See you around." — freeze-frame print */}
      <Shot from={b.see - 0.05} to={b.lets - 0.2} bg={paper}>
        <div
          style={{
            position: "absolute",
            left: interpolate(freeze, [0, 1], [0, 150]),
            top: interpolate(freeze, [0, 1], [0, 330]),
            width: interpolate(freeze, [0, 1], [1080, 780]),
            height: interpolate(freeze, [0, 1], [1920, 1000]),
            border: `${18 * freeze}px solid #fff`,
            boxShadow: `0 ${30 * freeze}px ${70 * freeze}px rgba(0,0,0,0.28)`,
            transform: `rotate(${3 * freeze}deg)`,
            overflow: "hidden",
          }}
        >
          <Pic src={media.portrait} position="50% 35%" scale={1.06} />
        </div>
        <div style={{ position: "absolute", left: 250, top: 1250, transform: `rotate(-3deg) scale(${slam(frame, b.see + 0.1)})` }}>
          <div style={{ padding: "16px 30px", backgroundColor: lime, ...label(34) }}>See you around</div>
        </div>
      </Shot>

      {/* End card: logo + "Let's build something meaningful, together!" */}
      <Shot from={b.lets - 0.2} to={131.4} bg={ink}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${logoIn})`, transformOrigin: "540px 440px" }}>
          <LogoCard x={410} y={300} size={260} />
        </div>
        {at(70, 680, <Pop at={b.lets}><div style={heavy(130, paper)}>Let’s build</div></Pop>)}
        {at(70, 810, <Pop at={b.something}><div style={heavy(130, paper)}>something</div></Pop>)}
        {at(70, 940, <Slam at={b.meaningful}><div style={boxed(130, lime, ink)}>meaningful,</div></Slam>)}
        {at(70, 1100, <Slam at={b.together}><div style={heavy(130, paper)}>together!</div></Slam>)}
        {at(76, 1290, <Pop at={b.together + 0.4}><div style={{ ...label(20, paper), letterSpacing: "0.06em", textTransform: "none" }}>linkedin.com/in/ankit-majumder-a52818370 · github.com/Ankit-MajumderXD</div></Pop>)}
      </Shot>

      {/* Fade to black over the held tail. */}
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: interpolate(t, [130.55, 131.3], [0, 1], clamp), pointerEvents: "none" }} />
    </AbsoluteFill>
  );
}
