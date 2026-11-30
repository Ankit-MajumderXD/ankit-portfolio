import artwork480 from "../assets/about/veni-vidi-vici-480.webp";
import artwork720 from "../assets/about/veni-vidi-vici-720.webp";
import artwork960 from "../assets/about/veni-vidi-vici-960.webp";
import Eyebrow from "./ui/Eyebrow";
import MotionArtwork from "./ui/MotionArtwork";
import Reveal from "./ui/Reveal";
import ScrollWords from "./ui/ScrollWords";

const EXPLORING = [
  "Artificial Intelligence",
  "Product Development",
  "Modern Web Development",
  "Startup Innovation",
  "Hackathons & Competitions",
];

// Facts from the existing About, Hero and Journey copy.
const FACTS = [
  { label: "Studying", value: "B.Tech CSE (AI & ML)" },
  { label: "Based in", value: "Bangalore, India" },
  { label: "Since", value: "2025" },
  { label: "Building", value: "AI-powered products" },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line">
      <div className="container-page py-section">
        {/* Spread: portrait left, words right */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <figure>
              <MotionArtwork
                src={artwork720}
                srcSet={`${artwork480} 480w, ${artwork720} 720w, ${artwork960} 960w`}
                // Full width below lg; the 5/12 column (max ~470px) from lg up.
                sizes="(min-width: 1024px) min(38vw, 470px), 92vw"
                alt="Artwork: a dark classical bust with an ornate red band over its eyes, beneath the words Veni Vidi Vici, on a deep red rose-patterned background"
                width={960}
                height={1587}
                // Show more of the lower half so the bust sits higher in the frame.
                focus="50% 72%"
                className="aspect-[3/4] w-full bg-[#3a0d12]"
              />
              <figcaption className="mt-4 font-mono text-eyebrow uppercase text-fg-subtle">
                Veni · Vidi · Vici
              </figcaption>
            </figure>
          </Reveal>

          <div className="flex flex-col lg:col-span-7 lg:pt-6">
            <Reveal>
              <Eyebrow>About</Eyebrow>
              <h2 id="about-title" className="mt-4 font-display text-display-lg text-fg">
                Building with curiosity,{" "}
                <em className="block text-fg-muted">driven by purpose.</em>
              </h2>
              <p className="mt-8 max-w-[36rem] text-lg leading-relaxed text-fg md:text-xl md:leading-relaxed">
                I'm Ankit Majumder, a B.Tech Computer Science &amp; Engineering
                (AI&nbsp;&amp;&nbsp;ML) student based in Bangalore, India. I enjoy
                building <span className="text-accent">AI-powered products</span>{" "}
                that solve meaningful real-world problems through technology,
                design, and innovation.
              </p>
            </Reveal>

            <Reveal delay={0.06} className="mt-auto">
              <dl className="mt-12 grid grid-cols-2 border-t border-line sm:grid-cols-4">
                {FACTS.map((fact) => (
                  <div key={fact.label} className="border-b border-line py-5 pr-4 sm:border-b-0">
                    <dt className="font-mono text-eyebrow uppercase text-fg-subtle">{fact.label}</dt>
                    <dd className="mt-2 text-[0.9375rem] leading-snug text-fg">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        {/* Pull quote that inks in with the scroll */}
        <figure className="mt-24 md:mt-36">
          <ScrollWords
            as="blockquote"
            className="max-w-[60rem] font-display text-display-lg text-fg"
            emphasisClassName="italic text-accent"
            segments={[
              { text: "“Every project I build is an opportunity to learn, experiment, and create something that can make a" },
              { text: "positive impact.”", emphasis: true },
            ]}
          />
        </figure>

        {/* Currently exploring: one line, five numbered interests */}
        <Reveal className="mt-20 md:mt-28">
          <Eyebrow>Currently exploring</Eyebrow>
          <ol className="mt-5 grid border-t border-line sm:grid-cols-2 lg:grid-cols-5">
            {EXPLORING.map((item, index) => (
              <li
                key={item}
                className="group flex items-baseline gap-4 border-b border-line py-5 lg:flex-col lg:gap-6 lg:border-b-0 lg:border-r lg:px-5 lg:py-6 lg:first:pl-0 lg:last:border-r-0"
              >
                <span className="font-mono text-xs text-fg-subtle transition-colors duration-300 group-hover:text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-lg leading-snug text-fg">{item}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
