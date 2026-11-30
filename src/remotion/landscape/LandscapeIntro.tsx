import { AbsoluteFill, Html5Audio, staticFile } from "remotion";
import { act5Beats } from "../creator/beats";
import { useCreatorFonts } from "../creator/kit";
import { paper } from "../creator/theme";
import { NARRATION_FILE } from "../reel/theme";
import { CaptionBar, SoftGrain } from "./parts";
import { Curiosity, Identity, Interests, MirnaIntro, Systems, WorkIntro } from "./scenes1";
import { Projects } from "./projects";
import { Ambition, Closing, Community, Connect, Roles, Thanks } from "./scenes2";

/**
 * Landscape (1920×1080, 30 fps) professional introduction for LinkedIn and
 * YouTube: dynamic photo-card edit using only the 9 supplied images.
 * Same Mirna narration and timing as the vertical Reel.
 */
export const LandscapeIntro: React.FC = () => {
  useCreatorFonts();
  return (
    <AbsoluteFill style={{ backgroundColor: paper }}>
      <Html5Audio src={staticFile(NARRATION_FILE)} />
      <MirnaIntro />
      <Identity />
      <Curiosity />
      <Interests />
      <Systems />
      <WorkIntro />
      <Projects />
      <Community />
      <Roles />
      <Ambition />
      <Connect />
      <Thanks />
      <Closing />
      <CaptionBar until={act5Beats.lets - 0.2} />
      <SoftGrain />
    </AbsoluteFill>
  );
};
