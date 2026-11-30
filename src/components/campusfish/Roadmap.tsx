import CaseStudySection from "../case-study/CaseStudySection";
import RoadmapTimeline from "../case-study/RoadmapTimeline";

// The README's "Next" list.
const roadmap = [
  {
    year: "Next",
    title: "Scheduled push from TinyFish Monitors",
    description: "Feed TinyFish Monitors into the same alert pipeline, so changes are pushed on a schedule.",
  },
  {
    year: "Next",
    title: "More sources, per-institution onboarding",
    description: "More sources per student, and onboarding for each university, college, board or scholarship portal.",
  },
  {
    year: "Next",
    title: "Smarter change comparison",
    description: "Better comparison between revised circulars, reporting what was added, removed and modified.",
  },
];

export default function Roadmap() {
  return (
    <CaseStudySection
      index="09"
      eyebrow="What's Next"
      title={
        <>
          From a hackathon win{" "}
          <em className="block text-fg-muted">to every student's portal.</em>
        </>
      }
    >
      <RoadmapTimeline items={roadmap} />
    </CaseStudySection>
  );
}
