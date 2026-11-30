import { useEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import FloatingPortrait from "./FloatingPortrait";

/* Portfolio hero: a stacked, oversized name that blurs in letter by letter, with
   the portrait as a pill floating over its centre, a tagline and a scroll cue.

   Adapted from the "portfolio-hero" component. Its own fixed header, menu and
   theme toggle are left out: the site's Navbar and ThemeProvider already do
   that, and the original forced dark mode on <html>. Colours and fonts come
   from the site's tokens instead of hard-coded values. */

// #region BlurText
type BlurTextProps = {
  text: string;
  /** Stagger between segments, in ms. */
  delay?: number;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  className?: string;
  style?: CSSProperties;
};

/** Text that fades in from a blur, segment by segment, once it is on screen.
    The split-up segments are hidden from screen readers, which get the plain
    text instead. Reduced motion shows the text straight away. */
export function BlurText({
  text,
  delay = 50,
  animateBy = "words",
  direction = "top",
  className = "",
  style,
}: BlurTextProps) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const segments = useMemo(
    () => (animateBy === "words" ? text.split(" ") : text.split("")),
    [text, animateBy],
  );
  const shown = inView || reduceMotion;
  const offset = direction === "top" ? "-20px" : "20px";

  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      <span className="sr-only">{text}</span>
      {segments.map((segment, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{
            display: "inline-block",
            filter: shown ? "blur(0px)" : "blur(10px)",
            opacity: shown ? 1 : 0,
            transform: shown ? "translateY(0)" : `translateY(${offset})`,
            transition: reduceMotion
              ? "none"
              : `opacity .5s ease-out ${i * delay}ms, filter .5s ease-out ${i * delay}ms, transform .5s ease-out ${i * delay}ms`,
          }}
        >
          {segment}
          {animateBy === "words" && i < segments.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
// #endregion

type PortfolioHeroProps = {
  /** The enclosing section: its scroll progress turns the portrait. */
  sectionRef: RefObject<HTMLElement | null>;
  firstName: string;
  lastName: string;
  portraitSrc: string;
  portraitAlt: string;
  portraitWidth: number;
  portraitHeight: number;
  /** CSS object-position for the pill crop. */
  portraitFocus?: string;
  tagline: string;
  /** Section id the scroll cue jumps to. */
  scrollTo: string;
  scrollLabel: string;
};

export default function PortfolioHero({
  sectionRef,
  firstName,
  lastName,
  portraitSrc,
  portraitAlt,
  portraitWidth,
  portraitHeight,
  portraitFocus = "50% 25%",
  tagline,
  scrollTo,
  scrollLabel,
}: PortfolioHeroProps) {
  const nameClass = "block whitespace-nowrap justify-center";

  return (
    <div className="container-page relative flex min-h-[80svh] flex-col pb-2 pt-28 md:min-h-[100svh] md:pb-4 md:pt-32">
      <div className="flex flex-1 items-center justify-center py-8">
        {/* The name's font size sets the em, so the pill scales with it. */}
        <div className="relative text-center text-[clamp(3.5rem,19vw,13rem)]">
          <h1 id="hero-title" className="font-mono font-bold uppercase leading-[0.78] tracking-tighter text-accent">
            <BlurText text={firstName} animateBy="letters" delay={100} className={nameClass} />{" "}
            <BlurText text={lastName} animateBy="letters" delay={100} className={nameClass} />
          </h1>

          {/* Portrait pill over the centre of the name. */}
          <div className="absolute left-1/2 top-1/2 z-10 w-[0.62em] -translate-x-1/2 -translate-y-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <FloatingPortrait sectionRef={sectionRef} radiusClassName="rounded-full" floorShadow={false}>
                <div className="h-[1.05em] overflow-hidden rounded-full bg-surface-2 shadow-[0_2px_4px_rgb(0_0_0/0.08),0_28px_56px_-18px_rgb(0_0_0/0.45)] ring-1 ring-line transition-transform duration-500 ease-out-soft hover:scale-[1.06]">
                  {/* Largest above-the-fold image: fetch it first. */}
                  <img
                    src={portraitSrc}
                    alt={portraitAlt}
                    width={portraitWidth}
                    height={portraitHeight}
                    fetchPriority="high"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: portraitFocus }}
                  />
                </div>
              </FloatingPortrait>
            </motion.div>
          </div>
        </div>
      </div>

      <p className="flex justify-center px-2 text-center">
        <BlurText
          text={tagline}
          delay={120}
          className="justify-center text-[15px] text-fg-muted sm:text-lg md:text-xl"
        />
      </p>

      <Link
        to="/"
        state={{ scrollTo }}
        aria-label={scrollLabel}
        className="mx-auto mt-6 flex h-11 w-11 items-center justify-center rounded-full text-fg-subtle transition-colors duration-300 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:mt-8"
      >
        <ChevronDown aria-hidden="true" className="h-6 w-6 md:h-7 md:w-7" strokeWidth={1.75} />
      </Link>
    </div>
  );
}
