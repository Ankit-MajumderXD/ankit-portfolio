import { ArrowUpRight } from "lucide-react";
import landing from "../../assets/case-studies/pehchaan-landing.webp";
import call from "../../assets/case-studies/pehchaan-call.webp";
import family from "../../assets/case-studies/pehchaan-family.webp";
import help from "../../assets/case-studies/pehchaan-help.webp";
import CaseStudySection from "../case-study/CaseStudySection";
import Reveal from "../ui/Reveal";

// Real screenshots of the live deployment (pehchaan-india.vercel.app),
// captured at 1440px wide. The call is one of the app's own simulated demo
// calls; the family code comes from a demo family created for the capture.
type Screen = { src: string; height: number; title: string; path: string; caption: string; alt: string };

const hero: Screen = {
  src: landing,
  height: 1900,
  title: "Home",
  path: "/",
  caption: "“AI can clone a voice. It can't clone a secret.” A calm start: one big “Protect me” button, three yes/no questions, one tap to someone you trust.",
  alt: "Pehchaan home page with the headline “AI can clone a voice. It can't clone a secret.”, a Protect me button and a sage glass orb",
};

const screens: Screen[] = [
  {
    src: call,
    height: 1800,
    title: "Call Coach",
    path: "/call",
    caption: "A simulated Hinglish call: “naya number”, “accident”, “paise bhejo”, “ko mat batana” highlighted as they're spoken, then a very-high-concern warning.",
    alt: "Pehchaan Call Coach after a simulated Hinglish call: the transcript with scam phrases highlighted and a very high concern warning telling the user not to send money",
  },
  {
    src: family,
    height: 1500,
    title: "Pehchaan Code",
    path: "/family",
    caption: "Each paired phone shows its own 6-digit code, renewed every 30 seconds. A caller who can't give it isn't who they claim to be.",
    alt: "Pehchaan Code screen showing a six-digit family code with a countdown to the next code",
  },
  {
    src: help,
    height: 1700,
    title: "Emergency Help",
    path: "/help",
    caption: "If money has already gone: call 1930 now, report at cybercrime.gov.in, then a calm step-by-step checklist.",
    alt: "Pehchaan emergency help page with a Call 1930 now button, a link to cybercrime.gov.in and numbered steps",
  },
];

/** A screenshot in a minimal browser frame, cropped to the top of the page.
    Opens the full screenshot in a new tab. */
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
          <span className="ml-3 truncate font-mono text-[0.6875rem] text-fg-subtle">pehchaan-india.vercel.app{screen.path === "/" ? "" : screen.path}</span>
        </span>
        <span className={`relative block overflow-hidden bg-[#f7f3ea] ${aspect}`}>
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
          One clear message,{" "}
          <em className="block text-fg-muted">one big action, per screen.</em>
        </>
      }
      intro={
        <p>
          Screens from the live app. Designed for people under pressure: large
          text, buttons at least 64px tall, high contrast, no jargon, and every
          warning ends with someone to contact.
        </p>
      }
    >
      <Reveal>
        <Shot screen={hero} aspect="aspect-[1440/900]" />
      </Reveal>
      <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-6">
        {screens.map((screen, index) => (
          <Reveal key={screen.title} delay={index * 0.06}>
            {/* The call screen starts mid-page, at the transcript. */}
            <Shot screen={screen} aspect="aspect-[4/5]" />
          </Reveal>
        ))}
      </div>
    </CaseStudySection>
  );
}
