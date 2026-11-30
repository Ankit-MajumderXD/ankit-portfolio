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

      {/* Last case study: previous project, then the "back to portfolio" card. */}
      <CaseStudyNavigation
        currentId="campus-fish"
        endLabel="Back to Portfolio"
        endTitle="Explore More Projects"
        endDescription="Continue exploring AI-powered products, intelligent systems and modern digital experiences built to solve meaningful real-world problems."
        endCta="Back to Portfolio"
      />
    </>
  );
}
