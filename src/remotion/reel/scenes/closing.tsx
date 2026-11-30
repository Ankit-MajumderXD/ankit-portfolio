import { AbsoluteFill, Img, random } from "remotion";
import portrait from "../../../assets/profile.png";
import { EASE_IN_OUT, lerp, prog } from "../motion";
import { Kicker, Rise } from "../primitives";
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

/* 11 · Beyond technology (84.54–89.2 s) */
export function CommunityScene() {
  const { t } = useNow();
  const line = prog(t, 85.2, 1.6, EASE_IN_OUT);
  return (
    <AbsoluteFill>
      <Kicker at={84.7} label="Community" top={330} />
      <div style={{ position: "absolute", left: layout.x, top: 560 }}>
        <Rise at={84.85}>
          <div style={serif(150)}>Beyond</div>
        </Rise>
        <Rise at={85.4}>
          <div style={{ ...serif(150, true), color: color.electric }}>technology.</div>
        </Rise>
        <div style={{ marginTop: 56, width: layout.width * line, height: 2, backgroundColor: color.cobalt }} />
        <Rise at={86.1} distance={12} style={{ marginTop: 30 }}>
          <div style={monoLabel}>Contributing to student communities</div>
        </Rise>
      </div>
    </AbsoluteFill>
  );
}

/* 12 · The five roles, each landing as it is spoken (89.2–104.68 s) */
// Titles match the site's Journey section exactly.
const roles = [
  { at: 89.55, role: "Chief Technical Leader", org: "AWS Student Builder Group – EPCET" },
  { at: 93.1, role: "Vice President", org: "Student Community – EPCET" },
  { at: 97.45, role: "Campus Crew member", org: "HackerRank Campus Crew – EPCET" },
  { at: 99.94, role: "Google Student Ambassador", org: "Google Student Ambassador Program 2026" },
  { at: 102.72, role: "Campus Champion 2026", org: "Unstop Campus" },
];

export function RolesScene() {
  const { t } = useNow();
  const active = roles.filter((r) => t >= r.at).length - 1;
  return (
    <AbsoluteFill>
      <Kicker at={89.3} label="Leadership & community" top={330} />
      <div style={{ position: "absolute", left: layout.x, top: 410, width: layout.width }}>
        {roles.map((r, i) => {
          const rule = prog(t, r.at - 0.1, 0.8);
          return (
            <div key={r.role} style={{ position: "relative", padding: "26px 0 28px" }}>
              <div style={{ position: "absolute", top: 0, left: 0, width: `${rule * 100}%`, height: 1, backgroundColor: color.hairline }} />
              <Rise at={r.at} distance={14}>
                <div style={{ display: "flex", gap: 26, opacity: i === active ? 1 : 0.5 }}>
                  <span style={{ ...monoLabel, fontSize: 19, color: color.cobalt, paddingTop: 12 }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div style={serif(58)}>{r.role}</div>
                    <div style={{ ...monoLabel, fontSize: 18, marginTop: 12 }}>{r.org}</div>
                  </div>
                </div>
              </Rise>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

/* 13 · Ambition, as three steps on a line of light (104.68–112.17 s) */
const steps = [
  { at: 106.27, text: "Become an AI engineer" },
  { at: 108.02, text: "Explore the boundaries of technology" },
  { at: 110.09, text: "Build something of his own" },
];

export function AmbitionScene() {
  const { t } = useNow();
  const top = 640;
  const gap = 205;
  const lineDraw = prog(t, 105.2, 1.2, EASE_IN_OUT);
  const dotY = top + gap * (steps.length - 1) * stepProgress(t);

  return (
    <AbsoluteFill>
      <Kicker at={104.8} label="Ambition" top={330} />
      <div style={{ position: "absolute", left: layout.x, top: 420 }}>
        <Rise at={104.95}>
          <div style={serif(104, true)}>His bigger ambition?</div>
        </Rise>
      </div>
      <div
        style={{
          position: "absolute",
          left: layout.x + 10,
          top,
          width: 2,
          height: gap * (steps.length - 1) * lineDraw,
          backgroundColor: color.hairline,
        }}
      />
      {t >= 106.0 && (
        <div
          style={{
            position: "absolute",
            left: layout.x + 2,
            top: dotY - 9,
            width: 18,
            height: 18,
            borderRadius: 999,
            backgroundColor: color.electric,
            boxShadow: `0 0 26px ${color.electricGlow}`,
            opacity: prog(t, 106.0, 0.4),
          }}
        />
      )}
      {steps.map((s, i) => (
        <div key={s.text} style={{ position: "absolute", left: layout.x + 56, top: top + gap * i - 34, width: 800 }}>
          <Rise at={s.at} distance={14}>
            <div style={{ ...monoLabel, fontSize: 18, color: color.cobalt }}>{String(i + 1).padStart(2, "0")}</div>
            <div style={{ ...serif(64), marginTop: 10, lineHeight: 1.05 }}>{s.text}</div>
          </Rise>
        </div>
      ))}
    </AbsoluteFill>
  );
}

// 0 → 1 down the line: the glowing dot eases to each step as it is spoken.
function stepProgress(t: number) {
  let value = 0;
  steps.forEach((s, i) => {
    value = lerp(value, i / (steps.length - 1), prog(t, s.at, 0.7, EASE_IN_OUT));
  });
  return value;
}

/* 14 · Connect: LinkedIn and GitHub only (112.17–118.7 s) */
const links = [
  { at: 112.6, name: "LinkedIn", handle: "linkedin.com/in/ankit-majumder-a52818370" },
  { at: 114.45, name: "GitHub", handle: "github.com/Ankit-MajumderXD" },
];

export function ConnectScene() {
  return (
    <AbsoluteFill>
      <Kicker at={112.3} label="Connect" top={330} />
      <div style={{ position: "absolute", left: layout.x, top: 430 }}>
        <Rise at={112.45}>
          <div style={serif(140)}>Let’s</div>
        </Rise>
        <Rise at={112.9}>
          <div style={{ ...serif(140, true), color: color.electric }}>connect.</div>
        </Rise>
      </div>
      <div style={{ position: "absolute", left: layout.x, top: 800, width: layout.width }}>
        {links.map((l) => (
          <Rise key={l.name} at={l.at} distance={14}>
            <div style={{ padding: "28px 0", borderTop: `1px solid ${color.hairline}` }}>
              <div style={serif(64)}>{l.name}</div>
              <div style={{ ...monoLabel, fontSize: 20, color: color.fg, marginTop: 12, letterSpacing: "0.06em", textTransform: "none" }}>
                {l.handle}
              </div>
            </div>
          </Rise>
        ))}
        <Rise at={117.35} distance={10} style={{ marginTop: 28 }}>
          <div style={{ ...monoLabel, fontSize: 18 }}>Collaborate · follow the journey</div>
        </Rise>
      </div>
    </AbsoluteFill>
  );
}

/* 15 · Thank you (118.7–123.61 s) */
export function ThanksScene() {
  const { t } = useNow();
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        {Array.from({ length: 50 }, (_, i) => {
          const x = random(`thx-x-${i}`) * 1080;
          const y = ((random(`thx-y-${i}`) * 1300 - (t - 118.7) * (10 + random(`thx-s-${i}`) * 20)) % 1300 + 1300) % 1300 + 220;
          return <circle key={i} cx={x} cy={y} r={1 + random(`thx-r-${i}`) * 2} fill={color.electric} opacity={0.12 + random(`thx-o-${i}`) * 0.3} />;
        })}
      </svg>
      <div style={{ position: "absolute", top: 600, width: "100%", textAlign: "center" }}>
        <Rise at={119.0}>
          <div style={monoLabel}>To everyone already on this journey</div>
        </Rise>
        <Rise at={121.17} style={{ marginTop: 40 }}>
          <div style={serif(170, true)}>Thank you.</div>
        </Rise>
      </div>
    </AbsoluteFill>
  );
}

/* 16 · End card (123.61–131.35 s) */
export function EndScene() {
  const { t } = useNow();
  const open = prog(t, 123.7, 1.2, EASE_IN_OUT);
  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 270,
          top: 330,
          width: 540,
          height: 680,
          borderRadius: "270px 270px 28px 28px",
          overflow: "hidden",
          clipPath: `inset(${(1 - open) * 100}% 0 0 0)`,
          border: `1px solid ${color.hairline}`,
        }}
      >
        <Img
          src={portrait}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 25%",
            transform: `scale(${lerp(1.12, 1.02, open)})`,
            filter: "saturate(0.78) contrast(1.06) brightness(0.92)",
          }}
        />
        <AbsoluteFill style={{ backgroundColor: color.cobaltDeep, mixBlendMode: "soft-light", opacity: 0.6 }} />
        <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(10,12,15,0) 60%, rgba(10,12,15,0.7) 100%)" }} />
      </div>
      <div style={{ position: "absolute", top: 1050, width: "100%", textAlign: "center" }}>
        <Rise at={124.1}>
          <div style={serif(110)}>
            Ankit <span style={{ fontStyle: "italic" }}>Majumder</span>
          </div>
        </Rise>
        <Rise at={124.7} distance={12} style={{ marginTop: 22 }}>
          <div style={monoLabel}>AI · Engineering · Experimentation</div>
        </Rise>
        <Rise at={128.1} style={{ marginTop: 44 }}>
          <div style={{ ...serif(62, true), color: color.electric, lineHeight: 1.12 }}>
            Let’s build something
            <br />
            meaningful, together.
          </div>
        </Rise>
      </div>
    </AbsoluteFill>
  );
}
