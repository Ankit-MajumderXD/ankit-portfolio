import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * The music player's waveform, drawn in the same fine-line "neon ink" style
 * as the navbar's tattoo lines: a confident line and a hairline, each fading
 * in from the ends, on a soft glow.
 *
 * While music plays, the confident line traces the actual audio (the
 * analyser's waveform) and the hairline swells with its loudness. Paused, or
 * under reduced motion, both settle into a still, gentle curve and nothing
 * animates. If the analyser isn't available (Web Audio unsupported or
 * blocked), the lines simply stay at rest. Decorative only.
 */
type Props = {
  analyser: AnalyserNode | null;
  playing: boolean;
  /** Ink colours: the confident line, then the hairline. */
  colors: [string, string];
  className?: string;
};

export default function MusicWave({ analyser, playing, colors, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const data = analyser ? new Uint8Array(analyser.fftSize) : null;
    // Smoothed copies so the line glides rather than jitters.
    const POINTS = 72;
    const smooth = new Float32Array(POINTS);
    let level = 0;

    const stroke = (ys: (u: number) => number, color: string, width: number, alpha: number) => {
      const fade = ctx.createLinearGradient(0, 0, w, 0);
      fade.addColorStop(0, "transparent");
      fade.addColorStop(0.14, color);
      fade.addColorStop(0.86, color);
      fade.addColorStop(1, "transparent");
      // Smooth curve through the points (midpoint quadratic segments).
      ctx.beginPath();
      let px = 0;
      let py = ys(0);
      ctx.moveTo(px, py);
      for (let i = 1; i <= POINTS; i++) {
        const u = i / POINTS;
        const x = u * w;
        const y = ys(u);
        ctx.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2);
        px = x;
        py = y;
      }
      ctx.lineTo(px, py);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = fade;
      // Glow pass, then the ink itself.
      ctx.globalAlpha = alpha * 0.55;
      ctx.lineWidth = width * 3;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.globalAlpha = alpha;
      ctx.lineWidth = width;
      ctx.shadowBlur = 0;
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    // Taper amplitude to nothing at the ends, like a needle stroke.
    const taper = (u: number) => Math.pow(Math.sin(Math.PI * u), 0.8);

    const draw = (t: number, live: boolean) => {
      ctx.clearRect(0, 0, w, h);
      const mid = h / 2;

      if (live && analyser && data) {
        analyser.getByteTimeDomainData(data);
        let sum = 0;
        for (let i = 0; i < POINTS; i++) {
          const v = (data[Math.floor((i / POINTS) * data.length)] - 128) / 128;
          smooth[i] += (v - smooth[i]) * 0.28;
          sum += v * v;
        }
        level += (Math.sqrt(sum / POINTS) - level) * 0.15;
      } else {
        for (let i = 0; i < POINTS; i++) smooth[i] *= 0.85;
        level *= 0.9;
      }

      const gain = h * 0.42;
      const rest = (u: number, k: number, p: number) => Math.sin(2 * Math.PI * k * u + p) * h * 0.12;
      // Hairline: a slow wave whose height follows the loudness.
      stroke(
        (u) => mid + taper(u) * (rest(u, 1.6, 2.2 + t * 0.6) * (1 + level * 6)),
        colors[1],
        1,
        0.75,
      );
      // Confident line: the audio itself, over a gentle resting curve.
      stroke(
        (u) => {
          const i = Math.min(POINTS - 1, Math.floor(u * POINTS));
          return mid + taper(u) * (rest(u, 1.1, 0.4 - t * 0.4) + smooth[i] * gain * 1.6);
        },
        colors[0],
        2,
        0.95,
      );
    };

    const ro = new ResizeObserver(() => {
      resize();
      draw(0, false);
    });
    ro.observe(canvas);

    let raf = 0;
    if (playing && !reduce) {
      const start = performance.now();
      const tick = (now: number) => {
        draw((now - start) / 1000, true);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    } else {
      draw(0, false);
    }
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [analyser, playing, reduce, colors]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block h-10 w-full ${className}`} />;
}
