import CaseStudySection from "../case-study/CaseStudySection";
import Reveal from "../ui/Reveal";

// Engineering decisions stated in the README and visible in the code.
const decisions = [
  {
    title: "Read directly, browse when needed",
    description:
      "The scan reads the page directly when it can, in seconds, while the TinyFish agent runs alongside for sites that need a real browser.",
  },
  {
    title: "Deadlines must exist in the source",
    description:
      "An LLM-suggested deadline is rejected unless that date literally appears in the source document.",
  },
  {
    title: "A grace period before alerts",
    description:
      "Alerts wait about 45 seconds so classification can settle before anything is sent, and nothing is sent twice.",
  },
  {
    title: "Unknown stays unknown",
    description:
      "No invented notices, deadlines or eligibility verdicts. If the captured documents don't cover a question, Campus Fish says so.",
  },
];

export default function Decisions() {
  return (
    <CaseStudySection
      index="07"
      eyebrow="Engineering Decisions"
      title={
        <>
          Trust over cleverness:{" "}
          <em className="block text-fg-muted">every alert links to the source.</em>
        </>
      }
      intro={
        <p>
          A missed deadline is bad; a wrong one is worse. The pipeline is
          built so the model can help, but never make things up.
        </p>
      }
    >
      <ol className="grid gap-x-16 gap-y-12 md:grid-cols-2">
        {decisions.map((item, index) => (
          <li key={item.title}>
            <Reveal delay={(index % 2) * 0.06} className="flex gap-6">
              <span aria-hidden="true" className="font-display text-[3.5rem] leading-[0.85] text-project">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="border-l border-line pl-6">
                <h3 className="text-xl font-semibold leading-snug text-fg">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-fg-muted">{item.description}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </CaseStudySection>
  );
}
