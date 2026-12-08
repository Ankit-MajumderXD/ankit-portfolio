// Tracks for the floating music player, served from public/music/.
// All are royalty-free instrumentals from Mixkit under the Mixkit Stock Music
// Free License, which permits use and public performance on websites;
// attribution is not required but is given anyway (see public/music/ATTRIBUTION.md).
// A missing file shows "Track unavailable" in the player rather than breaking
// anything.
export type Track = {
  title: string;
  artist: string;
  src: string;
  /** Length in seconds, shown before the file has loaded (nothing preloads). */
  duration: number;
  /** Two colours for the generated cover art. */
  palette: [string, string];
  /** Where the track comes from, shown as a small credit in the player. */
  source: { name: string; url: string };
  license: { name: string; url: string };
};

const MIXKIT = { name: "Mixkit", url: "https://mixkit.co/free-stock-music/" };
const MIXKIT_MUSIC_LICENSE = {
  name: "Mixkit Stock Music Free License",
  url: "https://mixkit.co/license/#musicFree",
};

export const PLAYLIST: Track[] = [
  {
    // Calm classical: soft, reflective piano (Mixkit tags). First, so the player
    // opens on something gentle.
    title: "Classical 6",
    artist: "Jonny S.",
    src: "/music/classical-6-jonny-s.mp3",
    duration: 110,
    palette: ["#e8dcc4", "#8fb8c9"], // warm ivory into a soft dusk blue
    source: MIXKIT,
    license: MIXKIT_MUSIC_LICENSE,
  },
  {
    // Cinematic electronic: trailer-style breakbeat with a driving build.
    title: "Games Music",
    artist: "Grigoriy Nuzhny",
    src: "/music/games-music-grigoriy-nuzhny.mp3",
    duration: 118,
    palette: ["#c6f135", "#06b6d4"], // acid lime into cyan
    source: MIXKIT,
    license: MIXKIT_MUSIC_LICENSE,
  },
  {
    // Fantasy orchestral: warm strings and piano, uplifting.
    title: "Dreaming Big",
    artist: "Ahjay Stelino",
    src: "/music/dreaming-big-ahjay-stelino.mp3",
    duration: 110,
    palette: ["#a78bfa", "#f59e0b"], // violet into warm amber
    source: MIXKIT,
    license: MIXKIT_MUSIC_LICENSE,
  },
];
