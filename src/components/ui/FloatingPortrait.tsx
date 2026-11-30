import { useSyncExternalStore, type ReactNode, type RefObject } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

// Same spring for every scroll-linked value, so they move together.
const SPRING = { stiffness: 120, damping: 26, mass: 0.6 };

// Below lg the portrait is smaller and sits in the text column, so the turn and
// parallax are scaled down to stay a hint rather than a show.
const DESKTOP = { turn: [-6, -38], tilt: [2, 6], drift: 90, shrink: 0.94 };
const MOBILE = { turn: [-3, -16], tilt: [1, 3], drift: 28, shrink: 0.97 };

const DESKTOP_QUERY = "(min-width: 1024px)";
const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const isDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;

type Props = {
  /** The hero section: its scroll progress drives the rotation. */
  sectionRef: RefObject<HTMLElement | null>;
  children: ReactNode;
  /** Corner radius of the card, so the shading is clipped to its shape. */
  radiusClassName?: string;
  /** Soft contact shadow on the "floor" below the card. */
  floorShadow?: boolean;
};

/**
 * Wraps the hero portrait so it reads as a physical card floating in the page:
 * a slow idle float (CSS, compositor only), and a scroll-linked turn around the
 * vertical axis with parallax, finishing as the hero leaves the viewport.
 * No wheel or touch listeners: native scrolling is untouched.
 */
export default function FloatingPortrait({
  sectionRef,
  children,
  radiusClassName = "rounded-panel",
  floorShadow = true,
}: Props) {
  const reduceMotion = useReducedMotion();
  const desktop = useSyncExternalStore(subscribe, isDesktop, () => true);
  const m = desktop ? DESKTOP : MOBILE;

  // 0 when the hero's top is at the viewport top, 1 when its bottom is.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const progress = useSpring(scrollYProgress, SPRING);

  // Restrained turn (about 32° on desktop) by the time the hero has scrolled away.
  const rotateY = useTransform(progress, [0, 1], m.turn);
  const rotateX = useTransform(progress, [0, 1], m.tilt);
  const y = useTransform(progress, [0, 1], [0, m.drift]);
  const scale = useTransform(progress, [0, 1], [1, m.shrink]);
  // Light falls from the left, so turning away darkens the face a little and
  // moves the sheen across it.
  const shade = useTransform(progress, [0, 1], [0, 0.22]);
  const sheenX = useTransform(progress, [0, 1], ["-30%", "60%"]);
  // The contact shadow stretches and fades as the card turns away.
  const shadowScale = useTransform(progress, [0, 1], [1, 0.8]);
  const shadowOpacity = useTransform(progress, [0, 1], [0.55, 0.3]);

  if (reduceMotion) {
    return <div className="relative">{children}</div>;
  }

  return (
    <div className="relative [--float:-5px] [perspective:1100px] lg:[--float:-10px] lg:[perspective:1400px]">
      <motion.div style={{ y }} className="relative">
        {/* Idle float lives on its own layer so it never fights the springs. */}
        <div className="animate-portrait-float [transform-style:preserve-3d]">
          <motion.div
            style={{ rotateY, rotateX, scale }}
            className="relative [transform-style:preserve-3d] will-change-transform"
          >
            {children}

            {/* Shading and a soft sheen on the face, clipped to the card. */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 overflow-hidden ${radiusClassName}`}
            >
              <motion.div
                style={{ opacity: shade }}
                className="absolute inset-0 bg-gradient-to-l from-black/70 to-transparent"
              />
              <motion.div
                style={{ x: sheenX }}
                className="absolute -inset-y-10 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.09] to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Contact shadow on the "floor" below the card. */}
      {floorShadow && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: shadowScale, opacity: shadowOpacity }}
          className="pointer-events-none absolute -bottom-10 left-[12%] right-[12%] h-8 animate-portrait-shadow rounded-[50%] bg-black/40 blur-xl dark:bg-black/70"
        />
      )}
    </div>
  );
}
