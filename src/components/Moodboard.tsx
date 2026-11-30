import mood1 from "../assets/moodboard/mood-1.webp";
import mood2 from "../assets/moodboard/mood-2.webp";
import mood3 from "../assets/moodboard/mood-3.webp";
import mood4 from "../assets/moodboard/mood-4.webp";
import mood5 from "../assets/moodboard/mood-5.webp";
import mood6 from "../assets/moodboard/mood-6.webp";
import mood11 from "../assets/moodboard/mood-11.webp";
import HelixRibbonHero, { type HelixProject } from "./ui/helix-ribbon-hero";

// Images 1–6 and 11 from Ankit's asset library. All seven ride the ribbon;
// the first six land in the closing grid, so the strongest go first.
// `position` is each image's focal point, so crops keep the subject in frame.
const MOODS: HelixProject[] = [
  { src: mood1, title: "Blue hour desk", position: "50% 60%", alt: "A dark desk setup lit by a blue LED desk mat, with a monitor, laptop and keyboard" },
  { src: mood4, title: "Light trails", position: "50% 45%", alt: "A hooded figure whose face is replaced by swirling trails of light" },
  { src: mood2, title: "Chained", position: "50% 8%", alt: "Ink-style artwork of a dark swordsman wrapped in chains against red and parchment textures" },
  { src: mood3, title: "Late build", position: "50% 40%", alt: "A monitor full of code beside a laptop, under a monitor light bar" },
  { src: mood6, title: "Halo", position: "50% 35%", alt: "Charcoal-style sketch of a figure beneath a glowing halo of light" },
  { src: mood11, title: "Doodle statue", position: "65% 32%", alt: "A classical statue set against black-and-white doodle panels" },
  { src: mood5, title: "Machine head", position: "50% 15%", alt: "Black-and-white artwork of a cloaked figure with a boxy machine for a head" },
];

export default function Moodboard() {
  return (
    <HelixRibbonHero
      id="moodboard"
      className="border-t border-line"
      headingAs="h2"
      greeting="What I keep"
      name="coming back to"
      portrait={mood5}
      portraitPosition="50% 15%"
      portraitAlt="Black-and-white artwork of a cloaked figure with a boxy machine for a head"
      projects={MOODS}
      count="( Moodboard · 07 )"
      bio="Setups, screens and artwork that set the mood for how I design and build: dark, quiet, a little dramatic."
      scrollHint="Keep scrolling"
      // The site's floating navbar replaces the component's own; the inset
      // keeps the closing grid clear of it.
      showNav={false}
      topInset={88}
      screens={4}
      // Brand colours: Acid Lime field, charcoal ink.
      background="var(--color-acid-lime)"
      foreground="#16191b"
      // Anton + Inter Tight are self-hosted via @fontsource (see main.tsx).
      fontHref={null}
    />
  );
}
