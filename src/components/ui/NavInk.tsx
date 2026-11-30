import { useEffect, useId, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Two fine-line tattoo strokes weaving through the navbar from end to end,
 * crossing again and again at irregular points: one confident line, one
 * hairline. Each fades in from the bar's ends to a needle point, sits on a
 * soft neon glow, and carries a slow glint of light along its length. The
 * lines undulate gently, so the crossings drift along the bar. Everything is
 * clipped to the bar's rounded shape.
 *
 * Each line is two sine waves at uneven frequencies and phases, so crossings
 * never fall on a regular beat; the wave count follows the bar's width. The
 * outline is built in real pixels from the measured size, so the taper keeps
 * its shape at any width. Under reduced motion: no ink-in, drift or glint.
 * Decorative only.
 */

type Line = {
  /** Amplitudes of the two waves, as fractions of the bar's height. */
  a1: number;
  a2: number;
  /** Frequency multipliers and phase offsets of the two waves. */
  k1: number;
  k2: number;
  p1: number;
  p2: number;
  /** Drift speed of each wave, in radians per second. */
  v1: number;
  v2: number;
  /** Peak stroke width in px, and the ink's opacity. */
  width: number;
  ink: number;
  delay: number;
};

const LINES: Line[] = [
  // The confident line.
  { a1: 0.21, a2: 0.08, k1: 1, k2: 1.73, p1: 0.35, p2: 1.3, v1: 0.22, v2: -0.31, width: 2.4, ink: 0.95, delay: 0 },
  // The hairline.
  { a1: 0.2, a2: 0.1, k1: 1.13, k2: 2.21, p1: 3.6, p2: 4.4, v1: -0.17, v2: 0.27, width: 1.15, ink: 0.8, delay: 0.15 },
];

/** A filled, tapered outline along y(x) across the full width of the bar. */
function linePath(w: number, h: number, l: Line, t: number) {
  // About one full wave per 300px: ~4 on a desktop bar, ~1–2 on a phone.
  const cycles = Math.max(1.15, w / 300);
  const p1 = l.p1 + l.v1 * t;
  const p2 = l.p2 + l.v2 * t;
  const y = (u: number) =>
    h / 2 +
    h * (l.a1 * Math.sin(2 * Math.PI * cycles * l.k1 * u + p1) +
      l.a2 * Math.sin(2 * Math.PI * cycles * l.k2 * u + p2));
  const N = Math.max(80, Math.round(w / 6));
  const top: string[] = [];
  const bottom: string[] = [];
  const e = 1 / N;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const x = u * w;
    const yy = y(u);
    const dy = (y(Math.min(1, u + e)) - y(Math.max(0, u - e))) / (2 * e * w);
    const len = Math.hypot(1, dy);
    const nx = -dy / len;
    const ny = 1 / len;
    // Needle taper at both ends of the bar, full weight through the middle.
    const half = (l.width / 2) * Math.pow(Math.sin(Math.PI * u), 0.4);
    top.push((x + nx * half).toFixed(1) + " " + (yy + ny * half).toFixed(1));
    bottom.push((x - nx * half).toFixed(1) + " " + (yy - ny * half).toFixed(1));
  }
  return "M" + top.join("L") + "L" + bottom.reverse().join("L") + "Z";
}

export default function NavInk({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");
  const fadeId = `ink-fade-${uid}`;
  const sheenId = `ink-sheen-${uid}`;
  const glowId = `ink-glow-${uid}`;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: Math.round(width), h: Math.round(height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Slow drift: rebuild the outlines about 30 times a second, written straight
  // to the DOM (no React renders). The browser pauses this in hidden tabs.
  const { w, h } = size;
  useEffect(() => {
    if (!w || reduce) return;
    let raf = 0;
    let last = 0;
    const start = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 33) return;
      last = now;
      const t = (now - start) / 1000;
      LINES.forEach((l, i) => {
        const d = linePath(w, h, l, t);
        // Three paths per line: glow, ink, sheen.
        for (let j = 0; j < 3; j++) paths.current[i * 3 + j]?.setAttribute("d", d);
      });
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [w, h, reduce]);

  return (
    // Clipped to the bar's own rounded shape: nothing leaves the navbar.
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] ${className}`}
    >
      {w > 0 && (
        <svg width={w} height={h} className="block">
          <defs>
            {/* Ink fades in from both ends of the bar. */}
            <linearGradient id={fadeId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={w} y2="0">
              <stop offset="0" stopColor="currentColor" stopOpacity="0" />
              <stop offset="0.1" stopColor="currentColor" stopOpacity="1" />
              <stop offset="0.9" stopColor="currentColor" stopOpacity="1" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
            {/* A narrow glint that travels the length of the bar. */}
            <linearGradient id={sheenId} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={w * 0.22} y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.85" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
              {!reduce && (
                <animateTransform
                  attributeName="gradientTransform"
                  type="translate"
                  from={`${-w * 0.25} 0`}
                  to={`${w * 1.05} 0`}
                  dur="5.5s"
                  begin="1.6s"
                  repeatCount="indefinite"
                />
              )}
            </linearGradient>
            <filter id={glowId} x="-5%" y="-100%" width="110%" height="300%">
              <feGaussianBlur stdDeviation="2.4" />
            </filter>
          </defs>

          {LINES.map((l, i) => {
            const d = linePath(w, h, l, 0);
            return (
              <g
                key={i}
                className="motion-safe:animate-[nav-ink_1.6s_cubic-bezier(.65,0,.2,1)_both]"
                style={{ animationDelay: `${0.3 + l.delay}s` }}
              >
                {/* Neon glow: strong on dark, a whisper on light; brighter on hover. */}
                <path
                  ref={(el) => {
                    paths.current[i * 3] = el;
                  }}
                  d={d}
                  fill={`url(#${fadeId})`}
                  filter={`url(#${glowId})`}
                  className="opacity-25 transition-opacity duration-500 group-hover:opacity-50 dark:opacity-60 dark:group-hover:opacity-100"
                />
                <path
                  ref={(el) => {
                    paths.current[i * 3 + 1] = el;
                  }}
                  d={d}
                  fill={`url(#${fadeId})`}
                  opacity={l.ink}
                />
                <path
                  ref={(el) => {
                    paths.current[i * 3 + 2] = el;
                  }}
                  d={d}
                  fill={`url(#${sheenId})`}
                  className="mix-blend-overlay dark:mix-blend-normal dark:opacity-70"
                />
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}
