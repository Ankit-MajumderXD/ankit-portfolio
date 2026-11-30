import CaseStudySection from "../case-study/CaseStudySection";
import TechSpec, { type TechGroup } from "../case-study/TechSpec";

// From the README and the repository's requirements.txt / package.json.
const groups: TechGroup[] = [
  { label: "Web Agent", items: ["TinyFish Agent API", "Async runs", "Structured output", "Live step trace"] },
  { label: "Backend", items: ["Python", "FastAPI", "SQLite", "APScheduler", "httpx"] },
  { label: "Understanding", items: ["Ollama · llama3.2:3b", "Rule-based guardrails", "Claude (optional)"] },
  { label: "Frontend", items: ["Next.js App Router", "React 19", "TypeScript", "Tailwind CSS"] },
  { label: "Alerts", items: ["Telegram Bot API", "Dashboard fallback"] },
];

export default function TechStack() {
  return (
    <CaseStudySection
      index="05"
      eyebrow="Technology Stack"
      title={
        <>
          A browser agent, a local model{" "}
          <em className="block text-fg-muted">and a fast Python core.</em>
        </>
      }
      intro={
        <p>
          Classification runs on a local Ollama model by default, with
          rule-based guardrails for dates and urgency; Claude can be switched
          in through configuration.
        </p>
      }
    >
      <TechSpec groups={groups} />
    </CaseStudySection>
  );
}
