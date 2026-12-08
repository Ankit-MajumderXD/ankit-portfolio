import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, SkipBack, SkipForward, Volume1, Volume2, VolumeX, X } from "lucide-react";
import { PLAYLIST } from "../data/playlist";
import BrandMark from "./ui/BrandMark";
import MusicWave from "./ui/MusicWave";
import NavInk from "./ui/NavInk";

/* Floating music player, bottom-right on every page.
   - Mounted once beside the router's pages (App), so it never unmounts and
     playback carries on across internal navigation.
   - Off by default: nothing plays, or even downloads (preload="none"), until
     the visitor presses play. Volume and mute are remembered; playback isn't.
   - Always uses the site's dark palette (the `dark` class scopes the dark
     theme tokens to the player), so it reads as a charcoal-and-lime object on
     both themes.
   - A file missing from public/music/ marks that track unavailable; the
     player says so instead of failing silently. */

const VOLUME_KEY = "music-volume";
const MUTED_KEY = "music-muted";

const readStored = <T,>(key: string, parse: (v: string) => T, fallback: T): T => {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : parse(v);
  } catch {
    return fallback;
  }
};
const store = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private mode etc.: not remembering is fine */
  }
};

/** Equaliser bars: decorative, moving only while music plays, still under
    reduced motion. */
function Visualizer({ playing, className = "" }: { playing: boolean; className?: string }) {
  const bars = [
    { d: "0.9s", delay: "-0.2s" },
    { d: "1.15s", delay: "-0.6s" },
    { d: "0.8s", delay: "-0.4s" },
    { d: "1.3s", delay: "-0.9s" },
  ];
  return (
    <span aria-hidden="true" className={`flex items-end gap-[3px] ${className}`}>
      {bars.map((b, i) => (
        <span
          key={i}
          className="w-[3px] origin-bottom rounded-full bg-accent-solid transition-[height,opacity] duration-500 ease-out-soft animate-eq motion-reduce:animate-none"
          style={{
            height: playing ? "100%" : "30%",
            opacity: playing ? 1 : 0.55,
            animationDuration: b.d,
            animationDelay: b.delay,
            animationPlayState: playing ? "running" : "paused",
          }}
        />
      ))}
    </span>
  );
}

const fmt = (secs: number) => {
  if (!Number.isFinite(secs) || secs < 0) return "0:00";
  const m = Math.floor(secs / 60);
  return `${m}:${String(Math.floor(secs % 60)).padStart(2, "0")}`;
};

/** A vinyl record: fine grooves, a label in the track's colours and a small
    mark on the label, so the slow spin while playing is visible. Still under
    reduced motion. */
function Disc({ palette, playing, className = "" }: { palette: [string, string]; playing: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block rounded-full shadow-[0_2px_10px_rgb(0_0_0/0.5)] animate-[spin_7s_linear_infinite] motion-reduce:animate-none ${className}`}
      style={{
        animationPlayState: playing ? "running" : "paused",
        background:
          "radial-gradient(circle, transparent 0 30%, rgb(255 255 255/0.07) 31%, transparent 32%), repeating-radial-gradient(circle, #0b0c0d 0 1.5px, #17191b 1.5px 3px), #0b0c0d",
      }}
    >
      <span
        className="absolute inset-[30%] rounded-full"
        style={{ background: `linear-gradient(135deg, ${palette[0]}, ${palette[1]})` }}
      >
        <span className="absolute left-1/2 top-[14%] size-[14%] -translate-x-1/2 rounded-full bg-black/45" />
        <span className="absolute inset-[42%] rounded-full bg-[#0b0c0d]" />
      </span>
      {/* Sheen across the grooves. */}
      <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_40deg,transparent_0_15%,rgb(255_255_255/0.08)_22%,transparent_30%_60%,rgb(255_255_255/0.06)_68%,transparent_76%)]" />
    </span>
  );
}

/** Generated cover art: a gradient sleeve with the track number, and the
    record sliding out of it while the track plays. */
function Cover({ palette, number, playing }: { palette: [string, string]; number: number; playing: boolean }) {
  return (
    <span aria-hidden="true" className="relative block h-16 w-[5.75rem] shrink-0">
      <span
        className="absolute left-2 top-[3px] size-[3.625rem] transition-transform duration-700 ease-out-soft motion-reduce:transition-none"
        style={{ transform: `translateX(${playing ? "1.9rem" : "0.75rem"})` }}
      >
        <Disc palette={palette} playing={playing} className="relative size-full" />
      </span>
      <span
        className="absolute inset-y-0 left-0 z-10 w-16 overflow-hidden rounded-[0.875rem] ring-1 ring-white/15 shadow-[0_8px_20px_-8px_rgb(0_0_0/0.7)]"
        style={{ background: `linear-gradient(140deg, ${palette[0]} 0%, ${palette[1]} 100%)` }}
      >
        {/* Soft light and depth so the sleeve doesn't read as a flat swatch. */}
        <span className="absolute inset-0 bg-[radial-gradient(120%_90%_at_15%_10%,rgb(255_255_255/0.45),transparent_55%)]" />
        <span className="absolute inset-0 bg-[radial-gradient(90%_70%_at_100%_100%,rgb(0_0_0/0.45),transparent_60%)]" />
        <BrandMark className="absolute right-1.5 top-1.5 size-4 text-black/55" />
        <span className="absolute bottom-1.5 left-2 font-mono text-[0.625rem] font-bold leading-none tracking-[0.12em] text-black/70">
          {String(number).padStart(2, "0")}
        </span>
      </span>
    </span>
  );
}

/** Circumference of the dock's progress ring (r = 20.5 in a 44 viewBox). */
const RING = 2 * Math.PI * 20.5;

const iconButton =
  "inline-flex size-10 shrink-0 items-center justify-center rounded-control text-fg-muted transition-colors duration-200 hover:bg-surface-2 hover:text-fg disabled:pointer-events-none disabled:opacity-40";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(() => readStored(VOLUME_KEY, Number, 0.6));
  const [muted, setMuted] = useState(() => readStored(MUTED_KEY, (v) => v === "true", false));
  const [missing, setMissing] = useState<Set<number>>(() => new Set());
  const [time, setTime] = useState(0);
  const [loadedDuration, setLoadedDuration] = useState<number | null>(null);
  // Web Audio analyser for the waveform, created on the first press of play
  // (browsers only allow an AudioContext to start from a gesture).
  const audioCtx = useRef<AudioContext | null>(null);
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  // Set when the user changes track, so the new one starts playing; a track
  // never starts on its own otherwise.
  const playOnLoad = useRef(false);

  const track = PLAYLIST[index];
  const unavailable = missing.has(index);
  const allMissing = missing.size === PLAYLIST.length;

  // Keep the element in step with volume and mute, and remember them.
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = volume;
    a.muted = muted;
    store(VOLUME_KEY, String(volume));
    store(MUTED_KEY, String(muted));
  }, [volume, muted]);

  const markMissing = useCallback((i: number) => {
    setMissing((prev) => new Set(prev).add(i));
    setPlaying(false);
  }, []);

  const play = useCallback(async () => {
    const a = audioRef.current;
    if (!a) return;
    // Route the audio through an analyser for the waveform. Optional: if Web
    // Audio is missing or throws, the music plays exactly as before.
    if (!audioCtx.current) {
      try {
        const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (Ctx) {
          const ctx = new Ctx();
          const node = ctx.createAnalyser();
          node.fftSize = 1024;
          node.smoothingTimeConstant = 0.6;
          ctx.createMediaElementSource(a).connect(node);
          node.connect(ctx.destination);
          audioCtx.current = ctx;
          setAnalyser(node);
        }
      } catch {
        /* no waveform, music unaffected */
      }
    }
    if (audioCtx.current?.state === "suspended") void audioCtx.current.resume();
    try {
      await a.play();
    } catch (err) {
      // NotAllowedError: the browser wants a gesture (only possible after an
      // automatic track change); anything else means the file can't play.
      if ((err as DOMException)?.name !== "NotAllowedError" && (err as DOMException)?.name !== "AbortError") {
        markMissing(index);
      }
      setPlaying(false);
    }
  }, [index, markMissing]);

  const togglePlay = () => {
    const a = audioRef.current;
    if (!a || unavailable) return;
    if (a.paused) void play();
    else a.pause();
  };

  const go = useCallback((step: number, autoplay: boolean) => {
    playOnLoad.current = autoplay;
    setTime(0);
    setLoadedDuration(null);
    setIndex((i) => (i + step + PLAYLIST.length) % PLAYLIST.length);
  }, []);

  // A new track: play it if the change came from a press while music was on
  // (or the previous track ending). No explicit load(): React swapping `src`
  // already resets the element, and with preload="none" nothing is fetched
  // until play, so the page never downloads audio on its own.
  useEffect(() => {
    if (playOnLoad.current && !missing.has(index)) void play();
    playOnLoad.current = false;
    // `missing` and `play` deliberately left out: only a track change reloads.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  const changeTrack = (step: number) => go(step, playing || audioRef.current?.paused === false);

  // Escape closes the panel and hands focus back to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Lime ink for the confident line, the track's second colour for the hairline.
  const waveColors = useMemo<[string, string]>(() => ["#c6f135", track.palette[1]], [track.palette]);

  const progress = Math.min(1, time / (loadedDuration ?? track.duration));

  const VolumeIcon = muted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const status = unavailable ? "Track unavailable" : playing ? "Now playing" : "Paused";

  return (
    <div className="dark pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40 flex flex-col-reverse items-end gap-3 text-fg md:bottom-6 md:right-6">
      <audio
        ref={audioRef}
        src={track.src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => go(1, true)}
        onError={() => markMissing(index)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setLoadedDuration(e.currentTarget.duration)}
      />

      {/* The dock: a mini navbar. The toggle comes first in the DOM so Tab
          goes from it to the quick play button and then into the panel;
          flex-col-reverse still draws the panel above. */}
      <div
        className={`group pointer-events-auto relative isolate flex h-14 items-center rounded-control border bg-surface/85 p-1.5 backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-500 ease-out-soft hover:-translate-y-0.5 motion-reduce:transform-none ${
          playing
            ? "border-accent-solid/40 shadow-[0_14px_36px_-14px_rgb(0_0_0/0.8),0_0_28px_-8px_rgb(198_241_53/0.4)]"
            : "border-line-strong shadow-[0_14px_36px_-16px_rgb(0_0_0/0.7)] hover:border-accent-solid/40 hover:shadow-[0_14px_36px_-14px_rgb(0_0_0/0.8),0_0_22px_-10px_rgb(198_241_53/0.35)]"
        }`}
      >
        {/* The navbar's neon tattoo lines: a whisper at rest, lit while music
            plays, and faded behind the text so it stays readable. */}
        <NavInk
          className={`-z-10 text-accent transition-opacity duration-700 [mask-image:linear-gradient(to_right,black_0_14%,rgb(0_0_0/0.2)_30%_66%,black_86%)] ${
            playing ? "opacity-75" : "opacity-30 group-hover:opacity-50"
          }`}
        />

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={open ? panelId : undefined}
          aria-label={open ? "Hide music player" : playing ? `Music player, playing ${track.title}` : "Open music player"}
          className="flex h-full min-w-0 items-center gap-2.5 rounded-control pr-3 focus-visible:outline-offset-2"
        >
          {/* Mini record inside a lime progress ring. */}
          <span className="relative grid size-11 shrink-0 place-items-center">
            <svg viewBox="0 0 44 44" aria-hidden="true" className="absolute inset-0 size-full -rotate-90">
              <circle cx="22" cy="22" r="20.5" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-white/10" />
              <circle
                cx="22"
                cy="22"
                r="20.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                className="text-accent-solid drop-shadow-[0_0_3px_rgb(198_241_53/0.7)] transition-[stroke-dashoffset] duration-300 ease-linear"
                strokeDasharray={RING}
                strokeDashoffset={RING * (1 - progress)}
                style={{ opacity: progress > 0 ? 1 : 0 }}
              />
            </svg>
            <span className="relative size-9">
              <Disc palette={track.palette} playing={playing} className="relative size-full" />
              {/* At rest the label carries the brand mark. */}
              <span
                aria-hidden="true"
                className={`absolute inset-0 grid place-items-center transition-opacity duration-500 ${playing ? "opacity-0" : "opacity-100"}`}
              >
                <span className="grid size-[46%] place-items-center rounded-full bg-[#0e1011] ring-1 ring-white/10">
                  <BrandMark className="size-[70%] text-accent" />
                </span>
              </span>
            </span>
          </span>

          <span className="flex min-w-0 flex-col items-start leading-none">
            <span className="flex items-center gap-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.2em] text-fg-subtle">
              {playing ? (
                <>
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-solid opacity-60 motion-reduce:animate-none" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-accent-solid" />
                  </span>
                  <span className="text-accent">On air</span>
                </>
              ) : (
                "Music"
              )}
            </span>
            <span className="mt-1.5 max-w-[8rem] truncate font-display text-[1.0625rem] leading-none text-fg transition-colors">
              {track.title}
            </span>
          </span>

          {playing && <Visualizer playing className="ml-0.5 h-3.5 shrink-0" />}
        </button>

        {/* Quick play/pause without opening the panel. */}
        <button
          type="button"
          onClick={togglePlay}
          disabled={unavailable}
          aria-label={playing ? `Pause music` : `Play music`}
          className={`grid size-11 shrink-0 place-items-center rounded-control bg-accent-solid text-on-accent transition-[transform,filter,box-shadow] duration-300 ease-out-soft hover:brightness-110 active:scale-95 disabled:opacity-40 motion-reduce:transform-none ${
            playing ? "shadow-[0_0_0_4px_rgb(198_241_53/0.14),0_6px_18px_-6px_rgb(198_241_53/0.6)]" : "shadow-[0_6px_16px_-8px_rgb(198_241_53/0.55)]"
          }`}
        >
          {playing ? (
            <Pause aria-hidden="true" className="size-4" fill="currentColor" strokeWidth={0} />
          ) : (
            <Play aria-hidden="true" className="ml-0.5 size-4" fill="currentColor" strokeWidth={0} />
          )}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id={panelId}
            role="region"
            aria-label="Music player"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto relative w-[min(20rem,calc(100vw-2rem))] origin-bottom-right"
          >
            {/* Ambient glow in the track's colours; brighter while playing. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] blur-2xl transition-opacity duration-700"
              style={{
                opacity: playing ? 0.32 : 0.14,
                background: `radial-gradient(60% 55% at 25% 30%, ${track.palette[0]}, transparent 70%), radial-gradient(55% 50% at 80% 85%, ${track.palette[1]}, transparent 70%)`,
              }}
            />

            <div className="relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-surface/90 p-4 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl">
              {/* Hairline highlight along the top edge. */}
              <span aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Visualizer playing={playing} className="h-3" />
                  <p className={`font-mono text-[0.625rem] uppercase leading-none tracking-[0.18em] ${unavailable ? "text-fg-subtle" : "text-accent"}`}>
                    {status}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <span className="font-mono text-[0.625rem] leading-none tracking-[0.14em] text-fg-subtle" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")} / {String(PLAYLIST.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      toggleRef.current?.focus();
                    }}
                    aria-label="Close music player"
                    className={`${iconButton} -mr-2 size-8`}
                  >
                    <X aria-hidden="true" className="size-4" />
                  </button>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <Cover palette={track.palette} number={index + 1} playing={playing} />
                <div className="min-w-0 flex-1" aria-live="polite">
                  <p className="truncate font-display text-[1.5rem] leading-[1.05] text-fg" title={track.title}>
                    {track.title}
                  </p>
                  <p className="mt-0.5 truncate font-display text-[1.0625rem] italic leading-snug text-fg-muted">
                    {unavailable ? "Couldn't load this track" : track.artist}
                  </p>
                  <p className="sr-only">
                    Track {index + 1} of {PLAYLIST.length}
                  </p>
                </div>
              </div>

              {/* Neon ink waveform, driven by the music itself. */}
              <MusicWave analyser={analyser} playing={playing} colors={waveColors} className="mt-3" />

              {/* Progress: scrubbable once the track has loaded. */}
              <div className="mt-1">
                <input
                  type="range"
                  min={0}
                  max={loadedDuration ?? track.duration}
                  step={0.1}
                  value={Math.min(time, loadedDuration ?? track.duration)}
                  disabled={loadedDuration === null}
                  onChange={(e) => {
                    const a = audioRef.current;
                    const t = Number(e.target.value);
                    if (a) a.currentTime = t;
                    setTime(t);
                  }}
                  aria-label="Seek"
                  aria-valuetext={`${fmt(time)} of ${fmt(loadedDuration ?? track.duration)}`}
                  className="music-range music-range--progress h-5 w-full cursor-pointer rounded-full focus-visible:outline-offset-1 disabled:cursor-default"
                  style={{ "--fill": `${(Math.min(time, loadedDuration ?? track.duration) / (loadedDuration ?? track.duration)) * 100}%` } as CSSProperties}
                />
                <div className="mt-0.5 flex justify-between font-mono text-[0.625rem] tabular-nums leading-none text-fg-subtle" aria-hidden="true">
                  <span>{fmt(time)}</span>
                  <span>{fmt(loadedDuration ?? track.duration)}</span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-center gap-5">
                <button type="button" onClick={() => changeTrack(-1)} aria-label="Previous track" className={iconButton}>
                  <SkipBack aria-hidden="true" className="size-[1.125rem]" fill="currentColor" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  disabled={unavailable}
                  aria-label={playing ? "Pause" : "Play"}
                  className={`inline-flex size-14 items-center justify-center rounded-control bg-accent-solid text-on-accent transition-[transform,filter,box-shadow] duration-300 ease-out-soft hover:brightness-110 active:scale-95 disabled:pointer-events-none disabled:opacity-40 motion-reduce:transform-none ${
                    playing ? "shadow-[0_0_0_6px_rgb(198_241_53/0.12),0_10px_28px_-6px_rgb(198_241_53/0.55)]" : "shadow-[0_8px_20px_-8px_rgb(198_241_53/0.45)]"
                  }`}
                >
                  {playing ? (
                    <Pause aria-hidden="true" className="size-5" fill="currentColor" strokeWidth={0} />
                  ) : (
                    <Play aria-hidden="true" className="ml-0.5 size-5" fill="currentColor" strokeWidth={0} />
                  )}
                </button>
                <button type="button" onClick={() => changeTrack(1)} aria-label="Next track" className={iconButton}>
                  <SkipForward aria-hidden="true" className="size-[1.125rem]" fill="currentColor" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-3 flex items-center gap-2 rounded-control bg-white/[0.035] py-0.5 pl-1 pr-3 ring-1 ring-white/[0.06]">
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? "Unmute" : "Mute"}
                  aria-pressed={muted}
                  className={`${iconButton} size-8`}
                >
                  <VolumeIcon aria-hidden="true" className="size-4" />
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={muted ? 0 : volume}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setVolume(v);
                    if (v > 0 && muted) setMuted(false);
                  }}
                  aria-label="Volume"
                  aria-valuetext={`${Math.round((muted ? 0 : volume) * 100)}%`}
                  className="music-range h-8 w-full cursor-pointer rounded-full focus-visible:outline-offset-1"
                  style={{ "--fill": `${(muted ? 0 : volume) * 100}%` } as CSSProperties}
                />
              </div>

              {allMissing && (
                <p className="mt-2 text-[0.75rem] leading-snug text-fg-subtle">
                  No audio files found yet.
                </p>
              )}

              {/* Credit for the current track (not required by its license, but given). */}
              <p className="mt-3 text-center font-mono text-[0.5625rem] uppercase leading-none tracking-[0.16em] text-fg-subtle">
                Music via{" "}
                <a
                  href={track.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-line-strong underline-offset-2 transition-colors hover:text-fg"
                >
                  {track.source.name}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                {" · "}
                <a
                  href={track.license.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={track.license.name}
                  className="underline decoration-line-strong underline-offset-2 transition-colors hover:text-fg"
                >
                  License
                  <span className="sr-only">: {track.license.name} (opens in a new tab)</span>
                </a>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
