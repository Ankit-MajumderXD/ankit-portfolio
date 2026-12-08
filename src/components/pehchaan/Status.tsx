import { Check, Minus } from "lucide-react";
import CaseStudySection from "../case-study/CaseStudySection";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";

// The README's "Privacy and security" and "Limitations", unchanged in substance.
const promises = [
  "Never asks for OTPs, PINs, passwords or card numbers",
  "No transcripts or recordings are saved; incident details vanish on reload",
  "Only a trusted contact and the family record are stored, on the user's own phone",
  "Links are inspected as text only: never opened or sent anywhere",
  "Everything simulated is labelled “Simulated”",
];

const limits = [
  "No voice-clone or deepfake detection: it recognises tactics, not voices.",
  "Rule-based: it can miss unfamiliar wording. A result is a warning, not proof.",
  "Browser speech recognition varies and can mishear Hindi–English mixes.",
  "Not connected to 1930, banks or portals: it sends people to official channels.",
];

export default function Status() {
  return (
    <CaseStudySection
      index="06"
      eyebrow="Privacy & Honest Limits"
      title={
        <>
          Private by design,{" "}
          <em className="block text-fg-muted">and clear about what it can't do.</em>
        </>
      }
    >
      <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line lg:grid-cols-12">
        <Reveal className="bg-canvas p-6 sm:p-8 md:p-10 lg:col-span-7">
          <Eyebrow accent>Privacy promises</Eyebrow>
          <ul className="mt-6 space-y-4">
            {promises.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-fg">
                <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-project" strokeWidth={2.25} />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.06} className="bg-canvas p-6 sm:p-8 md:p-10 lg:col-span-5">
          <Eyebrow>Stated limitations</Eyebrow>
          <ul className="mt-6 space-y-4">
            {limits.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-fg-muted">
                <Minus aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-fg-subtle" strokeWidth={2.25} />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </CaseStudySection>
  );
}
