import { ArrowUpRight, Trophy } from "lucide-react";
import { getProject } from "../../data/caseStudies";
import CaseStudyHero from "../case-study/CaseStudyHero";
import ButtonLink from "../ui/ButtonLink";
import { AWARD, REPO_URL, TEAMMATE } from "./constants";

export default function Hero() {
  const cover = getProject("campus-fish")?.image;

  return (
    <CaseStudyHero
      projectId="campus-fish"
      eyebrow={`${AWARD.place} Place · ${AWARD.event}`}
      title="CAMPUS FISH"
      subtitle="Your academic world. One intelligence platform."
      description={
        <>
          <p>
            An AI agent that reads university and college notice pages,
            understands what each circular actually means, and messages the
            student on Telegram when it affects their branch, semester and
            scheme: exam timetables, fee deadlines, revaluation windows,
            results, scholarships and internships.
          </p>
          <p className="mt-5 text-base text-fg-subtle md:text-lg">
            Built with {TEAMMATE} on the TinyFish browser agent.
          </p>
        </>
      }
      actions={
        <>
          {/* External: the project's repository. */}
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-control bg-fg px-6 text-[0.9375rem] font-medium text-canvas transition-colors duration-200 hover:bg-fg/85"
          >
            View on GitHub
            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          {/* In-page jump through ScrollManager (router state). */}
          <ButtonLink to="." state={{ scrollTo: "architecture" }} variant="secondary">
            Explore Architecture
          </ButtonLink>
        </>
      }
      media={
        cover && (
          <figure className="relative">
            <div className="aspect-[16/10] overflow-hidden rounded-panel border border-line bg-surface-2 lg:aspect-[900/1274]">
              <img
                src={cover}
                alt="Campus Fish hackathon poster: an autonomous academic intelligence platform, by Ankit and Munazir, powered by TinyFish"
                width={900}
                height={1274}
                decoding="async"
                fetchPriority="high"
                className="h-full w-full object-cover object-top"
              />
            </div>
            {/* Award badge pinned to the poster. */}
            <div className="absolute -left-3 bottom-12 flex items-center gap-3 lg:bottom-auto lg:top-6 rounded-full border border-line bg-surface/95 py-2 pl-2 pr-4 shadow-card backdrop-blur sm:-left-5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-project text-canvas">
                <Trophy aria-hidden="true" className="h-4.5 w-4.5" strokeWidth={2} />
              </span>
              <span className="leading-tight">
                <span className="block font-mono text-[0.625rem] uppercase tracking-[0.16em] text-fg-subtle">
                  Winner
                </span>
                <span className="block text-sm font-semibold text-fg">
                  {AWARD.place} of {AWARD.builders} builders
                </span>
              </span>
            </div>
            <figcaption className="mt-3 font-mono text-xs text-fg-subtle">Team poster · Ankit &amp; Munazir</figcaption>
          </figure>
        )
      }
    />
  );
}
