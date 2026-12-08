import CaseStudySection from "../case-study/CaseStudySection";
import ProcessSteps, { type ProcessStep } from "../case-study/ProcessSteps";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";

// STAGE_WEIGHTS in src/lib/rules/score.ts; example phrases from the README
// and src/lib/rules/patterns.ts (English, Hinglish and Devanagari Hindi).
const signals = [
  { name: "Payment", weight: 30, examples: "send money · UPI · OTP · PIN · screen share · “paise bhejo”" },
  { name: "Secrecy", weight: 25, examples: "don't tell anyone · stay on the line · “kisi ko mat batana”" },
  { name: "Authority", weight: 20, examples: "police · CBI · customs · RBI · courier parcel" },
  { name: "Fear", weight: 20, examples: "accident · hospital · arrested · account blocked" },
  { name: "Urgency", weight: 15, examples: "right now · immediately · “abhi” · “jaldi”" },
  { name: "Pretext", weight: 10, examples: "new number · phone broke · friend's phone" },
];
const MAX = 30;

// Risk levels from score.ts.
const levels = [
  { range: "0–24", label: "Low" },
  { range: "25–49", label: "Medium" },
  { range: "50–74", label: "High" },
  { range: "75+", label: "Critical" },
];

// src/lib/family/code.ts and README ("Pehchaan Code").
const codeSteps: ProcessStep[] = [
  {
    title: "Share a secret once",
    description: "A family gets a 32-byte random secret, paired by QR code or link. It stays in each member's browser and is never shown as text.",
  },
  {
    title: "Each phone shows a code",
    description: "HMAC-SHA256 of the secret, the member and the current 30-second window, truncated to 6 digits: a TOTP-style code from the Web Crypto API.",
  },
  {
    title: "Ask the caller for it",
    description: "Someone claiming to be family reads out their code. Pehchaan accepts the previous, current and next window for small clock differences.",
  },
  {
    title: "Decide safely",
    description: "A wrong code is treated as a scam. A correct code confirms identity, but a request for money is still flagged.",
  },
];

export default function HowItWorks() {
  return (
    <CaseStudySection
      id="how-it-works"
      index="04"
      eyebrow="How It Works"
      title={
        <>
          Six signals, fixed weights,{" "}
          <em className="block text-fg-muted">every warning explained.</em>
        </>
      }
      intro={
        <p>
          The risk score is deliberately rule-based: fixed English, Hinglish and
          Hindi patterns with fixed weights, running entirely on the phone. It
          gives the same answer every time, works offline, and shows the exact
          words that triggered each warning, never a bare number.
        </p>
      }
    >
      <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line lg:grid-cols-12">
        <Reveal className="bg-canvas p-6 sm:p-8 md:p-10 lg:col-span-8">
          <Eyebrow accent>Scam-hook signals · weight</Eyebrow>
          <ul className="mt-6 space-y-5">
            {signals.map((signal) => (
              <li key={signal.name}>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-semibold text-fg">{signal.name}</span>
                  <span className="font-mono text-sm text-project">+{signal.weight}</span>
                </div>
                <span aria-hidden="true" className="mt-2 block h-1.5 overflow-hidden rounded-full bg-line">
                  <span className="block h-full rounded-full bg-project" style={{ width: `${(signal.weight / MAX) * 100}%` }} />
                </span>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-muted">{signal.examples}</p>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.06} className="bg-canvas p-6 sm:p-8 md:p-10 lg:col-span-4">
          <Eyebrow>Combinations</Eyebrow>
          <ul className="mt-6 space-y-4 leading-relaxed text-fg-muted">
            <li><span className="font-mono text-project">+15</span> secrecy with a payment request</li>
            <li><span className="font-mono text-project">+20</span> authority with a video call or arrest: flagged as “digital arrest”</li>
            <li>Any OTP, PIN or screen-share request is at least <span className="text-fg">High</span></li>
            <li>A family claim with a payment request prompts the Pehchaan Code</li>
          </ul>
          <Eyebrow className="mt-10">Risk levels</Eyebrow>
          <dl className="mt-4 grid grid-cols-2 gap-2">
            {levels.map((level) => (
              <div key={level.label} className="rounded-[0.75rem] border border-line bg-surface px-3 py-2.5">
                <dt className="text-sm font-semibold text-fg">{level.label}</dt>
                <dd className="font-mono text-xs text-fg-subtle">{level.range}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <Reveal className="mt-16 md:mt-24">
        <Eyebrow accent>The Pehchaan Code</Eyebrow>
        <h3 className="mt-4 max-w-[40rem] font-display text-display-md text-fg">
          Rules can flag pressure. <em className="text-fg-muted">Only a shared secret proves who's calling.</em>
        </h3>
      </Reveal>
      <div className="mt-12">
        <ProcessSteps steps={codeSteps} />
      </div>
    </CaseStudySection>
  );
}
