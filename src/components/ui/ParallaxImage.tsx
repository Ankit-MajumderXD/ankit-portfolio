import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

type ParallaxImageProps = {
  src: string;
  alt: string;
  /** Responsive candidates, e.g. "a.webp 480w, b.webp 960w". */
  srcSet?: string;
  /** Rendered width hints for srcSet. */
  sizes?: string;
  width: number;
  height: number;
  /** Tailwind aspect/size classes for the frame. */
  className?: string;
  /** object-position for the crop. */
  focus?: string;
  /** How far the image drifts inside the frame, in % of its height. */
  strength?: number;
  imgClassName?: string;
};

// A fixed frame whose image drifts slowly against the scroll. The image is
// over-scaled just enough to never show an edge. Static under reduced motion.
export default function ParallaxImage({
  src,
  alt,
  srcSet,
  sizes,
  width,
  height,
  className = "",
  focus = "50% 50%",
  strength = 8,
  imgClassName = "",
}: ParallaxImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={frameRef} className={`relative overflow-hidden bg-surface-2 ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        srcSet={srcSet}
        sizes={sizes}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        style={{
          y: reduceMotion ? 0 : y,
          scale: reduceMotion ? 1 : 1 + (strength * 2.2) / 100,
          objectPosition: focus,
        }}
        className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
