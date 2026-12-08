import { ArrowUpRight, Trophy } from "lucide-react";
import { getProject } from "../../data/caseStudies";
import CaseStudyHero from "../case-study/CaseStudyHero";
import { AWARD, EVENT, LIVE_URL, REPO_URL } from "./constants";

const EXTERNAL =
  "group inline-flex h-12 items-center justify-center gap-2 rounded-control px-6 text-[0.9375rem] font-medium transition-colors duration-200";

function ExternalButton({ href, children, primary }: { href: string; children: string; primary?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${EXTERNAL} ${
        primary ? "bg-fg text-canvas hover:bg-fg/85" : "border border-line-strong text-fg hover:border-fg/40 hover:bg-surface-2"
      }`}
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function Hero() {
  const cover = getProject("pehchaan")?.image;

  return (
    <CaseStudyHero
      projectId="pehchaan"
      eyebrow={`${AWARD.codeRank} in Code · ${AWARD.overallRank} Overall · ${EVENT}`}
      title="PEHCHAAN"
      subtitle={
        <>
          AI can clone a voice. <span className="text-project">It can't clone a secret.</span>
        </>
      }
      description={
        <>
          <p>
            A scam-safety companion for the moment a suspicious call is
            happening. Pehchaan helps people recognise the pressure tactics
            behind voice-clone and impersonation scams, verify who is really
            calling, and know exactly what to do next, before any money or
            personal details are lost.
          </p>
          <p className="mt-5 text-base text-fg-subtle md:text-lg">
            Works in the browser on the phone people already have: no account,
            no app install. Built for {EVENT} (Hack2Skill, Google for Developers).
          </p>
        </>
      }
      actions={
        <>
          <ExternalButton href={LIVE_URL} primary>
            Open Live Demo
          </ExternalButton>
          <ExternalButton href={REPO_URL}>View on GitHub</ExternalButton>
        </>
      }
      media={
        cover && (
          <figure className="relative">
            <div className="aspect-[16/10] overflow-hidden rounded-panel border border-line bg-surface-2 lg:aspect-[900/1320]">
              <img
                src={cover}
                alt="Pehchaan hackathon poster: the PEHCHAAN title over a woman held by red telephone handsets, labelled with the six scam signals from pretext to the ask, a Pehchaan code check reading “No match. Do not pay.”, and the line “AI can clone a voice. It can't clone a secret.”"
                width={900}
                height={1320}
                decoding="async"
                fetchPriority="high"
                className="h-full w-full object-cover object-top"
              />
            </div>
            {/* Award badge pinned to the poster: low, clear of the PEHCHAAN
                title and the face (on large screens it sits on the poster's
                dark footer band). */}
            <div className="absolute -left-3 bottom-4 flex items-center gap-3 rounded-full border border-line bg-surface/95 py-2 pl-2 pr-4 shadow-card backdrop-blur sm:-left-5 lg:bottom-6">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-red-600 text-white">
                <Trophy aria-hidden="true" className="h-4.5 w-4.5" strokeWidth={2} />
              </span>
              <span className="leading-tight">
                <span className="block font-mono text-[0.625rem] uppercase tracking-[0.16em] text-fg-subtle">
                  Award · {AWARD.participants} participants
                </span>
                <span className="block text-sm font-semibold text-fg">
                  {AWARD.codeRank} in Code · {AWARD.overallRank} Overall
                </span>
              </span>
            </div>
            <figcaption className="mt-3 font-mono text-xs text-fg-subtle">Hackathon poster · by Ankit</figcaption>
          </figure>
        )
      }
    />
  );
}
