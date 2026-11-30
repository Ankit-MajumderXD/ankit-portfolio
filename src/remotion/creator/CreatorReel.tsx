import { AbsoluteFill, Audio, Easing, interpolate, staticFile } from "remotion";
import { NARRATION_FILE } from "../reel/theme";
import { Act1 } from "./acts/act1";
import { Act2 } from "./acts/act2";
import { Act3 } from "./acts/act3";
import { Act4 } from "./acts/act4";
import { Act5 } from "./acts/act5";
import { act2Beats, act3Beats, act4Beats, act5Beats } from "./beats";
import { shake, useCreatorFonts } from "./kit";
import { clamp, useT } from "./style";
import { ink } from "./theme";
import { Flash, Grain, WordCaptions } from "./ui";

// Full creator-edit Instagram Reel (1080×1920, 30 fps), narrated by Mirna:
// 130.35 s of narration plus a 1 s held end card.

// Whip pans between acts.
const whips = [16.24, 53.48, 84.54, 112.17, 123.61];

// Impacts that shake the camera.
const impacts = [
  { at: 0.03, k: 22 },
  { at: 0.85, k: 12 },
  { at: 2.35, k: 10 },
  { at: 6.29, k: 26 },
  { at: act2Beats.technology, k: 14 },
  { at: act2Beats.rag, k: 18 },
  { at: act2Beats.together, k: 16 },
  { at: act3Beats.chora + 0.55, k: 12 },
  { at: act4Beats.epcet, k: 14 },
  { at: act5Beats.ambition, k: 14 },
  { at: act5Beats.thank, k: 20 },
  { at: act5Beats.ankit, k: 26 },
];

// White flash frames on the biggest cuts.
const flashes = [1.45, 6.29, act2Beats.exploring, act5Beats.thank, act5Beats.ankit];

function whipOffset(t: number) {
  for (const w of whips) {
    if (t >= w - 0.14 && t < w) {
      const e = interpolate(t, [w - 0.14, w], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
      return { x: -e * 900, blur: e * 28 };
    }
    if (t >= w && t < w + 0.14) {
      const e = interpolate(t, [w, w + 0.14], [1, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
      return { x: e * 900, blur: e * 28 };
    }
  }
  return { x: 0, blur: 0 };
}

export const CreatorReel: React.FC = () => {
  useCreatorFonts();
  const { frame, t } = useT();
  const s = impacts.reduce(
    (acc, i) => {
      const o = shake(frame, i.at, i.k);
      return { x: acc.x + o.x, y: acc.y + o.y };
    },
    { x: 0, y: 0 },
  );
  const whip = whipOffset(t);

  return (
    <AbsoluteFill style={{ backgroundColor: ink }}>
      <Audio src={staticFile(NARRATION_FILE)} />
      <AbsoluteFill style={{ transform: `translate(${s.x + whip.x}px, ${s.y}px)`, filter: whip.blur > 0.5 ? `blur(${whip.blur}px)` : undefined }}>
        {t < 16.6 && <Act1 />}
        {t >= 16.0 && t < 53.8 && <Act2 />}
        {t >= 53.2 && t < 84.8 && <Act3 />}
        {t >= 84.3 && t < 105 && <Act4 />}
        {t >= 104.4 && <Act5 />}
      </AbsoluteFill>
      {/* Captions from the first photo shot; the end card sets the last line itself. */}
      <WordCaptions from={7.33} to={act5Beats.lets - 0.2} />
      {flashes.map((f) => (
        <Flash key={f} at={f} />
      ))}
      <Grain />
    </AbsoluteFill>
  );
};
