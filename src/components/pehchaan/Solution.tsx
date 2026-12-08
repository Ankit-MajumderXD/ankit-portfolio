import CaseStudySection from "../case-study/CaseStudySection";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";

// The app's routes, as listed in the README's Features table and present in
// src/app (each one returns 200 on the live deployment).
const features = [
  {
    route: "/",
    title: "Simple Mode",
    description: "One big button, then three yes/no questions (optionally read aloud). A full-screen red, amber or green verdict, then one tap to call or WhatsApp a trusted person, or call 1930. Works without a network.",
  },
  {
    route: "/call",
    title: "Live Call Coach",
    description: "Put the suspicious call on speaker. The browser turns speech into a live transcript (English or Hindi), and Pehchaan highlights the scam signals, shows the risk level and says what to do next. Includes simulated demo calls and a paste-a-message check.",
  },
  {
    route: "/family",
    title: "Pehchaan Code",
    description: "Family members pair their phones once. Each phone shows its own 6-digit code that changes every 30 seconds. When someone calls claiming to be family, ask for their code: a wrong code is treated as a scam.",
  },
  {
    route: "/help",
    title: "Lost money? Act now",
    description: "Golden-hour guidance for someone who has already paid: call 1930, report at cybercrime.gov.in, call the bank, keep evidence, beware fake recovery agents. A short form builds an incident summary to copy into a report.",
  },
  {
    route: "/message-check",
    title: "Message Check",
    description: "Paste a forwarded WhatsApp or SMS, or upload a screenshot read on the device. Flags KYC and UPI fraud, job fees, fake government schemes and look-alike links, without ever opening the link.",
  },
  {
    route: "/media-check",
    title: "Media Check",
    description: "Upload audio or video: speech is transcribed on the device with Whisper and on-screen text read with OCR, with a timeline of when each warning sign appeared. Not a deepfake detector, and it says so.",
  },
  {
    route: "/demo",
    title: "Live Demo Lab",
    description: "Five simulated scam calls (fake bank, police impersonation, family emergency, Hinglish UPI and a safe call) spoken aloud while the transcript runs through the same detection engine. Clearly labelled as simulated.",
  },
];

// The README's "Approach and decision-making".
const principles = [
  "Recognise tactics, not voices",
  "Deterministic, explainable scoring",
  "An identity check a clone can't copy",
  "Built for a scared, rushed user",
  "Link out to official help, never pretend",
];

export default function Solution() {
  return (
    <CaseStudySection
      id="solution"
      index="02"
      eyebrow="Solution"
      title={
        <>
          Don't judge the voice.{" "}
          <em className="block text-project">Catch the tactics, check the person.</em>
        </>
      }
      intro={
        <p>
          A cloned voice can sound perfect, so Pehchaan doesn't try to detect
          it. The tactics behind the call stay the same (urgency, secrecy, a
          payment demand, a “new number” story) and those show up in the words.
          Identity is then checked through a separate channel the scammer
          can't copy.
        </p>
      }
    >
      <dl className="border-b border-line">
        {features.map((item, index) => (
          <Reveal key={item.title} delay={Math.min(index, 2) * 0.05}>
            <div className="grid gap-3 border-t border-line py-7 md:grid-cols-12 md:gap-8 md:py-8">
              <dt className="md:col-span-5">
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-project">{String(index + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[1.75rem] leading-tight text-fg">{item.title}</span>
                </span>
                <code className="ml-8 mt-1 block font-mono text-xs text-fg-subtle">{item.route}</code>
              </dt>
              <dd className="leading-relaxed text-fg-muted md:col-span-7 md:pt-1.5 md:text-lg">{item.description}</dd>
            </div>
          </Reveal>
        ))}
      </dl>

      <Reveal className="mt-14 md:mt-16">
        <Eyebrow>Design principles · {principles.length}</Eyebrow>
        <ul className="mt-5 flex flex-wrap gap-2">
          {principles.map((principle) => (
            <li
              key={principle}
              className="rounded-control border border-line-strong bg-surface px-3.5 py-1.5 text-[0.9375rem] text-fg"
            >
              {principle}
            </li>
          ))}
        </ul>
      </Reveal>
    </CaseStudySection>
  );
}
