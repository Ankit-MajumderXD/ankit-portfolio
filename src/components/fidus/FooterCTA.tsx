import CaseStudyCTA from "../case-study/CaseStudyCTA";
import CaseStudyNavigation from "../case-study/CaseStudyNavigation";

export default function FooterCTA() {
  return (
    <>
      {/* id="footer": target of the hero's "Connect" button. */}
      <CaseStudyCTA
        id="footer"
        eyebrow="Thank You"
        title={
          <>
            Building the future of healthcare <em className="text-fg-muted">with AI.</em>
          </>
        }
        linkLabels={{ GitHub: "View GitHub" }}
      >
        <p>
          Fidus explores how Artificial Intelligence can simplify healthcare
          journeys by connecting patients, healthcare professionals and
          intelligent digital services into one modern ecosystem.
        </p>
      </CaseStudyCTA>

      {/* Previous project, then on to Campus Fish (the last case study). */}
      <CaseStudyNavigation
        currentId="fidus"
        nextLabel="Continue Exploring"
        nextDescription="Explore the hackathon-winning AI agent that reads university notices and alerts students when a circular applies to them."
        nextCta="Next Case Study"
      />
    </>
  );
}
