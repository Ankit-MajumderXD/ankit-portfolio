import CaseStudySection from "../case-study/CaseStudySection";
import Reveal from "../ui/Reveal";

// From the project README ("The problem" and "Who it is for").
const columns = [
  {
    title: "Current Situation",
    body: "Scammers in India clone a relative's voice from a short social-media clip, then call a parent or grandparent pretending to be a son, daughter or grandchild in trouble. The voice sounds right. The caller creates panic, demands secrecy, keeps the victim on the line and pushes for an immediate UPI payment.",
  },
  {
    title: "Why It Matters",
    body: "The people targeted are often scared, rushed and not comfortable with technology: elderly parents and first-time smartphone users. They need help during the call, not after the money has gone, and in the language the scam is actually spoken in: English, Hindi or a mix of both.",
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
          The voice sounds exactly right.{" "}
          <em className="text-fg-muted">The pressure is the giveaway.</em>
        </>
      }
      intro={
        <blockquote className="border-l-2 border-project pl-5 font-display text-[1.5rem] italic leading-snug text-fg md:text-[1.75rem]">
          “Papa, I had an accident. Don’t tell Mummy. Send money on UPI right now.”
          <footer className="mt-3 font-sans text-sm not-italic text-fg-subtle">
            The cloned-relative “family emergency” call Pehchaan focuses on
          </footer>
        </blockquote>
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
