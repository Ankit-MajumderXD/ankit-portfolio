import { ArrowUpRight } from "lucide-react";
import landing from "../../assets/case-studies/campusfish-landing.webp";
import overview from "../../assets/case-studies/campusfish-overview.webp";
import discover from "../../assets/case-studies/campusfish-discover.webp";
import research from "../../assets/case-studies/campusfish-research.webp";
import CaseStudySection from "../case-study/CaseStudySection";
import Reveal from "../ui/Reveal";

// Real screenshots from the repository (docs/screenshots), 1440px wide.
type Screen = { src: string; height: number; title: string; caption: string; alt: string };

const hero: Screen = {
  src: landing,
  height: 1900,
  title: "Landing",
  caption: "“Your academic world. One intelligence platform.” How it works and what each capability really does, with its status in this build.",
  alt: "Campus Fish landing page with the headline “Your academic world. One intelligence platform.” and a preview of the student dashboard",
};

const screens: Screen[] = [
  {
    src: overview,
    height: 1800,
    title: "Your briefing",
    caption: "A calm briefing, not a wall of notices: what matters, what's due, and why it applies to you.",
    alt: "Campus Fish overview dashboard: notices in the feed, deadlines ahead, notices matching the profile, and notices ranked for the student",
  },
  {
    src: discover,
    height: 1700,
    title: "Discover",
    caption: "Every captured notice in one place, colour-coded by type, filterable, always linked to the original document.",
    alt: "Campus Fish discover feed with category filters and notices from VTU, each linking to the official source",
  },
  {
    src: research,
    height: 1500,
    title: "Research",
    caption: "Watch the agent work: research runs across the sources, what was found, and what failed.",
    alt: "Campus Fish research page showing completed research runs, watched sources and the instruction sent to the TinyFish agent",
  },
];

/** A screenshot in a minimal browser frame, cropped to the top of the page.
    Opens the full-length screenshot in a new tab. */
function Shot({ screen, aspect }: { screen: Screen; aspect: string }) {
  return (
    <figure>
      <a
        href={screen.src}
        target="_blank"
        rel="noopener noreferrer"
        className="group block overflow-hidden rounded-card border border-line bg-surface shadow-card outline-offset-4 transition-colors duration-300 hover:border-line-strong focus-visible:outline-2 focus-visible:outline-accent"
      >
        <span aria-hidden="true" className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
          <span className="ml-3 truncate font-mono text-[0.6875rem] text-fg-subtle">campusfish / {screen.title.toLowerCase()}</span>
        </span>
        <span className={`relative block overflow-hidden bg-white ${aspect}`}>
          <img
            src={screen.src}
            alt={screen.alt}
            width={1440}
            height={screen.height}
            loading="lazy"
            decoding="async"
            className="absolute inset-x-0 top-0 w-full transition-transform duration-700 ease-out-soft group-hover:-translate-y-[4%]"
          />
        </span>
        <span className="sr-only"> (opens the full screenshot in a new tab)</span>
      </a>
      <figcaption className="mt-4 flex items-start justify-between gap-4">
        <span>
          <span className="block font-semibold text-fg">{screen.title}</span>
          <span className="mt-1 block leading-relaxed text-fg-muted">{screen.caption}</span>
        </span>
        <ArrowUpRight aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-fg-subtle" />
      </figcaption>
    </figure>
  );
}

export default function Product() {
  return (
    <CaseStudySection
      id="product"
      index="03"
      eyebrow="Inside the Product"
      title={
        <>
          A briefing, a feed,{" "}
          <em className="block text-fg-muted">and an agent you can watch.</em>
        </>
      }
      intro={
        <p>
          Screens from the working build. Campus Fish doesn't hide the
          magic: open a scan and you can watch the browser agent navigate the
          portal, page through the archive and extract the notices, step by
          step.
        </p>
      }
    >
      <Reveal>
        <Shot screen={hero} aspect="aspect-[1440/900]" />
      </Reveal>
      <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-6">
        {screens.map((screen, index) => (
          <Reveal key={screen.title} delay={index * 0.06}>
            <Shot screen={screen} aspect="aspect-[4/5]" />
          </Reveal>
        ))}
      </div>
    </CaseStudySection>
  );
}
