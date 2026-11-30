import { AbsoluteFill, Audio, staticFile } from "remotion";
import { Captions, FadeOut, Hud } from "./overlays";
import { Backdrop, Grain, SceneShell } from "./primitives";
import { useReelFonts } from "./hooks";
import { AmbitionScene, CommunityScene, ConnectScene, EndScene, RolesScene, ThanksScene } from "./scenes/closing";
import { CuriosityScene, IdentityScene, InterestsScene, MirnaScene, SystemsScene } from "./scenes/opening";
import { AstroScene, ChoraScene, FidusScene, MiroScene, WorkIntroScene } from "./scenes/work";
import { NARRATION_FILE } from "./theme";
import { scenes } from "./timeline";

const sceneList = [
  [scenes.mirna, MirnaScene],
  [scenes.identity, IdentityScene],
  [scenes.curiosity, CuriosityScene],
  [scenes.interests, InterestsScene],
  [scenes.systems, SystemsScene],
  [scenes.work, WorkIntroScene],
  [scenes.chora, ChoraScene],
  [scenes.astro, AstroScene],
  [scenes.miro, MiroScene],
  [scenes.fidus, FidusScene],
  [scenes.community, CommunityScene],
  [scenes.roles, RolesScene],
  [scenes.ambition, AmbitionScene],
  [scenes.connect, ConnectScene],
  [scenes.thanks, ThanksScene],
  [scenes.end, EndScene],
] as const;

/** Vertical 1080×1920 Instagram Reel introduced by Mirna (voice-only audio). */
export const IntroReel: React.FC = () => {
  useReelFonts();
  return (
    <AbsoluteFill>
      <Audio src={staticFile(NARRATION_FILE)} />
      <Backdrop />
      {sceneList.map(([[from, to], Scene]) => (
        <SceneShell key={from} from={from} to={to}>
          <Scene />
        </SceneShell>
      ))}
      <Captions />
      <Hud />
      <Grain />
      <FadeOut />
    </AbsoluteFill>
  );
};
