import { Composition } from "remotion";
import { CreatorReel } from "./creator/CreatorReel";
import { CreatorSample } from "./creator/CreatorSample";
import { CREATOR_REEL_SECONDS, SAMPLE_SECONDS } from "./creator/theme";
import { LandscapeIntro } from "./landscape/LandscapeIntro";
import { LANDSCAPE, LANDSCAPE_SECONDS } from "./landscape/constants";

// Compositions available in Remotion Studio and to `remotion render`.
export const RemotionRoot = () => {
  return (
    <>
      {/* Standalone vertical Instagram Reel narrated by Mirna. */}
      {/* Full creator-edit Reel (approved style). */}
      <Composition
        id="CreatorReel"
        component={CreatorReel}
        durationInFrames={Math.round(CREATOR_REEL_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
      {/* Landscape professional edit for LinkedIn / YouTube. */}
      <Composition
        id="LandscapeIntro"
        component={LandscapeIntro}
        durationInFrames={Math.round(LANDSCAPE_SECONDS * LANDSCAPE.fps)}
        fps={LANDSCAPE.fps}
        width={LANDSCAPE.width}
        height={LANDSCAPE.height}
      />
      {/* Style sample for the creator-edit direction (first 16.6 s). */}
      <Composition
        id="CreatorSample"
        component={CreatorSample}
        durationInFrames={Math.round(SAMPLE_SECONDS * 30)}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
