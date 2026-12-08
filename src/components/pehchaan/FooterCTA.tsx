import CaseStudyCTA from "../case-study/CaseStudyCTA";
import CaseStudyNavigation from "../case-study/CaseStudyNavigation";
import { LIVE_URL, REPO_URL } from "./constants";

export default function FooterCTA() {
  return (
    <>
      <CaseStudyCTA
        id="footer"
        eyebrow="Thank You"
        title={
          <>
            Scammers win by isolating people.{" "}
            <em className="text-fg-muted">Pehchaan breaks the isolation.</em>
          </>
        }
        projectLinks={[
          { label: "Open the live demo", href: LIVE_URL },
          { label: "View the Pehchaan repository", href: REPO_URL },
        ]}
        linkLabels={{ GitHub: "View GitHub" }}
      >
        <p>
          Every warning in Pehchaan ends with someone to call: a trusted
          person, or the 1930 helpline. Spotting the pressure, checking the
          person and reaching help, all in the moment it matters.
        </p>
      </CaseStudyCTA>

      {/* Last case study: previous project, then the "back to portfolio" card. */}
      <CaseStudyNavigation
        currentId="pehchaan"
        endLabel="Back to Portfolio"
        endTitle="Explore More Projects"
        endDescription="Continue exploring AI-powered products, intelligent systems and modern digital experiences built to solve meaningful real-world problems."
        endCta="Back to Portfolio"
      />
    </>
  );
}
