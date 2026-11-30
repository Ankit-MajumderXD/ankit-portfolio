import { useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../data/projects";
import { PROJECT_VISUALS } from "../data/projectVisuals";

// Hover previews only make sense with a real mouse.
const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(FINE_POINTER);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getFinePointer = () => window.matchMedia(FINE_POINTER).matches;

const PREVIEW_W = 260;
const PREVIEW_H = 340;

// Editorial index of the projects: one large row each, linking to the case
// study. With a mouse, the cover follows the cursor; on touch screens each row
// shows a small cover inline instead.
export default function ProjectIndex() {
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const finePointer = useSyncExternalStore(subscribe, getFinePointer, () => false);
  const reduceMotion = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 260, damping: 28, mass: 0.6 };
  const x = useSpring(mx, spring);
  const y = useSpring(my, spring);

  const onMove = (e: PointerEvent) => {
    const rect = listRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left - PREVIEW_W / 2);
    my.set(e.clientY - rect.top - PREVIEW_H / 2);
  };

  return (
    <div className="relative">
      <ul
        ref={listRef}
        onPointerMove={finePointer ? onMove : undefined}
        onPointerLeave={() => setActive(null)}
        className="border-t border-line [&:hover>li:not(:hover)]:opacity-45"
      >
        {projects.map((project, index) => {
          const look = PROJECT_VISUALS[project.id];
          return (
            <li
              key={project.id}
              onPointerEnter={() => setActive(index)}
              className="border-b border-line transition-opacity duration-300"
            >
              <Link
                to={`/projects/${project.id}`}
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 py-6 outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent sm:gap-x-6 md:grid-cols-[3rem_1fr_12rem_2.75rem] md:py-8"
              >
                {/* Touch: inline cover. Mouse: the number, cover floats instead. */}
                {finePointer ? (
                  <span className="font-mono text-xs text-fg-subtle">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                ) : (
                  <img
                    src={project.image}
                    alt=""
                    width={look?.width}
                    height={look?.height}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: look?.focus }}
                    className="h-20 w-16 object-cover sm:h-24 sm:w-20"
                  />
                )}

                <span className="min-w-0">
                  <span className="block font-display text-[clamp(1.75rem,5vw,4rem)] leading-[1] text-fg transition-transform duration-500 ease-out-soft group-hover:translate-x-3">
                    {project.title}
                  </span>
                  <span className="mt-2 block font-mono text-eyebrow uppercase text-fg-subtle md:hidden">
                    {project.status}
                  </span>
                  <span className="mt-3 hidden max-w-[34rem] text-[0.9375rem] leading-relaxed text-fg-muted md:line-clamp-2">
                    {project.description}
                  </span>
                </span>

                <span className="hidden font-mono text-eyebrow uppercase text-fg-muted md:block">
                  <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-1px] rounded-full bg-accent" />
                  {project.status}
                </span>

                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-fg transition-colors duration-300 group-hover:border-fg group-hover:bg-fg group-hover:text-canvas">
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 ease-out-soft group-hover:rotate-45"
                  />
                  <span className="sr-only">Read the {project.title} case study</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Cursor-following cover (mouse only, decorative). */}
      {finePointer && (
        <motion.div
          aria-hidden="true"
          style={{ x, y, width: PREVIEW_W, height: PREVIEW_H }}
          className="pointer-events-none absolute left-0 top-0 z-10"
        >
          <AnimatePresence>
            {active !== null && (
              <motion.div
                key="preview"
                initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.85, rotate: reduceMotion ? 0 : -4 }}
                animate={{ opacity: 1, scale: 1, rotate: reduceMotion ? 0 : -2 }}
                exit={{ opacity: 0, scale: reduceMotion ? 1 : 0.9 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full overflow-hidden bg-surface-2 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)]"
              >
                {projects.map((project, index) => {
                  const look = PROJECT_VISUALS[project.id];
                  return (
                    <img
                      key={project.id}
                      src={project.image}
                      alt=""
                      width={look?.width}
                      height={look?.height}
                      loading="lazy"
                      decoding="async"
                      style={{ objectPosition: look?.focus }}
                      className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500 ease-out-soft ${
                        active === index ? "scale-100 opacity-100" : "scale-110 opacity-0"
                      }`}
                    />
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
