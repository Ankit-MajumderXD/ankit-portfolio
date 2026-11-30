import CaseStudySection from "../case-study/CaseStudySection";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";

// From the README ("What CampusFish does").
const capabilities = [
  { title: "Watches", description: "Opens university and college notice pages, paginates through them, and notices when something new appears." },
  { title: "Reads", description: "Opens the circular and its PDF attachments the way a person would. No per-site scraper to break." },
  { title: "Understands", description: "Works out what kind of notice it is, who it applies to (branch, semester, scheme), the real deadline, and the one action the student needs to take." },
  { title: "Personalises", description: "Compares that against the student's profile and preferences. If it doesn't apply to them, it never reaches their phone." },
  { title: "Tells you", description: "Sends a short Telegram message with the deadline and a link to the official document. Nothing is sent twice." },
  { title: "Answers", description: "Questions like “when is my exam fee due?” are answered only from captured official notices, with numbered citations." },
];

// The notice categories the classifier recognises (backend/app/classifier.py).
const categories = [
  "Examinations",
  "Fees & applications",
  "Re-evaluation",
  "Results",
  "Scholarships",
  "Education loans",
  "Internships",
  "Jobs & placements",
  "Competitions",
  "Research programmes",
  "Student welfare",
  "Academic policy",
  "General notices",
];

export default function Solution() {
  return (
    <CaseStudySection
      index="02"
      eyebrow="Solution"
      title={
        <>
          A student who never sleeps,{" "}
          <em className="block text-project">reading every notice for you.</em>
        </>
      }
      intro={
        <p>
          Instead of another notice board to remember to check, Campus Fish
          watches the official sources, reads each circular, and only speaks
          up when something actually applies to the student.
        </p>
      }
    >
      <dl className="border-b border-line">
        {capabilities.map((item, index) => (
          <Reveal key={item.title} delay={Math.min(index, 2) * 0.05}>
            <div className="grid gap-3 border-t border-line py-7 md:grid-cols-12 md:gap-8 md:py-8">
              <dt className="flex items-baseline gap-4 md:col-span-5">
                <span className="font-mono text-xs text-project">{String(index + 1).padStart(2, "0")}</span>
                <span className="font-display text-[1.75rem] leading-tight text-fg">{item.title}</span>
              </dt>
              <dd className="leading-relaxed text-fg-muted md:col-span-7 md:pt-1.5 md:text-lg">{item.description}</dd>
            </div>
          </Reveal>
        ))}
      </dl>

      <Reveal className="mt-14 md:mt-16">
        <Eyebrow>Notice types it recognises · {categories.length}</Eyebrow>
        <ul className="mt-5 flex flex-wrap gap-2">
          {categories.map((category) => (
            <li
              key={category}
              className="rounded-control border border-line-strong bg-surface px-3.5 py-1.5 text-[0.9375rem] text-fg"
            >
              {category}
            </li>
          ))}
        </ul>
      </Reveal>
    </CaseStudySection>
  );
}
