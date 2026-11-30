import { Check, Minus } from "lucide-react";
import CaseStudySection from "../case-study/CaseStudySection";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";

// The README's "Honest status", unchanged in substance.
const working = [
  "Source watching, paginated capture and deduplication",
  "Agent-driven reading with a fast direct-read path and a live step trace",
  "Classification, deadline and audience extraction (local model + rules)",
  "Personalised Telegram alerts with a “does this apply to me?” filter",
  "Grounded Q&A with citations",
  "Dashboard, Discover, Changes, Eligibility, Research and Profile",
];

const notDone = [
  "No student logins, no form submission, no paying fees: the agent is read-only.",
  "No invented notices, deadlines or eligibility verdicts.",
  "No scraping hacks that break when a college redesigns its site.",
];

export default function Status() {
  return (
    <CaseStudySection
      index="08"
      eyebrow="Honest Status"
      title={
        <>
          A working live demo,{" "}
          <em className="block text-fg-muted">with clear boundaries.</em>
        </>
      }
    >
      <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line lg:grid-cols-12">
        <Reveal className="bg-canvas p-6 sm:p-8 md:p-10 lg:col-span-7">
          <Eyebrow accent>Working today</Eyebrow>
          <ul className="mt-6 space-y-4">
            {working.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-fg">
                <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-project" strokeWidth={2.25} />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.06} className="bg-canvas p-6 sm:p-8 md:p-10 lg:col-span-5">
          <Eyebrow>Deliberately not done</Eyebrow>
          <ul className="mt-6 space-y-4">
            {notDone.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-fg-muted">
                <Minus aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-fg-subtle" strokeWidth={2.25} />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </CaseStudySection>
  );
}
