import { useRef, type PointerEvent } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

type MotionArtworkProps = {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
  /** object-position for the crop. */
  focus?: string;
  /** Tailwind aspect/size classes for the frame. */
  className?: string;
};

const SPRING = { stiffness: 150, damping: 18, mass: 0.6 };

/**
 * An artwork frame with three layers of motion:
 * 1. Scroll in: the frame wipes open from the bottom while the image settles
 *    from a close crop and a little blur.
 * 2. Scroll through: the image drifts against the page (parallax).
 * 3. Mouse: the frame tilts toward the cursor in 3D, the image shifts the
 *    other way for depth, and a soft sheen follows the pointer.
 * Touch devices get 1 and 2. Reduced motion gets a still image.
 */
export default function MotionArtwork({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  focus = "50% 50%",
  className = "",
}: MotionArtworkProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // 1 + 2: scroll
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const { scrollYProgress: pass } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const enterS = useSpring(enter, { stiffness: 90, damping: 22 });
  const clip = useTransform(enterS, [0, 0.85], [100, 0]);
  const clipPath = useMotionTemplate`inset(${clip}% 0% 0% 0%)`;
  const zoom = useTransform(enterS, [0, 1], [1.38, 1.16]);
  const blurPx = useTransform(enterS, [0, 0.7], [10, 0]);
  const filter = useMotionTemplate`blur(${blurPx}px)`;
  const drift = useTransform(pass, [0, 1], ["-5%", "5%"]);

  // 3: pointer, in -0.5..0.5 of the frame
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const hover = useMotionValue(0);
  const sx = useSpring(px, SPRING);
  const sy = useSpring(py, SPRING);
  const sHover = useSpring(hover, SPRING);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-9, 9]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const shiftX = useTransform(sx, [-0.5, 0.5], ["2.5%", "-2.5%"]);
  const shiftY = useTransform(sy, [-0.5, 0.5], ["2%", "-2%"]);
  const glowX = useTransform(sx, [-0.5, 0.5], ["0%", "100%"]);
  const glowY = useTransform(sy, [-0.5, 0.5], ["0%", "100%"]);
  const sheen = useMotionTemplate`radial-gradient(circle at ${glowX} ${glowY}, rgb(255 236 220 / 0.22), transparent 55%)`;
  const lift = useTransform(sHover, [0, 1], [1, 1.02]);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
    hover.set(1);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
    hover.set(0);
  };

  const img = (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      draggable={false}
      style={{ objectPosition: focus }}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );

  if (reduce) {
    return <div className={`relative overflow-hidden bg-surface-2 ${className}`}>{img}</div>;
  }

  return (
    <div ref={ref} style={{ perspective: 1100 }} onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.div
        style={{ rotateX, rotateY, scale: lift, clipPath, transformStyle: "preserve-3d" }}
        className={`relative overflow-hidden bg-surface-2 will-change-transform ${className}`}
      >
        {/* parallax + entrance zoom, then the counter-shift for depth */}
        <motion.div style={{ y: drift, scale: zoom, filter }} className="absolute inset-0">
          <motion.div style={{ x: shiftX, y: shiftY }} className="absolute inset-0">
            {img}
          </motion.div>
        </motion.div>
        {/* pointer sheen */}
        <motion.div
          aria-hidden="true"
          style={{ backgroundImage: sheen, opacity: sHover }}
          className="pointer-events-none absolute inset-0 mix-blend-soft-light"
        />
        {/* thin inner edge that catches the light */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
      </motion.div>
    </div>
  );
}
