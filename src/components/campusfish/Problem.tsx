import CaseStudySection from "../case-study/CaseStudySection";
import Reveal from "../ui/Reveal";

// From the project README ("The problem").
const columns = [
  {
    title: "Current Situation",
    body: "Every college runs on notices. A circular goes up on a dusty portal, a PDF gets buried three clicks deep, and someone finally forwards it to a WhatsApp group, often after the deadline.",
  },
  {
    title: "Why It Matters",
    body: "Students find out about the exam fee, the revaluation window or the scholarship they were eligible for when it's already too late. The information exists; it's just never theirs, and most notices don't apply to their branch or semester anyway.",
  },
];

export default function Problem() {
  return (
    <CaseStudySection
      index="01"
      eyebrow="The Problem"
      layout="stacked"
      title={
        <>
          The notice was always there.{" "}
          <em className="text-fg-muted">Students just never saw it in time.</em>
        </>
      }
    >
      <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-2">
        {columns.map((column, index) => (
          <Reveal key={column.title} delay={index * 0.06} className="bg-canvas p-6 sm:p-8 md:p-10">
            <p className="font-mono text-eyebrow uppercase text-project">{String(index + 1).padStart(2, "0")}</p>
            <h3 className="mt-4 font-display text-[2rem] leading-tight text-fg">{column.title}</h3>
            <p className="mt-4 text-lg leading-relaxed text-fg-muted">{column.body}</p>
          </Reveal>
        ))}
      </div>
    </CaseStudySection>
  );
}
