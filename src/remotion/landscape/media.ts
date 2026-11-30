import { staticFile } from "remotion";
import type { Photo } from "../creator/style";

// The images supplied for the landscape edit (copied from ANKIT_VIDEO_ASSETS).
// No website or previously used images appear in this version.
export const shots = {
  desk: { src: staticFile("landscape/ls-1.jpeg"), w: 736, h: 981 },
  warrior: { src: staticFile("landscape/ls-2.jpeg"), w: 894, h: 1600 },
  code: { src: staticFile("landscape/ls-3.jpeg"), w: 1200, h: 1600 },
  lightFace: { src: staticFile("landscape/ls-4.jpeg"), w: 853, h: 1280 },
  assistant: { src: staticFile("landscape/ls-5.jpeg"), w: 736, h: 1313 },
  halo: { src: staticFile("landscape/ls-6.jpeg"), w: 736, h: 736 },
  veni: { src: staticFile("landscape/ls-7.jpeg"), w: 968, h: 1600 },
  // AI-generated likeness: always shown with the stylised duotone treatment.
  aiAnkit: { src: staticFile("landscape/ls-8.jpeg"), w: 885, h: 1008 },
  logo: { src: staticFile("landscape/ls-9.jpeg"), w: 729, h: 871 },
  communityIcon: { src: staticFile("landscape/ls-10.jpeg"), w: 528, h: 570 },
  doodleStatue: { src: staticFile("landscape/ls-11.jpeg"), w: 736, h: 980 },
  interestsHands: { src: staticFile("landscape/interests-hands.jpeg"), w: 982, h: 1252 },
  mirnaNew: { src: staticFile("landscape/mirna-new.jpeg"), w: 286, h: 512 },
  // Project concept visuals (mood images, not product screenshots).
  projChora: { src: staticFile("landscape/proj-chora.jpeg"), w: 896, h: 1600 },
  projAstro: { src: staticFile("landscape/proj-astro.jpeg"), w: 900, h: 1600 },
  projMiro: { src: staticFile("landscape/proj-miro.jpeg"), w: 816, h: 1456 },
  projFidus: { src: staticFile("landscape/proj-fidus.jpeg"), w: 1200, h: 1500 },
} as const satisfies Record<string, Photo>;

/**
 * Which image represents Mirna (intro and closing). Trying the new teal portrait.
 * To undo, switch back to: { photo: shots.assistant, fx: 0.5, fy: 0.38 }
 */
export const mirna = { photo: shots.mirnaNew, fx: 0.55, fy: 0.36 };
