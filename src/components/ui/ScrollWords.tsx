import { useRef, type ElementType } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

type Segment = { text: string; emphasis?: boolean };

type ScrollWordsProps = {
  segments: Segment[];
  as?: ElementType;
  className?: string;
  emphasisClassName?: string;
};

function Word({
  word,
  progress,
  range,
  className,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className={className}>
      {word}{" "}
    </motion.span>
  );
}

// Text that "inks in" word by word as it crosses the viewport. Screen readers
// get the plain sentence; under reduced motion every word is fully visible.
export default function ScrollWords({
  segments,
  as: Tag = "p",
  className = "",
  emphasisClassName = "",
}: ScrollWordsProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  const words = segments.flatMap((segment) =>
    segment.text
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, emphasis: segment.emphasis })),
  );
  const plain = segments.map((s) => s.text).join(" ");

  return (
    <Tag ref={ref} className={className}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {words.map(({ word, emphasis }, index) =>
          reduceMotion ? (
            <span key={index} className={emphasis ? emphasisClassName : undefined}>
              {word}{" "}
            </span>
          ) : (
            <Word
              key={index}
              word={word}
              progress={scrollYProgress}
              range={[index / words.length, (index + 1) / words.length]}
              className={emphasis ? emphasisClassName : undefined}
            />
          ),
        )}
      </span>
    </Tag>
  );
}
