import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { CONTACT_LINKS, EMAIL } from "../data/contact";
import hands from "../assets/contact/reaching-hands.webp";
import BrandMark from "./ui/BrandMark";
import Eyebrow from "./ui/Eyebrow";
import ParallaxImage from "./ui/ParallaxImage";
import Reveal from "./ui/Reveal";
import SocialIcon from "./ui/SocialIcon";

type CopyState = "idle" | "copied" | "failed";

// Each logo takes its brand colour on hover (GitHub's is monochrome, so it
// keeps the text colour). Lighter shades on the dark theme for contrast.
const BRAND_HOVER: Partial<Record<(typeof CONTACT_LINKS)[number]["label"], string>> = {
  LinkedIn: "group-hover:text-[#0A66C2] dark:group-hover:text-[#4c9be8]",
  Instagram: "group-hover:text-[#E4405F] dark:group-hover:text-[#f77a92]",
};

export default function Contact() {
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState("copied");
    } catch {
      setCopyState("failed"); // e.g. clipboard blocked; the mailto link still works
    }
    window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setCopyState("idle"), 2400);
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden border-t border-line">
      <div className="container-page grid gap-14 py-section lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-8">
        <Reveal>
          <div className="flex items-center gap-3">
            <BrandMark className="size-7 text-accent" />
            <Eyebrow>Contact</Eyebrow>
          </div>
          <h2 id="contact-title" className="mt-4 font-display text-display-xl text-fg lg:text-[clamp(3.25rem,6.4vw,6.5rem)]">
            Let's build something <em className="text-fg-muted">meaningful.</em>
          </h2>
          <p className="mt-8 max-w-[36rem] text-lg leading-relaxed text-fg-muted md:text-xl md:leading-relaxed">
            Whether it's an internship, a hackathon, a startup idea, or an AI
            project, I'd love to connect and build something impactful.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-14 border-t border-line pt-8 md:mt-20">
          <Eyebrow>Email</Eyebrow>
          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={`mailto:${EMAIL}`}
              // Inter, not the serif: Instrument Serif's "1" reads as "l".
              className="group inline-flex min-w-0 items-center gap-3 text-[clamp(1.5rem,4.2vw,3.25rem)] font-medium leading-tight tracking-tight text-fg"
            >
              <span className="break-all bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-out-soft group-hover:bg-[length:100%_1px]">
                {EMAIL}
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-[0.7em] w-[0.7em] shrink-0 text-accent transition-transform duration-300 ease-out-soft group-hover:-translate-y-1 group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-10 items-center gap-2 rounded-control border border-line-strong px-4 text-sm font-medium text-fg-muted transition-colors duration-200 hover:bg-surface-2 hover:text-fg"
            >
              {copyState === "copied" ? (
                <Check aria-hidden="true" className="h-4 w-4 text-accent" />
              ) : (
                <Copy aria-hidden="true" className="h-4 w-4" />
              )}
              {copyState === "copied" ? "Copied" : "Copy"}
              <span className="sr-only"> email address</span>
            </button>
            <span role="status" className="sr-only">
              {copyState === "copied" && "Email address copied to clipboard"}
              {copyState === "failed" && "Couldn't copy. Use the email link instead."}
            </span>
          </div>

          <ul className="mt-12 flex flex-wrap gap-3">
            {CONTACT_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-14 items-center gap-3 rounded-control border border-line-strong pl-5 pr-6 text-[0.9375rem] font-medium text-fg transition-[transform,border-color,background-color] duration-300 ease-out-soft hover:-translate-y-0.5 hover:border-fg/40 hover:bg-surface-2 active:translate-y-0 motion-reduce:transform-none"
                >
                  <SocialIcon
                    name={link.label}
                    className={`size-6 shrink-0 opacity-85 transition-[transform,opacity,color] duration-300 ease-out-soft group-hover:scale-110 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transform-none ${
                      BRAND_HOVER[link.label] ?? ""
                    }`}
                  />
                  {link.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 text-fg-muted transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                  <span className="sr-only"> profile (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        </div>

        {/* Two hands reaching: the visual for "let's connect". */}
        <Reveal delay={0.12} className="hidden lg:col-span-4 lg:block">
          <ParallaxImage
            src={hands}
            alt=""
            width={820}
            height={1046}
            focus="55% 50%"
            strength={6}
            className="aspect-[4/5] w-full bg-[#0e1011]"
          />
        </Reveal>
      </div>
    </section>
  );
}
