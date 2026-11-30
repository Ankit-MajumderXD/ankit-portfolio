import CaseStudySection from "../case-study/CaseStudySection";
import Reveal from "../ui/Reveal";

// The pipeline from the README ("Under the hood").
const pipeline = [
  "Source URL",
  "Agent + direct read",
  "Deduplicate by content hash",
  "Classify: rules, then LLM",
  "Match profile & eligibility",
  "Store in SQLite",
  "Dashboard & Telegram",
];

const paths = [
  {
    title: "TinyFish browser agent",
    body: "Async runs with structured output return the newest notices as JSON, with a live step trace you can watch. Handles sites that need a real browser.",
  },
  {
    title: "Direct page read",
    body: "A fast fallback for static notice archives: the scan reads the page directly when it can, in seconds, while the agent runs alongside.",
  },
];

export default function Architecture() {
  const last = pipeline.length - 1;

  return (
    <CaseStudySection
      id="architecture"
      index="04"
      eyebrow="Architecture"
      title={
        <>
          From a notice page{" "}
          <em className="block text-fg-muted">to a message on your phone.</em>
        </>
      }
      intro={
        <p>
          One agent, any portal: a URL is the only configuration. The agent
          reads the page like a person, so a redesign or a new institution
          doesn't need new code.
        </p>
      }
    >
      <div className="rounded-panel border border-line bg-surface p-6 sm:p-8 md:p-10">
        <p className="font-mono text-eyebrow uppercase text-fg-subtle">Official source → personalised alert</p>

        <ol className="relative mt-10 grid gap-8 lg:grid-cols-7 lg:gap-4">
          <span aria-hidden="true" className="absolute bottom-3 left-[7px] top-3 w-px bg-line-strong lg:hidden" />
          {pipeline.map((stage, index) => {
            const isEnd = index === 0 || index === last;
            return (
              <li key={stage} className="relative pl-10 lg:pl-0">
                {index < last && (
                  <span aria-hidden="true" className="absolute -right-4 left-6 top-[7px] hidden h-px bg-line-strong lg:block" />
                )}
                <Reveal delay={Math.min(index, 6) * 0.04}>
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 h-[15px] w-[15px] rounded-full border-2 border-project lg:relative lg:block ${
                      isEnd ? "bg-project" : "bg-surface"
                    }`}
                  />
                  <p className="font-mono text-eyebrow uppercase text-fg-subtle lg:mt-5">
                    {String(index + 1).padStart(2, "0")}
                    {index === 0 && <span className="text-project"> · Input</span>}
                    {index === last && <span className="text-project"> · Output</span>}
                  </p>
                  <h3 className={`mt-2 font-display text-[1.5rem] leading-tight lg:text-[1.25rem] ${isEnd ? "text-project" : "text-fg"}`}>
                    {stage}
                  </h3>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>

      {/* The two ways a source is read. */}
      <div className="mt-6 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-2">
        {paths.map((path, index) => (
          <Reveal key={path.title} delay={index * 0.06} className="bg-canvas p-6 sm:p-8">
            <p className="font-mono text-eyebrow uppercase text-project">Read path {String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 text-xl font-semibold text-fg">{path.title}</h3>
            <p className="mt-3 leading-relaxed text-fg-muted">{path.body}</p>
          </Reveal>
        ))}
      </div>
    </CaseStudySection>
  );
}
