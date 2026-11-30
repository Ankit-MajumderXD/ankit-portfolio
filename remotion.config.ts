// Remotion CLI/Studio settings only. The website (Vite) never reads this file.
import { Config } from "@remotion/cli/config";

// Video media (e.g. the narration WAV) lives in its own git-ignored folder,
// so nothing is added to the website's public/ folder or its deployed build.
Config.setPublicDir("out/remotion-public");
