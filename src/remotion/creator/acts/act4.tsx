import type { CSSProperties, ReactNode } from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";
import { act4Beats as b } from "../beats";
import { slam } from "../kit";
import { boxed, clamp, heavy, label, photos, rampEase, useT } from "../style";
import { ink, lime, paper, sans } from "../theme";
import { Crop, Pop, Shot, Slam, Stamp } from "../ui";

// Act 4 · Community and the five roles (84.54–104.68 s).
// Role titles match the site's Journey section exactly.

const at = (x: number, y: number, children: ReactNode, style?: CSSProperties) => (
  <div style={{ position: "absolute", left: x, top: y, ...style }}>{children}</div>
);

const roles = [
  { at: b.chief, role: "Chief Technical Leader", org: "AWS Student Builder Group – EPCET", bg: ink, fg: paper, accent: lime, border: false },
  { at: b.vice, role: "Vice President", org: "Student Community – EPCET", bg: lime, fg: ink, accent: ink, border: false },
  { at: b.hackerrank, role: "Campus Crew member", org: "HackerRank Campus Crew – EPCET", bg: paper, fg: ink, accent: ink, border: true },
  { at: b.google, role: "Google Student Ambassador", org: "Google Student Ambassador Program 2026", bg: ink, fg: paper, accent: lime, border: false },
  { at: b.unstop, role: "Campus Champion 2026", org: "Unstop Campus", bg: lime, fg: ink, accent: ink, border: false },
];

export function Act4() {
  const { frame, t } = useT();
  // Punch-in towards his smile at the AWS event.
  const eventPush = interpolate(t, [86.0, 89.2], [1.0, 1.3], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const awsPush = interpolate(t, [b.aws - 0.1, b.vice - 0.15], [1.08, 1.0], { ...clamp, easing: rampEase });
  const settle = interpolate(t, [104.0, 104.68], [1, 0.94], { ...clamp, easing: Easing.inOut(Easing.cubic) });

  return (
    <AbsoluteFill>
      {/* "Beyond technology," */}
      <Shot from={84.54} to={86.0} bg={paper}>
        {at(70, 620, <Slam at={b.beyond} from={1.9}><div style={heavy(220)}>Beyond</div></Slam>)}
        {at(
          70,
          820,
          <Pop at={b.technology}>
            <div style={{ ...heavy(150), color: "transparent", WebkitTextStroke: `4px ${ink}` }}>technology</div>
          </Pop>,
        )}
      </Shot>

      {/* "Ankit actively contributes to student communities." */}
      <Shot from={86.0} to={89.2} bg={ink}>
        <Crop photo={photos.awsEvent} fx={0.44} fy={0.36} zoom={eventPush} />
        <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(19,18,16,0) 45%, rgba(19,18,16,0.8) 72%)" }} />
        {at(70, 960, <Slam at={b.contributes}><div style={boxed(130, lime, ink)}>Contributes</div></Slam>)}
        {at(70, 1140, <Pop at={b.communities}><div style={boxed(64, paper, ink)}>to student communities</div></Pop>)}
      </Shot>

      {/* The five roles stack up like badges, each as it is spoken */}
      <Shot from={89.2} to={104.68} bg={paper}>
        <AbsoluteFill style={{ transform: `scale(${settle})` }}>
          {at(76, 330, <div style={label(28)}>Leadership & community</div>)}
          {roles.map((r, i) => {
            if (t < r.at) return null;
            const p = slam(frame, r.at, 300);
            const rot = [-2, 1.5, -1, 2, -1.5][i];
            return (
              <div
                key={r.role}
                style={{
                  position: "absolute",
                  left: 70,
                  top: 400 + i * 180,
                  width: 940,
                  height: 168,
                  boxSizing: "border-box",
                  padding: "22px 34px",
                  backgroundColor: r.bg,
                  border: r.border ? `6px solid ${ink}` : undefined,
                  boxShadow: "0 18px 40px rgba(0,0,0,0.22)",
                  transform: `translateY(${(1 - p) * 500}px) rotate(${rot * p}deg)`,
                  zIndex: i,
                }}
              >
                <span style={label(24, r.accent)}>{String(i + 1).padStart(2, "0")} / 05</span>
                <div style={{ ...heavy(48, r.fg), marginTop: 12 }}>{r.role}</div>
                <div style={{ ...label(22, r.fg), marginTop: 12, fontFamily: sans, fontWeight: 800, letterSpacing: "0.02em" }}>{r.org}</div>
              </div>
            );
          })}
          {at(720, 286, <Stamp at={b.epcet} text="EPCET" rotate={8} size={40} />, { zIndex: 10 })}
        </AbsoluteFill>
      </Shot>

      {/* The AWS moment: his real photo from an AWS event, near full resolution. */}
      <Shot from={b.aws - 0.1} to={b.vice - 0.15} bg={ink}>
        <Crop photo={photos.awsEvent} fx={0.42} fy={0.5} zoom={awsPush} boxH={1000} />
        <div style={{ position: "absolute", left: 0, top: 1000, width: 1080, height: 8, backgroundColor: lime }} />
        {at(76, 1050, <div style={label(26, paper)}>Chief Technical Leader</div>)}
        {at(70, 1100, <Slam at={b.aws}><div style={boxed(84, lime, ink)}>AWS Student</div></Slam>)}
        {at(70, 1210, <Slam at={b.aws + 0.3}><div style={boxed(84, paper, ink)}>Builder Group</div></Slam>)}
      </Shot>

      {/* "…of the Student Community at EPCET." — a community beat in type, no face pop. */}
      <Shot from={95.5} to={b.epcet + 0.8} bg={lime}>
        <Crop photo={photos.deskCode} fx={0.35} fy={0.72} zoom={interpolate(t, [95.5, b.epcet + 0.8], [1.55, 1.4], { ...clamp, easing: rampEase })} boxH={760} />
        <div style={{ position: "absolute", left: 0, top: 760, width: 1080, height: 8, backgroundColor: ink }} />
        {at(70, 810, <Pop at={95.52}><div style={label(30)}>Student community</div></Pop>)}
        {at(60, 860, <Slam at={b.epcet} from={1.8}><div style={heavy(200)}>EPCET</div></Slam>)}
        {at(60, 1060, <Slam at={95.6} from={1.6}><div style={boxed(130, ink, lime)}>Community</div></Slam>)}
        {at(76, 1230, <Pop at={b.epcet + 0.3}><div style={label(26)}>Vice President</div></Pop>)}
      </Shot>
    </AbsoluteFill>
  );
}
