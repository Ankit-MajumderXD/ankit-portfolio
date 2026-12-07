import { useEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import { Link } from "react-router-dom";
import FloatingPortrait from "./FloatingPortrait";
import { CardHoverReveal, CardHoverRevealContent, CardHoverRevealMain } from "./reveal-on-hover";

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

// #region Code name
const CODE_NAME = "ROGUEFISTA";
/** How long one portrait click owns the reveal: the card's 500 ms slide and
    the code name's ~550 ms decrypt. */
const TOGGLE_LOCK_MS = 600;
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*/<>";

/** The code name "decrypts": letters cycle through random glyphs and lock in
    left to right each time the card opens. Static under reduced motion. */
function ScrambleText({ text, active }: { text: string; active: boolean }) {
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(text);

  useEffect(() => {
    if (!active || reduceMotion) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = now - start;
      const locked = Math.floor(t / 55);
      setShown(
        Array.from(text, (ch, i) =>
          i < locked ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        ).join(""),
      );
      if (locked < text.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, reduceMotion, text]);

  return (
    <span aria-label={text}>
      <span aria-hidden="true">{active && !reduceMotion ? shown : text}</span>
    </span>
  );
}

const FILE = [
  { label: "Base", value: "Bangalore, IN" },
  { label: "Class", value: "AI × Product" },
  { label: "Active since", value: "2025" },
  { label: "Weakness", value: "One more feature" },
];

/** The dossier that slides up under the portrait when it is tapped. */
function CodeNameCard({ id, open, onClose }: { id: string; open: boolean; onClose: () => void }) {
  return (
    // Under the portrait on phones and tablets; beside it on large screens,
    // where the portrait is tall enough that a card underneath would fall
    // below the fold.
    <div
      className={`absolute left-1/2 top-full z-20 mt-4 w-[min(20rem,88vw)] -translate-x-1/2 sm:mt-6 lg:left-full lg:top-1/2 lg:mt-0 lg:ml-10 lg:-translate-y-1/2 lg:translate-x-0 ${open ? "" : "pointer-events-none"}`}
    >
      <CardHoverRevealContent
        id={id}
        role="dialog"
        aria-label="Code name"
        className="relative inset-auto space-y-4 rounded-2xl bg-surface/85 p-5 text-left text-fg shadow-card ring-1 ring-line"
      >
        <div className="flex items-center justify-between font-mono text-[0.625rem] uppercase leading-none tracking-[0.18em] text-fg-subtle">
          <span>File 07 · Classified</span>
          <span className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-accent">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-solid opacity-70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-accent-solid" />
              </span>
              Active
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close code name"
              className="-m-2 rounded-full p-2 text-fg-subtle transition-colors hover:text-fg focus-visible:outline-2 focus-visible:outline-accent"
            >
              <X aria-hidden="true" className="size-3.5" />
            </button>
          </span>
        </div>

        <div className="space-y-1">
          <p className="font-mono text-[0.6875rem] uppercase leading-none tracking-[0.16em] text-fg-muted">Code name</p>
          <p className="font-mono text-[1.75rem] font-bold leading-none tracking-tight text-accent">
            <ScrambleText text={CODE_NAME} active={open} />
          </p>
        </div>

        <p className="text-sm leading-relaxed text-fg-muted">
          Ships at midnight, debugs at dawn. Turns half-formed ideas into working
          AI products: fast, a little reckless, always curious. Last seen
          somewhere between a prototype and production.
        </p>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 border-t border-line pt-3">
          {FILE.map((f) => (
            <div key={f.label}>
              <dt className="font-mono text-[0.5625rem] uppercase leading-none tracking-[0.16em] text-fg-subtle">{f.label}</dt>
              <dd className="mt-1 text-[0.8125rem] leading-tight text-fg">{f.value}</dd>
            </div>
          ))}
        </dl>

      </CardHoverRevealContent>
    </div>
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
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false);
  const revealRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cardId = "hero-code-name";

  const toggle = (next: boolean) => {
    setOpen(next);
    if (next) setSeen(true);
  };

  // One toggle per intentional click: while the card is still sliding in or
  // out (and the code name decrypting), further clicks are ignored rather
  // than restarting it. Covers double-clicks and rapid taps.
  const reduceMotion = useReducedMotion();
  const busyUntil = useRef(0);
  const onPortraitClick = () => {
    const now = performance.now();
    if (now < busyUntil.current) return;
    busyUntil.current = now + TOGGLE_LOCK_MS;
    toggle(!open);
  };

  // Close on a tap outside the portrait and card, or on Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!revealRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="container-page relative flex min-h-[80svh] flex-col pb-2 pt-28 md:min-h-[100svh] md:pb-4 md:pt-32">
      <div className="flex flex-1 items-center justify-center py-8">
        {/* The name's font size sets the em, so the pill scales with it. */}
        <div className="relative text-center text-[clamp(3.5rem,19vw,13rem)]">
          <h1 id="hero-title" className="font-mono font-bold uppercase leading-[0.78] tracking-tighter text-accent">
            <BlurText text={firstName} animateBy="letters" delay={100} className={nameClass} />{" "}
            <BlurText text={lastName} animateBy="letters" delay={100} className={nameClass} />
          </h1>

          {/* Portrait pill over the centre of the name. Tapping it reveals
              the code-name card underneath (tap again, tap outside or Esc to
              close). */}
          <CardHoverReveal
            ref={revealRef}
            open={open}
            onOpenChange={toggle}
            revealOnHover={false}
            className="absolute left-1/2 top-1/2 z-10 w-[0.72em] -translate-x-1/2 -translate-y-1/2 overflow-visible"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
            {/* All pointer interaction lives on this flat wrapper, outside
                FloatingPortrait's 3D (preserve-3d) layers, which take no pointer
                events. Hit-testing those moving 3D layers was unstable: a
                hovered portrait would hit-test to the float layer behind it,
                lose hover, shrink back and gain it again, every few frames,
                which read as vibration. Hover and press scale this wrapper
                (both are off under reduced motion, and whileHover never fires
                for touch). The button's own keyboard clicks bubble here. */}
            <motion.div
              onClick={onPortraitClick}
              whileHover={reduceMotion ? undefined : { scale: 1.03 }}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
              // Padding (offset by margin, so nothing moves) covers the
              // portrait's idle float, which lifts it up to 10px above its box.
              className="-my-3 cursor-pointer py-3"
            >
              <div className="pointer-events-none">
              <FloatingPortrait sectionRef={sectionRef} radiusClassName="rounded-full" floorShadow={false}>
                <button
                  ref={triggerRef}
                  type="button"
                  aria-expanded={open}
                  aria-controls={cardId}
                  aria-label={open ? "Hide code name" : "Reveal code name"}
                  className={`block h-[1.2em] w-full overflow-hidden rounded-full bg-surface-2 shadow-[0_2px_4px_rgb(0_0_0/0.08),0_28px_56px_-18px_rgb(0_0_0/0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${open ? "ring-2 ring-accent-solid" : "ring-1 ring-line"}`}
                >
                  <CardHoverRevealMain hoverScale={1.08}>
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
                  </CardHoverRevealMain>
                </button>
                {/* Hint that the portrait does something; gone after the first open. */}
                {!seen && (
                  <span aria-hidden="true" className="pointer-events-none absolute right-[6%] top-[8%] flex size-2.5 sm:size-3">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-solid opacity-75 motion-reduce:animate-none" />
                    <span className="relative inline-flex size-full rounded-full bg-accent-solid ring-2 ring-canvas" />
                  </span>
                )}
              </FloatingPortrait>
              </div>
            </motion.div>
            </motion.div>
            <CodeNameCard id={cardId} open={open} onClose={() => setOpen(false)} />
          </CardHoverReveal>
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
