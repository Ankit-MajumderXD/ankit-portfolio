import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";

type Kind = "education" | "building" | "hackathons" | "goal";

const KIND_LABEL: Record<Kind, string> = {
  education: "Education",
  building: "Building",
  hackathons: "Hackathons",
  goal: "Goal",
};

type Milestone = {
  /** Year when known; otherwise a non-date label (never a guessed date). */
  year: string;
  kind: Kind;
  title: string;
  description: string;
};

// Milestones from the original Journey section (degree name corrected). The
// community roles now live in their own band (Community.tsx).
const TIMELINE: Milestone[] = [
  {
    year: "2025",
    kind: "education",
    title: "Started B.Tech CSE (AI & ML)",
    description:
      "Began my journey in Computer Science with a focus on Artificial Intelligence and Machine Learning.",
  },
  {
    year: "2026",
    kind: "building",
    title: "Building AI Products",
    description: "Started working on AI-driven projects focused on solving real-world problems.",
  },
  {
    year: "Now",
    kind: "hackathons",
    title: "Hackathons & Innovation",
    description:
      "Participating in hackathons, learning modern web development, and transforming ideas into products.",
  },
  {
    year: "Future",
    kind: "goal",
    title: "Founder & AI Engineer",
    description: "Building impactful AI products that improve lives through technology.",
  },
];

export default function Journey() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="journey" aria-labelledby="journey-title" className="border-t border-line">
      <div className="container-page py-section">
        <Reveal>
          <SectionHeader
            eyebrow="Journey"
            titleId="journey-title"
            title={
              <>
                Every step <em className="block text-fg-muted">builds the next.</em>
              </>
            }
          />
        </Reveal>

        <ol className="mt-14 grid gap-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-4 lg:gap-0">
          {TIMELINE.map((item, index) => {
            const isGoal = item.kind === "goal";
            return (
              <li key={item.year} className="relative lg:pr-8">
                {/* Rule that draws in, step by step */}
                <div className="relative h-px bg-line">
                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: reduceMotion ? 1 : 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.9, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute inset-0 origin-left ${isGoal ? "bg-[repeating-linear-gradient(90deg,var(--color-fg-subtle)_0_6px,transparent_6px_12px)]" : "bg-fg"}`}
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute -top-[5px] left-0 h-[11px] w-[11px] rounded-full border-2 ${isGoal ? "border-dashed border-fg-subtle bg-canvas" : "border-fg bg-accent-solid"}`}
                  />
                </div>

                <Reveal delay={index * 0.08} className="pt-8">
                  <p className={`font-display text-[clamp(3rem,6vw,5rem)] leading-none ${isGoal ? "text-fg-subtle" : "text-fg"}`}>
                    {item.year}
                  </p>
                  <p className="mt-4 font-mono text-eyebrow uppercase text-fg-subtle">
                    {KIND_LABEL[item.kind]}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold leading-snug text-fg">{item.title}</h3>
                  <p className="mt-3 max-w-[22rem] leading-relaxed text-fg-muted">{item.description}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
