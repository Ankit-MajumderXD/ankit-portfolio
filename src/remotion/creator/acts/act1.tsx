import { AbsoluteFill, Easing, interpolate } from "remotion";
import { slam } from "../kit";
import { clamp, heavy, media, photos, rampEase, useT } from "../style";
import { ink, lime, mono, paper, sans, serif, stone } from "../theme";
import { Crop, LetterDrop, MaskRise, Pic, Shot, Slam } from "../ui";

// Act 1 · Hook and identity (0–16.24 s). Same shots as the approved CreatorSample.

export function Act1() {
  const { frame, t } = useT();

  const iris = interpolate(t, [5.95, 6.28], [0, 1250], { ...clamp, easing: Easing.in(Easing.cubic) });
  const ramp = interpolate(t, [5.95, 6.9], [1.75, 1.06], { ...clamp, easing: rampEase });
  const rampBlur = interpolate(t, [5.95, 6.25, 6.5], [10, 4, 0], clamp);
  const freeze = interpolate(t, [6.85, 7.05], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  const introWords = [
    { w: "I'm", at: 4.01 },
    { w: "here", at: 4.2 },
    { w: "to", at: 4.4 },
    { w: "introduce", at: 4.52 },
    { w: "you", at: 4.97 },
    { w: "to", at: 5.14 },
    { w: "my", at: 5.28 },
  ];

  return (
    <AbsoluteFill>
      {/* "Hi," — with a subliminal 3-frame glimpse of Mirna behind it */}
      <Shot from={0} to={0.5} bg={ink}>
        {t >= 0.1 && t < 0.2 && (
          <Crop photo={photos.mirna} fx={0.41} fy={0.3} zoom={1.1} style={{ opacity: 0.4 }} imgStyle={{ filter: "brightness(0.6) contrast(1.1)" }} />
        )}
        <div style={{ position: "absolute", left: 90, top: 700 }}>
          <Slam at={0.03} from={2.2}>
            <div style={heavy(420, lime)}>Hi,</div>
          </Slam>
        </div>
      </Shot>

      {/* "I'm Mirna," — speed-ramped push from the crown down to her face */}
      <Shot from={0.5} to={1.45} bg={ink}>
        <Crop
          photo={photos.mirna}
          fx={interpolate(t, [0.5, 1.45], [0.41, 0.34], { ...clamp, easing: rampEase })}
          fy={interpolate(t, [0.5, 1.45], [0.2, 0.5], { ...clamp, easing: rampEase })}
          zoom={interpolate(t, [0.5, 1.45], [1.15, 1.75], { ...clamp, easing: rampEase })}
          imgStyle={{ filter: `blur(${interpolate(t, [0.5, 0.7], [8, 0], clamp)}px) contrast(1.08)` }}
        />
        <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(19,18,16,0) 45%, rgba(19,18,16,0.85) 80%)" }} />
        <div style={{ position: "absolute", left: 80, top: 1060 }}>
          <MaskRise at={0.57} text="I'M" style={heavy(130, paper)} />
          <MaskRise at={0.8} text="MIRNA" style={heavy(290, lime)} />
        </div>
      </Shot>

      {/* "Ankit's virtual assistant." — three strips of Mirna slide in under the slams */}
      <Shot from={1.45} to={3.1} bg={lime}>
        {[
          { at: 1.45, fx: 0.41, fy: 0.18, zoom: 1.6, dir: -1 },
          { at: 1.52, fx: 0.33, fy: 0.53, zoom: 1.8, dir: 1 },
          { at: 1.59, fx: 0.3, fy: 0.78, zoom: 1.6, dir: -1 },
        ].map((p, i) => {
          const k = interpolate(t, [p.at, p.at + 0.26], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
          const drift = interpolate(t, [p.at, 3.1], [1.0, 1.07], clamp);
          return (
            <div key={i} style={{ position: "absolute", left: i * 362, top: k * 1920 * p.dir, width: 356, height: 1920, overflow: "hidden" }}>
              <Crop photo={photos.mirna} fx={p.fx} fy={p.fy} zoom={p.zoom * drift} boxW={356} boxH={1920} imgStyle={{ filter: "brightness(0.85) contrast(1.1)" }} />
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 70, top: 560, display: "flex", flexDirection: "column", gap: 18, alignItems: "flex-start" }}>
          <Slam at={1.48}>
            <div style={{ ...heavy(196), backgroundColor: lime, padding: "16px 22px 4px" }}>Ankit’s</div>
          </Slam>
          <Slam at={1.95}>
            <div style={{ ...heavy(196), backgroundColor: lime, padding: "16px 22px 4px" }}>virtual</div>
          </Slam>
          <Slam at={2.35}>
            <div style={{ ...heavy(150), color: paper, backgroundColor: ink, padding: "14px 22px 8px", display: "inline-block" }}>assistant.</div>
          </Slam>
        </div>
      </Shot>

      {/* "and today," — a quiet push on her face in deep shadow */}
      <Shot from={3.1} to={3.95} bg={ink}>
        <Crop
          photo={photos.mirna}
          fx={0.33}
          fy={0.5}
          zoom={interpolate(t, [3.1, 3.95], [1.55, 1.68], clamp)}
          imgStyle={{ filter: `brightness(${interpolate(t, [3.1, 3.4], [0.15, 0.4], clamp)}) contrast(1.15)` }}
        />
        <div
          style={{
            position: "absolute",
            top: 1180,
            width: "100%",
            textAlign: "center",
            fontFamily: serif,
            fontStyle: "italic",
            fontSize: 150,
            color: paper,
            opacity: interpolate(t, [3.17, 3.35], [0, 1], clamp),
          }}
        >
          and today,
        </div>
      </Shot>

      {/* "I'm here to introduce you to my creator —" then an iris into the photo */}
      <Shot from={3.95} to={6.28} bg={ink}>
        <Crop
          photo={photos.mirna}
          fx={0.45}
          fy={0.42}
          zoom={interpolate(t, [3.95, 6.28], [1.05, 1.18], clamp)}
          imgStyle={{ filter: "brightness(0.3) contrast(1.1) saturate(0.9)" }}
        />
        <div style={{ position: "absolute", left: 80, top: 520, width: 920, display: "flex", flexWrap: "wrap", gap: "6px 30px" }}>
          {introWords.map((w) =>
            t >= w.at ? (
              <span key={w.at} style={{ ...heavy(132, paper), transform: `translateY(${(1 - slam(frame, w.at, 420)) * 40}px)` }}>
                {w.w}
              </span>
            ) : null,
          )}
        </div>
        <div style={{ position: "absolute", left: 80, top: 1010 }}>
          <Slam at={5.45} from={1.9}>
            <div style={{ ...heavy(196), backgroundColor: lime, padding: "18px 24px 6px", display: "inline-block" }}>creator</div>
          </Slam>
        </div>
        <div
          style={{
            position: "absolute",
            left: 860 - iris,
            top: 1110 - iris,
            width: iris * 2,
            height: iris * 2,
            borderRadius: "50%",
            overflow: "hidden",
            backgroundColor: ink,
          }}
        >
          <div style={{ position: "absolute", left: iris - 860, top: iris - 1110, width: 1080, height: 1920 }}>
            <Pic src={media.portrait} position="50% 35%" scale={ramp} style={{ filter: `blur(${rampBlur}px) contrast(1.06) saturate(1.04)` }} />
          </div>
        </div>
      </Shot>

      {/* "Ankit." */}
      <Shot from={6.28} to={6.85} bg={ink}>
        <Pic src={media.portrait} position="50% 35%" scale={ramp} style={{ filter: `blur(${rampBlur}px) contrast(1.06) saturate(1.04)` }} />
        <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(19,18,16,0) 55%, rgba(19,18,16,0.7) 100%)" }} />
        <div style={{ position: "absolute", left: 70, top: 1180 }}>
          <Slam at={6.29} from={1.8}>
            <div style={heavy(250, paper)}>Ankit.</div>
          </Slam>
        </div>
      </Shot>

      {/* Freeze frame */}
      <Shot from={6.85} to={7.33} bg={paper}>
        <div
          style={{
            position: "absolute",
            left: interpolate(freeze, [0, 1], [0, 150]),
            top: interpolate(freeze, [0, 1], [0, 330]),
            width: interpolate(freeze, [0, 1], [1080, 780]),
            height: interpolate(freeze, [0, 1], [1920, 1100]),
            border: `${18 * freeze}px solid #fff`,
            boxShadow: `0 ${30 * freeze}px ${70 * freeze}px rgba(0,0,0,0.28)`,
            transform: `rotate(${-4 * freeze}deg)`,
            overflow: "hidden",
          }}
        >
          <Pic src={media.portrait} position="50% 35%" scale={1.06} />
        </div>
        {/* Two more real photos slide in as taped prints either side. */}
        <div style={{ position: "absolute", left: interpolate(t, [6.92, 7.08], [-420, -30], { ...clamp, easing: Easing.out(Easing.back(1.3)) }), top: 560, transform: "rotate(-9deg)" }}>
          <div style={{ border: "12px solid #fff", boxShadow: "0 20px 50px rgba(0,0,0,0.3)" }}>
            <Crop photo={photos.laptopLounge} fx={0.66} fy={0.62} zoom={1.0} boxW={300} boxH={380} />
          </div>
        </div>
        <div style={{ position: "absolute", left: interpolate(t, [6.98, 7.14], [1120, 790], { ...clamp, easing: Easing.out(Easing.back(1.3)) }), top: 700, transform: "rotate(8deg)" }}>
          <div style={{ border: "12px solid #fff", boxShadow: "0 20px 50px rgba(0,0,0,0.3)" }}>
            <Crop photo={photos.awsEvent} fx={0.44} fy={0.4} zoom={1.0} boxW={300} boxH={360} />
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 300,
            top: 1360,
            padding: "14px 28px",
            backgroundColor: lime,
            transform: `rotate(3deg) scale(${slam(frame, 6.95)})`,
            fontFamily: mono,
            fontWeight: 500,
            fontSize: 30,
            letterSpacing: "0.12em",
            color: ink,
          }}
        >
          ANKIT MAJUMDER
        </div>
      </Shot>

      {/* Split screen: degree */}
      <Shot from={7.33} to={10.3} bg={ink}>
        {[
          { at: 7.33, photo: photos.portrait, fx: 0.45, fy: 0.3, zoom: 1.0, dir: -1 },
          { at: 7.45, photo: photos.laptopLounge, fx: 0.7, fy: 0.6, zoom: 1.0, dir: 1 },
          { at: 7.57, photo: photos.awsEvent, fx: 0.44, fy: 0.35, zoom: 1.0, dir: -1 },
        ].map((p, i) => {
          const k = interpolate(t, [p.at, p.at + 0.28], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
          // Each panel keeps drifting slightly so the split never sits still.
          const drift = interpolate(t, [p.at, 10.3], [1.0, 1.08], clamp);
          return (
            <div key={i} style={{ position: "absolute", left: i * 362, top: k * 1920 * p.dir, width: 356, height: 1920, overflow: "hidden" }}>
              <Crop photo={p.photo} fx={p.fx} fy={p.fy} zoom={p.zoom * drift} boxW={356} boxH={1920} />
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 60, top: 620, display: "flex", flexDirection: "column", gap: 14, alignItems: "flex-start" }}>
          <Slam at={7.62}>
            <div style={{ ...heavy(150), backgroundColor: lime, padding: "16px 22px 4px" }}>2nd year</div>
          </Slam>
          <Slam at={8.4}>
            <div style={{ ...heavy(96, paper), backgroundColor: ink, padding: "14px 22px 4px" }}>Computer science</div>
          </Slam>
          <Slam at={9.1}>
            <div style={{ ...heavy(96, paper), backgroundColor: ink, padding: "14px 22px 4px" }}>& engineering</div>
          </Slam>
        </div>
      </Shot>

      {/* AI & ML */}
      <Shot from={10.3} to={13.62} bg={paper}>
        <div
          style={{
            position: "absolute",
            left: 80,
            top: 370,
            fontFamily: mono,
            fontWeight: 500,
            fontSize: 30,
            letterSpacing: "0.14em",
            color: stone,
            opacity: interpolate(t, [10.42, 10.6], [0, 1], clamp),
          }}
        >
          SPECIALISING IN
        </div>
        <div style={{ position: "absolute", left: 60, top: 440 }}>
          <Slam at={11.0} from={2}>
            <div style={heavy(380)}>AI</div>
          </Slam>
          <Slam at={11.2}>
            <div style={{ fontFamily: mono, fontSize: 28, letterSpacing: "0.12em", color: ink, marginTop: 6 }}>ARTIFICIAL INTELLIGENCE</div>
          </Slam>
        </div>
        <div
          style={{
            position: "absolute",
            left: 90,
            top: 860,
            fontFamily: serif,
            fontStyle: "italic",
            fontSize: 190,
            color: ink,
            opacity: interpolate(t, [12.1, 12.3], [0, 1], clamp),
          }}
        >
          &
        </div>
        <div style={{ position: "absolute", left: 300, top: 890 }}>
          <Slam at={12.4} from={2}>
            <div style={{ ...heavy(330), backgroundColor: lime, padding: "10px 20px 0" }}>ML</div>
          </Slam>
          <Slam at={12.6}>
            <div style={{ fontFamily: mono, fontSize: 28, letterSpacing: "0.12em", color: ink, marginTop: 14 }}>MACHINE LEARNING</div>
          </Slam>
        </div>
        {/* Small photo print drops in at the corner. */}
        <div
          style={{
            position: "absolute",
            left: 690,
            top: interpolate(t, [10.4, 10.9], [-500, 430], { ...clamp, easing: Easing.out(Easing.cubic) }),
            width: 270,
            height: 340,
            border: "12px solid #fff",
            boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
            transform: `rotate(${6 + Math.sin(t * 1.3) * 1.5}deg)`,
            overflow: "hidden",
          }}
        >
          <Pic src={media.portrait} scale={1.15} position="50% 25%" />
        </div>
</Shot>

      {/* EPCET, Bengaluru */}
      <Shot from={13.62} to={16.24} bg={paper}>
        {/* Location band: BENGALURU scrolls past in outline type. */}
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 900, overflow: "hidden", backgroundColor: ink }}>
          <Crop
            photo={photos.deskCode}
            fx={0.6}
            fy={0.72}
            zoom={interpolate(t, [13.62, 16.24], [1.6, 1.75], clamp)}
            boxH={900}
            imgStyle={{ filter: "brightness(0.5) contrast(1.08) saturate(1.05)" }}
          />
          {[330, 560].map((y, row) => (
            <div
              key={y}
              style={{
                position: "absolute",
                top: y,
                left: (row === 0 ? -1 : 1) * (t - 13.62) * 260 - (row === 0 ? 0 : 900),
                whiteSpace: "nowrap",
                ...heavy(230),
                color: "transparent",
                WebkitTextStroke: `3px ${row === 0 ? lime : paper}`,
              }}
            >
              Bengaluru · Bengaluru · Bengaluru
            </div>
          ))}
          <div style={{ position: "absolute", left: 80, top: 230, fontFamily: mono, fontSize: 28, letterSpacing: "0.14em", color: paper, opacity: interpolate(t, [13.7, 13.9], [0, 1], clamp) }}>
            CAMPUS · KARNATAKA, INDIA
          </div>
        </div>
        <div style={{ position: "absolute", left: 70, top: 960 }}>
          <LetterDrop at={13.79} step={0.15} text="EPCET" style={heavy(250)} />
        </div>
        <div style={{ position: "absolute", left: 76, top: 1210 }}>
          <Slam at={14.6} from={1.4}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 16, padding: "16px 28px", backgroundColor: ink, borderRadius: 999 }}>
              <svg width={34} height={34} viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, letterSpacing: "-0.01em", color: paper }}>Bengaluru</span>
            </div>
          </Slam>
        </div>
      </Shot>
    </AbsoluteFill>
  );
}
