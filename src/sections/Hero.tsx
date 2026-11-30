import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import portrait from "../assets/profile-portrait.webp";
import BackgroundPaths from "../components/ui/background-paths";
import ButtonLink from "../components/ui/ButtonLink";
import PortfolioHero from "../components/ui/portfolio-hero";

const EASE = [0.22, 1, 0.36, 1] as const;

// Small upward fade as it scrolls into view; MotionConfig drops the movement
// for reduced motion.
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 0.6, delay, ease: EASE },
});

// Facts taken from the About and Journey sections.
const FACTS = [
  { label: "Studying", value: "B.Tech CSE (AI & ML)" },
  { label: "Based in", value: "Bangalore, India" },
  { label: "Exploring", value: "AI · Product · Modern web · Hackathons" },
];

const timeFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Kolkata",
});

// Live local time in Bangalore: a small, true, human detail.
function LocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15_000);
    return () => window.clearInterval(id);
  }, []);
  return <time dateTime={now.toISOString()}>{timeFormat.format(now)} IST</time>;
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden"
    >
      {/* Decorative paths, kept clear of the name in the centre and faded at the bottom. */}
      <BackgroundPaths className="[mask-composite:intersect] [mask-image:radial-gradient(ellipse_55%_40%_at_50%_45%,transparent_35%,black_85%),linear-gradient(to_bottom,black_55%,transparent)]" />

      <PortfolioHero
        sectionRef={sectionRef}
        firstName="Ankit"
        lastName="Majumder"
        portraitSrc={portrait}
        portraitAlt="Portrait of Ankit Majumder"
        portraitWidth={800}
        portraitHeight={1202}
        tagline="AI Engineer · Builder · Problem Solver"
        scrollTo="intro"
        scrollLabel="Scroll to introduction"
      />

      <div id="intro" className="container-page pb-16 pt-24 md:pb-20 md:pt-28">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
          <motion.p
            {...rise(0)}
            className="max-w-[36rem] text-lg leading-relaxed text-fg-muted md:text-xl md:leading-relaxed lg:col-span-7"
          >
            A B.Tech Computer Science &amp; Engineering (AI&nbsp;&amp;&nbsp;ML)
            student building{" "}
            <span className="whitespace-nowrap text-accent">AI-powered products</span>,
            intuitive web experiences and technology that solves meaningful{" "}
            <span className="whitespace-nowrap">real-world</span> problems.
          </motion.p>

          <motion.div
            {...rise(0.08)}
            className="flex flex-wrap items-center gap-x-3 gap-y-4 lg:col-span-5 lg:justify-end"
          >
            <ButtonLink to="/" state={{ scrollTo: "projects" }} variant="primary">
              View projects
              <ArrowDownRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </ButtonLink>
            <ButtonLink to="/" state={{ scrollTo: "contact" }} variant="secondary">
              Contact
            </ButtonLink>
            <ButtonLink
              to="/"
              state={{ scrollTo: "about" }}
              variant="ghost"
              className="sm:ml-2"
            >
              About me
            </ButtonLink>
          </motion.div>
        </div>

        <motion.dl
          {...rise(0.16)}
          className="mt-16 grid grid-cols-2 gap-6 border-t border-line pt-6 md:mt-20 md:grid-cols-4"
        >
          {FACTS.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono text-eyebrow uppercase text-fg-subtle">
                {fact.label}
              </dt>
              <dd className="mt-2 text-[0.9375rem] text-fg">{fact.value}</dd>
            </div>
          ))}
          <div>
            <dt className="font-mono text-eyebrow uppercase text-fg-subtle">Local time</dt>
            <dd className="mt-2 flex items-center gap-2 font-mono text-[0.9375rem] text-fg">
              <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
              <LocalTime />
            </dd>
          </div>
        </motion.dl>
      </div>
    </section>
  );
}
