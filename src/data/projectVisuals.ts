// Presentation-only details per project id: dimensions are the cover image
// sizes; focus picks the crop. Shared by the Frosted Folder and the index.
export const PROJECT_VISUALS: Record<string, { width: number; height: number; focus: string }> = {
  chora: { width: 720, height: 1286, focus: "50% 40%" },
  "astro-rescue-ai": { width: 900, height: 1600, focus: "50% 45%" },
  "miro-fish": { width: 600, height: 1071, focus: "50% 40%" },
  fidus: { width: 800, height: 1000, focus: "45% 50%" },
  // Poster: keep the "Campus Fish" title in frame.
  "campus-fish": { width: 900, height: 1274, focus: "50% 22%" },
  // Poster: keep the "PEHCHAAN" title and the face in frame.
  pehchaan: { width: 900, height: 1320, focus: "50% 6%" },
};
