import type { MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { EMAIL, SOCIAL_LINKS } from "../data/contact";
import painting from "../assets/footer/wild-hunt.webp";
import riders from "../assets/footer/wild-hunt-riders.webp";
import WildHuntFooter, { type FooterColumn } from "./ui/wild-hunt-footer";

// Same in-page destinations as the navbar.
const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Footer() {
  const navigate = useNavigate();
  const year = new Date().getFullYear();

  // Section links go through the router's `scrollTo` state (see
  // ScrollManager), so they work from the case-study pages too.
  const toSection = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate("/", { state: { scrollTo: id } });
  };

  const columns: FooterColumn[] = [
    {
      title: "Sections",
      links: SECTIONS.map((s) => ({ label: s.label, href: "/", onClick: toSection(s.id) })),
    },
    {
      title: "Elsewhere",
      links: SOCIAL_LINKS.map((l) => ({ label: l.label, href: l.href, external: true })),
    },
    {
      title: "Contact",
      links: [{ label: EMAIL, href: `mailto:${EMAIL}` }],
    },
  ];

  return (
    <WildHuntFooter
      wordmark="Ankit"
      image={{
        src: painting,
        cutout: riders,
        alt: "Åsgårdsreien, the Wild Hunt of Odin, by Peter Nicolai Arbo, 1872",
        position: "50% 26%",
      }}
      // The site's charcoal and off-white, so the footer reads as part of the
      // page (hex only: the dither reads the background colour).
      palette={{ background: "#0e1011", ink: "#ecebe6" }}
      // Modern treatment: a pixel-cut grotesk (Anton, as in the Moodboard) in
      // Acid Lime, a monochrome painting, no calligraphic flourish or sigils.
      letterforms="grotesk"
      wordmarkFont='400 "Anton"'
      tracking={1}
      accent="#c6f135"
      imageFilter="grayscale(1) contrast(1.18) brightness(.82)"
      flourish={false}
      sigils={false}
      grain={0.35}
      tagline="Experiment · Build · Ship · one idea at a time"
      sideNote="Bangalore, India · B.Tech CSE (AI & ML) · building since 2025"
      columns={columns}
      legal={`© ${year} Ankit Majumder`}
      colophon="Painting: Peter Nicolai Arbo, Åsgårdsreien (The Wild Hunt of Odin), 1872. Nasjonalmuseet, Oslo. Public domain, via Wikimedia Commons. The wordmark is Anton, sampled onto a pixel grid."
      fontFamily='"Inter", ui-sans-serif, system-ui, sans-serif'
      monoFamily='"JetBrains Mono", ui-monospace, Menlo, monospace'
    />
  );
}
