import CaseStudySection from "../case-study/CaseStudySection";
import TechSpec, { type TechGroup } from "../case-study/TechSpec";

// From the repository's package.json, next.config.ts and README ("Technology").
const groups: TechGroup[] = [
  { label: "Framework", items: ["Next.js 16 · App Router", "React 19", "TypeScript (strict)", "Tailwind CSS 4"] },
  { label: "Browser APIs", items: ["Web Speech (recognition + read-aloud)", "Web Audio", "getUserMedia", "Web Crypto", "Cache Storage", "localStorage"] },
  { label: "On-device AI", items: ["Whisper · whisper.cpp WebAssembly (Transcribe.js)", "Tesseract.js OCR · English + Hindi"] },
  { label: "Detection", items: ["English, Hinglish + Devanagari Hindi patterns", "Fixed weights + combinations", "Context and negation checks"] },
  { label: "Quality", items: ["Node test runner · 17 test files", "ESLint"] },
  { label: "Delivery", items: ["Vercel (static pages)", "No database, login or backend"] },
];

export default function TechStack() {
  return (
    <CaseStudySection
      index="05"
      eyebrow="Technology Stack"
      title={
        <>
          Everything runs in the browser,{" "}
          <em className="block text-fg-muted">on the phone people already own.</em>
        </>
      }
      intro={
        <p>
          No server processes user data: scoring, code generation and the
          incident summary all run on the device. AI is used where it helps
          and stays local: Whisper transcribes uploaded audio and OCR reads
          screenshots, with models downloaded only when the user asks.
        </p>
      }
    >
      <TechSpec groups={groups} />
    </CaseStudySection>
  );
}
