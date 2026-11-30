import CaseStudySection from "../case-study/CaseStudySection";
import ProcessSteps from "../case-study/ProcessSteps";

// "A day with CampusFish", from the README: an illustrative timeline.
const day = [
  { label: "09:00", title: "A notice goes up", description: "VTU posts a revised academic calendar." },
  { label: "09:02", title: "The change is noticed", description: "Campus Fish notices the page changed." },
  { label: "09:03", title: "Read and classified", description: "The agent opens it, reads it and classifies it." },
  { label: "09:03", title: "Does it apply?", description: "It checks: does this affect CSE-AIML, semester 7, 2022 scheme?" },
  { label: "09:04", title: "The phone buzzes", description: "Summary, deadline and a link to the PDF, on Telegram." },
  { label: "09:04", title: "The student acts", description: "Two days before the WhatsApp group." },
];

export default function Workflow() {
  return (
    <CaseStudySection
      index="06"
      eyebrow="A Day With Campus Fish"
      title={
        <>
          Four minutes from{" "}
          <em className="block text-fg-muted">portal to pocket.</em>
        </>
      }
      intro={
        <p>
          The demo persona is a VTU student: CSE-AIML, 7th semester, 2022
          scheme. Point it at another portal and it works the same way.
        </p>
      }
    >
      <ProcessSteps steps={day} perRow={3} />
    </CaseStudySection>
  );
}
