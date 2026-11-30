// Timings for the Reel, in seconds of the Mirna narration (130.35 s).
// Phrase and scene boundaries come from the natural pauses detected in
// out/voiceover/narration-mirna/intro-en-mirna.wav. Fine-tune by ear in Studio.

export const scenes = {
  mirna: [0, 7.05],
  identity: [7.05, 16.24],
  curiosity: [16.24, 28.45],
  interests: [28.45, 41.33],
  systems: [41.33, 53.48],
  work: [53.48, 57.02],
  chora: [57.02, 62.14],
  astro: [62.14, 70.98],
  miro: [70.98, 77.8],
  fidus: [77.8, 84.54],
  community: [84.54, 89.2],
  roles: [89.2, 104.68],
  ambition: [104.68, 112.17],
  connect: [112.17, 118.7],
  thanks: [118.7, 123.61],
  end: [123.61, 131.35],
} as const satisfies Record<string, readonly [number, number]>;

export const chapters = [
  { from: 0, label: "Introduction" },
  { from: 7.05, label: "The creator" },
  { from: 16.24, label: "Curiosity" },
  { from: 53.48, label: "Selected work" },
  { from: 84.54, label: "Community" },
  { from: 104.68, label: "Ambition" },
  { from: 112.17, label: "Connect" },
] as const;

type Cue = {
  readonly start: number;
  readonly end: number;
  readonly text: string;
  /** Not burned in because the scene sets this line as large type. */
  readonly hidden?: boolean;
};

// Caption text uses the correct visual spellings (Chõra, EPCET); only the
// text sent to the voice used "Chora" and "E. P. C. E. T.".
const cues: readonly Cue[] = [
  { start: 0.03, end: 2.8, text: "Hi, I'm Mirna, Ankit's virtual assistant." },
  { start: 3.17, end: 6.78, text: "And today, I'm here to introduce you to my creator — Ankit." },
  { start: 7.33, end: 10.06, text: "He's a second-year Computer Science and Engineering student," },
  { start: 10.42, end: 13.44, text: "specialising in Artificial Intelligence and Machine Learning" },
  { start: 13.79, end: 15.96, text: "at EPCET, Bengaluru." },
  { start: 16.52, end: 19.53, text: "But for Ankit, technology isn't limited to one domain." },
  { start: 19.81, end: 22.4, text: "He's constantly exploring emerging technologies," },
  { start: 22.63, end: 24.19, text: "experimenting with new ideas," },
  { start: 24.19, end: 26.44, text: "and understanding how intelligent systems" },
  { start: 26.44, end: 28.16, text: "can solve real-world challenges." },
  { start: 28.74, end: 32.16, text: "His interests span Artificial Intelligence, Machine Learning," },
  { start: 32.6, end: 35.08, text: "Retrieval-Augmented Generation, or RAG," },
  { start: 35.43, end: 38.18, text: "agentic AI, multimodal intelligence," },
  { start: 38.56, end: 41.05, text: "computer vision, and intelligent automation." },
  { start: 41.62, end: 44.71, text: "He's particularly fascinated by how large language models," },
  { start: 44.99, end: 47.38, text: "vector databases, semantic search," },
  { start: 47.63, end: 50.05, text: "and autonomous AI agents can work together" },
  { start: 50.05, end: 53.14, text: "to build more context-aware and capable applications." },
  { start: 53.82, end: 56.7, text: "And these interests translate into some exciting ideas." },
  { start: 57.35, end: 59.45, text: "Chõra explores predictive mission control" },
  { start: 59.45, end: 61.9, text: "and intelligent systems for deep-sea exploration." },
  { start: 62.39, end: 65.35, text: "Astro Rescue AI, currently in development," },
  { start: 65.68, end: 67.72, text: "investigates computer vision techniques" },
  { start: 67.72, end: 70.74, text: "for satellite-rescue scenarios and safer space operations." },
  { start: 71.23, end: 73.23, text: "Miro Fish is a research prototype" },
  { start: 73.23, end: 75.47, text: "exploring digital information systems" },
  { start: 75.47, end: 77.53, text: "that connect students and farmers." },
  { start: 78.07, end: 80.57, text: "And Fidus is a healthcare platform in development," },
  { start: 80.97, end: 84.28, text: "focused on connecting patients with verified doctors." },
  { start: 84.8, end: 88.94, text: "Beyond technology, Ankit actively contributes to student communities." },
  { start: 89.47, end: 92.72, text: "He's the Chief Technical Leader of the AWS Student Builder Group" },
  { start: 93.1, end: 95.55, text: "and Vice President of the Student Community" },
  { start: 96.03, end: 97.01, text: "at EPCET." },
  { start: 97.45, end: 99.59, text: "He's also a HackerRank Campus Crew member," },
  { start: 99.94, end: 102.36, text: "a 2026 Google Student Ambassador," },
  { start: 102.72, end: 104.42, text: "and an Unstop Campus Champion." },
  { start: 104.95, end: 107.76, text: "His bigger ambition? To become an AI engineer," },
  { start: 108.02, end: 109.83, text: "explore the boundaries of technology," },
  { start: 110.09, end: 111.94, text: "and eventually build something of his own." },
  { start: 112.41, end: 114.05, text: "And if you'd like to connect with Ankit," },
  { start: 114.45, end: 117.07, text: "collaborate on ideas, or simply follow his journey," },
  { start: 117.35, end: 118.42, text: "feel free to reach out." },
  { start: 118.98, end: 120.74, text: "And if you're already part of his journey —" },
  { start: 121.17, end: 123.37, text: "thank you for being here and supporting him." },
  { start: 123.86, end: 126.55, text: "I'm Mirna, and that's my creator, Ankit." },
  { start: 126.96, end: 127.63, text: "See you around." },
  { start: 128.13, end: 130.3, text: "Let's build something meaningful, together!", hidden: true },
];

/** Each cue stays up briefly after its phrase ends, but never overlaps the next. */
export const captions = cues.map((cue, i) => {
  const next = cues[i + 1];
  const holdUntil = Math.min(cue.end + 0.4, next ? next.start - 0.02 : cue.end + 0.4);
  return { ...cue, holdUntil };
});
