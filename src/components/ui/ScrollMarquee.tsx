import { Fragment, useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

type ScrollMarqueeProps = {
  words: string[];
  /** Drift in % of one copy per second while the page is still. */
  baseSpeed?: number;
  className?: string;
};

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

// A line of display type that drifts sideways, speeds up with scroll velocity
// and flips direction with the scroll direction. Purely decorative: it only
// repeats words, so it's hidden from assistive tech. Static under reduced
// motion.
export default function ScrollMarquee({ words, baseSpeed = 2.4, className = "" }: ScrollMarqueeProps) {
  const reduceMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(velocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
  const direction = useRef(-1);
  // The track holds two identical copies; wrapping at -50% loops seamlessly.
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return;
    const b = boost.get();
    if (b < 0) direction.current = 1;
    else if (b > 0) direction.current = -1;
    const step = direction.current * baseSpeed * (delta / 1000);
    baseX.set(baseX.get() + step + step * Math.abs(b));
  });

  const copy = (
    <span className="flex shrink-0 items-center">
      {/* Words twice per copy so one copy is always wider than the screen. */}
      {[...words, ...words].map((word, i) => (
        <Fragment key={i}>
          <span
            className={
              i % 2 === 1
                ? "italic text-fg-muted"
                : "text-transparent [-webkit-text-stroke:1px_var(--color-fg)]"
            }
          >
            {word}
          </span>
          <span className="mx-[0.35em] inline-block h-[0.16em] w-[0.16em] translate-y-[-0.12em] rounded-full bg-accent-solid" />
        </Fragment>
      ))}
    </span>
  );

  return (
    <div aria-hidden="true" className={`overflow-hidden ${className}`}>
      <motion.div
        style={{ x: reduceMotion ? 0 : x }}
        className="flex w-max whitespace-nowrap font-display leading-[1.05] will-change-transform"
      >
        {copy}
        {copy}
      </motion.div>
    </div>
  );
}
