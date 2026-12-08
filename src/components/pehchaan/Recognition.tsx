import { Trophy } from "lucide-react";
import CaseStudySection from "../case-study/CaseStudySection";
import StatBand from "../case-study/StatBand";
import Reveal from "../ui/Reveal";
import { AWARD, EVENT, ORGANISERS } from "./constants";

// Two distinct placements: 2nd in the Code category and 3rd overall.
const stats = [
  { value: AWARD.codeRank, label: "Code category", description: "Second place in the competition's Code category." },
  { value: AWARD.overallRank, label: "Overall", description: "Third place across the whole competition." },
  { value: AWARD.score, label: "Evaluation score", description: "Pehchaan's score in the official evaluation." },
  { value: AWARD.participants, label: "Participants", description: `Builders who took part in ${EVENT}.` },
];

export default function Recognition() {
  return (
    <CaseStudySection
      id="recognition"
      eyebrow="Recognition"
      layout="stacked"
      title={
        <>
          <Trophy aria-hidden="true" className="mb-5 block h-9 w-9 text-red-600 md:h-11 md:w-11 dark:text-red-500" strokeWidth={1.5} />
          {AWARD.codeRank} in the Code category and {AWARD.overallRank} overall at {EVENT},{" "}
          <em className="text-fg-muted">among {AWARD.participants} participants.</em>
        </>
      }
    >
      <StatBand stats={stats} accent />
      <Reveal className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-eyebrow uppercase text-fg-subtle">
        <span>{ORGANISERS}</span>
        <span aria-hidden="true">·</span>
        <span>{AWARD.prizePool} cash prize pool</span>
      </Reveal>
    </CaseStudySection>
  );
}
