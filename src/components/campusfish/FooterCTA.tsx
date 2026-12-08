import CaseStudyCTA from "../case-study/CaseStudyCTA";
import CaseStudyNavigation from "../case-study/CaseStudyNavigation";
import { REPO_URL } from "./constants";

export default function FooterCTA() {
  return (
    <>
      <CaseStudyCTA
        id="footer"
        eyebrow="Thank You"
        title={
          <>
            Because the notice was always there.{" "}
            <em className="text-fg-muted">Now students see it.</em>
          </>
        }
        projectLinks={[{ label: "View the Campus Fish repository", href: REPO_URL }]}
        linkLabels={{ GitHub: "View GitHub" }}
      >
        <p>
          Campus Fish shows how a browser agent, a local language model and a
          careful pipeline can turn scattered official notices into timely,
          personal and trustworthy alerts.
        </p>
      </CaseStudyCTA>

      {/* Previous project, then on to Pehchaan (the last case study). */}
      <CaseStudyNavigation
        currentId="campus-fish"
        nextLabel="Continue Exploring"
        nextDescription="Explore the award-winning scam-safety companion that helps people recognise voice-clone and impersonation scams while the call is happening."
        nextCta="Next Case Study"
      />
    </>
  );
}
