import { Trophy } from "lucide-react";
import CaseStudySection from "../case-study/CaseStudySection";
import StatBand from "../case-study/StatBand";
import { AWARD } from "./constants";

const stats = [
  { value: AWARD.place, label: "Place", description: `Winner of the ${AWARD.event}.` },
  { value: AWARD.builders, label: "Builders competing", description: "Teams and solo builders in the same hackathon." },
  { value: AWARD.prize, label: "Prize", description: "Awarded for first place." },
];

export default function Recognition() {
  return (
    <CaseStudySection
      id="recognition"
      eyebrow="Recognition"
      layout="stacked"
      title={
        <>
          <Trophy aria-hidden="true" className="mb-5 block h-9 w-9 text-project md:h-11 md:w-11" strokeWidth={1.5} />
          First place at the {AWARD.event},{" "}
          <em className="text-fg-muted">among {AWARD.builders} builders.</em>
        </>
      }
    >
      <StatBand stats={stats} accent />
    </CaseStudySection>
  );
}
