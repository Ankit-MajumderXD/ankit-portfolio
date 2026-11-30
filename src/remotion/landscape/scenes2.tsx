import { Easing, Img, interpolate } from "remotion";
import { act4Beats as b4, act5Beats as b5 } from "../creator/beats";
import { clamp, useT } from "../creator/style";
import { Crop } from "../creator/ui";
import { mirna, shots } from "./media";
import { ink, lime, paper } from "../creator/theme";
import { margin } from "./constants";
import { PhotoCard, Rise, Rule, Scene } from "./parts";
import { body, coral, kicker, muted, quote, title } from "./typography";

// Second half (57–131 s): projects, community, roles, ambition, connect, close.

const abs = (x: number, y: number) => ({ position: "absolute", left: x, top: y }) as const;

/** The community icon on a lime disc, with soft ripples growing outward. */
function CommunityBadge() {
  const { frame, t } = useT();
  const start = b4.beyond + 0.2;
  const pop = interpolate(t, [start, start + 0.6], [0, 1], { ...clamp, easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
  const cx = 1340;
  const cy = 470;
  const r = 210;
  if (t < start) return null;
  return (
    <>
      {[0, 1, 2].map((i) => {
        const p = ((t - start) * 0.45 + i / 3) % 1;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: cx - r - p * 220,
              top: cy - r - p * 220,
              width: (r + p * 220) * 2,
              height: (r + p * 220) * 2,
              borderRadius: "50%",
              border: `4px solid ${lime}`,
              opacity: (1 - p) * 0.6 * pop,
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          left: cx - r,
          top: cy - r,
          width: r * 2,
          height: r * 2,
          borderRadius: "50%",
          backgroundColor: lime,
          overflow: "hidden",
          transform: `scale(${pop}) rotate(${(1 - pop) * -20 + Math.sin(frame / 45) * 2}deg)`,
        }}
      >
        {/* Black icon on white, multiplied onto lime: a black icon on a lime disc. */}
        <Img src={shots.communityIcon.src} style={{ position: "absolute", left: 60, top: 50, width: r * 2 - 120, height: (r * 2 - 120) * (570 / 528), mixBlendMode: "multiply" }} />
      </div>
      <Rise at={b4.communities} style={{ position: "absolute", left: cx - 300, width: 600, top: cy + r + 60, textAlign: "center" }}>
        <div style={kicker(paper)}>Student communities</div>
      </Rise>
    </>
  );
}

/* Community: his real AWS event photo, full resolution (84.54–89.2 s) */
export function Community() {
  return (
    <Scene from={84.54} to={89.2} bg={ink}>
      <Rise at={84.7} style={abs(margin, 260)}>
        <div style={kicker(lime)}>Community</div>
      </Rise>
      <Rise at={b4.beyond} style={abs(margin - 4, 310)}>
        <div style={title(92, paper)}>Beyond</div>
      </Rise>
      <Rise at={b4.technology} style={abs(margin - 4, 400)}>
        <div style={title(92, paper)}>technology</div>
      </Rise>
      <Rise at={b4.contributes} style={abs(margin, 590)}>
        <div style={{ ...quote(56, paper), maxWidth: 600 }}>Ankit actively contributes to student communities.</div>
      </Rise>
      <CommunityBadge />
    </Scene>
  );
}

/* The five roles as a clean list (89.2–104.68 s). Titles match the site. */
export function Roles() {
  const { t } = useT();
  const roles = [
    { at: b4.chief, role: "Chief Technical Leader", org: "AWS Student Builder Group – EPCET" },
    { at: b4.vice, role: "Vice President", org: "Student Community – EPCET" },
    { at: b4.hackerrank, role: "Campus Crew member", org: "HackerRank Campus Crew – EPCET" },
    { at: b4.google, role: "Google Student Ambassador", org: "Google Student Ambassador Program 2026" },
    { at: b4.unstop, role: "Campus Champion 2026", org: "Unstop Campus" },
  ];
  const active = roles.filter((r) => t >= r.at).length - 1;
  return (
    <Scene from={89.2} to={104.68} bg={paper}>
      <Rise at={89.3} style={abs(margin, 150)}>
        <div style={kicker()}>Leadership & community</div>
      </Rise>
      {roles.map((r, i) => (
        <Rise key={r.role} at={r.at} style={abs(margin, 220 + i * 140)}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 30, opacity: i === active ? 1 : 0.42 }}>
            <span style={{ ...kicker(), fontSize: 24 }}>{String(i + 1).padStart(2, "0")}</span>
            <div>
              <div style={body(54)}>{r.role}</div>
              <div style={{ ...kicker(muted), fontSize: 22, marginTop: 10, letterSpacing: "0.1em" }}>{r.org}</div>
            </div>
          </div>
        </Rise>
      ))}
      {/* Artwork fills the right side while the roles are listed. */}
      <PhotoCard photo={shots.doodleStatue} x={1220} y={110} w={560} h={760} fx={0.5} fy={0.5} from={89.4} to={104.68} colour={ink} tilt={2} zoomFrom={1.1} zoomTo={1.0} />
      {/* A quiet lime marker tracks the role being spoken. */}
      {active >= 0 && <div style={{ position: "absolute", left: margin - 40, top: 232 + active * 140, width: 10, height: 64, backgroundColor: lime }} />}
    </Scene>
  );
}

/* Ambition (104.68–112.17 s) */
export function Ambition() {
  const { t } = useT();
  const steps = [
    { at: b5.aiWord, text: "Become an AI engineer" },
    { at: b5.explore, text: "Explore the boundaries of technology" },
    { at: b5.build, text: "Build something of his own" },
  ];
  const active = steps.filter((s) => t >= s.at).length - 1;
  const logo = interpolate(t, [b5.own - 0.2, b5.own + 0.5], [0, 1], clamp);
  return (
    <Scene from={104.68} to={112.17} bg={ink}>
      <Rise at={104.8} style={abs(margin, 180)}>
        <div style={kicker(lime)}>Ambition</div>
      </Rise>
      <Rise at={104.95} style={abs(margin, 230)}>
        <div style={quote(100, paper)}>His bigger ambition?</div>
      </Rise>
      {steps.map((s, i) => (
        <Rise key={s.text} at={s.at} style={abs(margin, 440 + i * 120)}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 26, opacity: i === active ? 1 : 0.45 }}>
            <span style={{ ...kicker(lime), fontSize: 24 }}>{String(i + 1).padStart(2, "0")}</span>
            <span style={body(50, paper)}>{s.text}</span>
          </div>
        </Rise>
      ))}
      <PhotoCard photo={shots.veni} x={1310} y={100} w={480} h={830} fx={0.5} fy={0.45} from={104.68} to={b5.explore} until={b5.explore} colour={lime} tilt={2} zoomFrom={1.12} zoomTo={1.0} />
      <PhotoCard photo={shots.warrior} x={1310} y={100} w={480} h={830} fx={0.5} fy={0.42} from={b5.explore - 0.1} to={112.17} colour={coral} tilt={-2} zoomFrom={1.15} zoomTo={1.0} />
      <div style={{ position: "absolute", left: 1000, top: 628, width: 110, height: 123, borderRadius: 16, overflow: "hidden", opacity: logo, transform: `translateY(${(1 - logo) * 20}px)` }}>
        <Img src={shots.logo.src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    </Scene>
  );
}

/* Connect (112.17–118.7 s) */
export function Connect() {
  const { t } = useT();
  const words = [
    { at: b5.collaborate, text: "Collaborate" },
    { at: b5.follow, text: "Follow the journey" },
    { at: b5.reach, text: "Reach out" },
  ];
  return (
    <Scene from={112.17} to={118.7} bg={paper}>
      <PhotoCard photo={shots.code} x={1160} y={100} w={600} h={830} fx={0.5} fy={0.42} from={112.17} to={118.7} colour={coral} tilt={2} />
      <PhotoCard photo={shots.desk} x={1030} y={620} w={320} h={340} fx={0.45} fy={0.6} from={b5.collaborate} to={118.7} colour={lime} dx={-24} dy={24} tilt={-5} />
      <Rise at={112.3} style={abs(margin, 200)}>
        <div style={kicker()}>Connect</div>
      </Rise>
      <Rise at={b5.connect - 0.2} style={abs(margin - 6, 250)}>
        <div style={title(100)}>Let’s connect</div>
      </Rise>
      <Rule at={b5.connect + 0.2} x={margin} y={365} w={260} />
      <Rise at={b5.connect + 0.4} style={abs(margin, 440)}>
        <div style={kicker(muted)}>LinkedIn</div>
        <div style={{ ...body(38, ink, 500), marginTop: 8 }}>linkedin.com/in/ankit-majumder-a52818370</div>
      </Rise>
      <Rise at={b5.connect + 0.8} style={abs(margin, 560)}>
        <div style={kicker(muted)}>GitHub</div>
        <div style={{ ...body(38, ink, 500), marginTop: 8 }}>github.com/Ankit-MajumderXD</div>
      </Rise>
      {/* Stacked on the left so the frame stays balanced. */}
      {words.map((w, i) => {
        const current = words.filter((x) => t >= x.at).length - 1 === i;
        return (
          <Rise key={w.text} at={w.at} style={abs(margin, 700 + i * 72)}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <span style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: current ? lime : muted, border: `2px solid ${ink}` }} />
              <span style={{ ...body(44), color: current ? ink : muted }}>{w.text}</span>
            </div>
          </Rise>
        );
      })}
    </Scene>
  );
}

/* Thank you (118.7–123.61 s) */
export function Thanks() {
  return (
    <Scene from={118.7} to={123.61} bg={ink}>
      <div style={{ position: "absolute", top: 310, width: "100%", textAlign: "center" }}>
        <Rise at={b5.already - 0.3}>
          <div style={quote(64, paper)}>To everyone already part of his journey —</div>
        </Rise>
        <Rise at={b5.thank} style={{ marginTop: 40 }}>
          <div style={title(200, lime)}>Thank you</div>
        </Rise>
        <Rise at={b5.thank + 0.8} style={{ marginTop: 34 }}>
          <div style={kicker(paper)}>for being here and supporting him</div>
        </Rise>
      </div>
    </Scene>
  );
}

/* Closing: Mirna fills the frame, splits to make room for Ankit, he takes
   over the frame, then a clean end card (123.61–131.35 s). */
export function Closing() {
  const { t } = useT();
  const ease = Easing.bezier(0.65, 0, 0.35, 1);
  const split = interpolate(t, [b5.creator - 0.4, b5.creator + 0.2], [0, 1], { ...clamp, easing: ease });
  const full = interpolate(t, [b5.ankit - 0.2, b5.ankit + 0.3], [0, 1], { ...clamp, easing: ease });
  const mirnaW = 1920 - 960 * split;
  const ankitX = 1920 - 960 * split - 200 * full;
  const ankitW = 960 * split + 200 * full;
  const endAt = b5.lets - 0.3;
  const ring = interpolate(t, [endAt, endAt + 1.4], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const logoPop = interpolate(t, [endAt, endAt + 0.6], [0, 1], { ...clamp, easing: Easing.bezier(0.34, 1.56, 0.64, 1) });
  const endWords = [
    { at: b5.lets, text: "Let’s", row: 0, hl: false },
    { at: b5.lets + 0.2, text: "build", row: 0, hl: false },
    { at: b5.something, text: "something", row: 0, hl: false },
    { at: b5.meaningful, text: "meaningful,", row: 1, hl: true },
    { at: b5.together, text: "together.", row: 1, hl: false },
  ];

  return (
    <>
      <Scene from={123.61} to={endAt} bg={ink}>
        {/* Mirna: a blurred, darkened backdrop of her image fills the space,
            with a crisp portrait card in front (kept near native size so the
            small source image stays sharp). Card sits right, then centres in
            the left half when Ankit arrives. */}
        <div style={{ position: "absolute", left: 0, top: 0, width: mirnaW, height: 1080, overflow: "hidden" }}>
          <Crop
            photo={mirna.photo}
            fx={mirna.fx}
            fy={mirna.fy}
            zoom={interpolate(t, [123.61, b5.creator], [1.2, 1.05], clamp)}
            boxW={mirnaW}
            boxH={1080}
            imgStyle={{ filter: "blur(28px) brightness(0.45) saturate(1.1)", transform: "scale(1.1)" }}
          />
          <div
            style={{
              position: "absolute",
              left: mirnaW - 480 - 200,
              top: 162 - interpolate(t, [123.61, b5.ankit], [0, 16], clamp),
              border: "10px solid #fff",
              boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
              opacity: interpolate(t, [123.61, 123.95], [0, 1], clamp),
            }}
          >
            {/* Framed slightly tighter (top-weighted) so the corner sparkle mark falls outside the crop. */}
            <Crop photo={mirna.photo} fx={mirna.fx} fy={0.4} zoom={interpolate(t, [123.61, b5.ankit], [1.2, 1.15], clamp)} boxW={400} boxH={716} imgStyle={{ filter: "contrast(1.08)" }} />
          </div>
        </div>
        {/* Ankit (stylised duotone) slides in, then takes the whole frame. */}
        {split > 0 && (
          <div style={{ position: "absolute", left: ankitX, top: 0 }}>
            <Crop
              photo={shots.aiAnkit}
              fx={0.47}
              fy={0.4}
              zoom={interpolate(t, [b5.creator, endAt], [1.15, 1.0], clamp)}
              boxW={Math.max(1, ankitW)}
              boxH={1080}
              style={{ backgroundColor: lime }}
              imgStyle={{ filter: "grayscale(1) contrast(1.5) brightness(1.12)", mixBlendMode: "multiply" }}
            />
          </div>
        )}
        {split > 0 && full < 1 && <div style={{ position: "absolute", left: ankitX - 4, top: 0, width: 8, height: 1080, backgroundColor: lime }} />}
        {/* As Ankit takes over, a lime panel wipes across the left for his name. */}
        {full > 0 && <div style={{ position: "absolute", left: 0, top: 0, width: 760 * full, height: 1080, backgroundColor: lime }} />}

        <Rise at={b5.mirna - 0.15} until={b5.creator - 0.2} style={abs(margin, 640)}>
          <div style={kicker(lime)}>Signing off</div>
          <div style={{ ...title(200, paper), marginTop: 16 }}>I’m Mirna,</div>
        </Rise>
        <Rise at={b5.creator - 0.25} until={b5.ankit - 0.1} style={{ position: "absolute", left: 0, right: 0, top: 820, textAlign: "center" }}>
          <div style={{ display: "inline-block", padding: "16px 30px 8px", backgroundColor: ink, ...title(72, paper) }}>and that’s my creator,</div>
        </Rise>
        <Rise at={b5.ankit + 0.1} style={abs(90, 430)}>
          <div style={title(176, ink)}>Ankit.</div>
        </Rise>
        <Rise at={b5.see} style={abs(96, 630)}>
          <div style={{ ...kicker(ink), fontSize: 34 }}>See you around</div>
        </Rise>
      </Scene>

      {/* End card */}
      <Scene from={endAt} to={131.35} bg={ink}>
        <div
          style={{
            position: "absolute",
            left: 960 - (170 + ring * 260),
            top: 280 - (170 + ring * 260),
            width: (170 + ring * 260) * 2,
            height: (170 + ring * 260) * 2,
            borderRadius: "50%",
            border: `3px solid ${lime}`,
            opacity: (1 - ring) * 0.8,
          }}
        />
        <div style={{ position: "absolute", left: 960 - 130, top: 135, width: 260, height: 290, borderRadius: 28, overflow: "hidden", transform: `scale(${logoPop})` }}>
          <Img src={shots.logo.src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        {[0, 1].map((row) => (
          <div key={row} style={{ position: "absolute", left: 0, right: 0, top: 500 + row * 120, display: "flex", justifyContent: "center", gap: 28 }}>
            {endWords
              .filter((w) => w.row === row)
              .map((w) => (
                <Rise key={w.text} at={w.at} distance={40}>
                  <span style={{ ...title(104, w.hl ? ink : paper), backgroundColor: w.hl ? lime : undefined, padding: w.hl ? "8px 18px 0" : undefined, display: "inline-block" }}>{w.text}</span>
                </Rise>
              ))}
          </div>
        ))}
        <Rise at={b5.together + 0.4} style={{ position: "absolute", left: 0, right: 0, top: 800, textAlign: "center" }}>
          <div style={{ ...kicker(paper), fontSize: 22, letterSpacing: "0.08em", textTransform: "none" }}>
            Ankit Majumder · linkedin.com/in/ankit-majumder-a52818370 · github.com/Ankit-MajumderXD
          </div>
        </Rise>
        <div style={{ position: "absolute", inset: 0, backgroundColor: "#000", opacity: interpolate(t, [130.55, 131.3], [0, 1], clamp) }} />
      </Scene>
    </>
  );
}
