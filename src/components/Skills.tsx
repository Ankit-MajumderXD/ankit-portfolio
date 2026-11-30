import Reveal from "./ui/Reveal";
import SectionHeader from "./ui/SectionHeader";

type Skill = { name: string; concept?: boolean };

// Same groups and items as the original Skills section. `concept` marks
// fields and practices, as opposed to specific languages, libraries or tools.
const SKILL_GROUPS: { title: string; note: string; skills: Skill[] }[] = [
  {
    title: "Artificial Intelligence",
    note: "Models & vision",
    skills: [
      { name: "Python" },
      { name: "TensorFlow" },
      { name: "OpenCV" },
      { name: "LLMs", concept: true },
      { name: "Machine Learning", concept: true },
    ],
  },
  {
    title: "Frontend",
    note: "Interfaces & motion",
    skills: [
      { name: "React" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
      { name: "Framer Motion" },
    ],
  },
  {
    title: "Backend",
    note: "APIs & services",
    skills: [
      { name: "Node.js" },
      { name: "Express" },
      { name: "FastAPI" },
      { name: "REST APIs", concept: true },
    ],
  },
  {
    title: "Tools",
    note: "Ship & collaborate",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Figma" },
      { name: "Vercel" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line">
      <div className="container-page py-section">
        <Reveal>
          <SectionHeader
            eyebrow="Skills"
            titleId="skills-title"
            title={
              <>
                Technologies <em className="block text-fg-muted">I work with.</em>
              </>
            }
            aside={
              <p className="font-mono text-eyebrow uppercase lg:text-right">
                <span className="text-fg">Technology</span>
                <span className="mx-3 text-fg-subtle">/</span>
                <span className="italic text-fg-subtle">Concept</span>
              </p>
            }
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-2 border-t border-line md:mt-20 lg:grid-cols-4">
          {SKILL_GROUPS.map((group, index) => (
            <Reveal
              key={group.title}
              delay={index * 0.06}
              className="border-b border-line py-8 odd:border-r odd:pr-4 even:pl-4 sm:odd:pr-8 sm:even:pl-8 lg:border-b-0 lg:border-r lg:px-8 lg:py-10 lg:first:pl-0 lg:last:border-r-0 lg:even:pl-8"
            >
              <p className="font-display text-[clamp(3rem,5vw,4.5rem)] leading-none text-fg-subtle/40">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-6 text-base font-semibold leading-snug text-fg sm:text-lg">{group.title}</h3>
              <p className="mt-1 font-mono text-eyebrow uppercase text-fg-subtle">{group.note}</p>
              <ul aria-label={`${group.title} skills`} className="mt-6 space-y-1">
                {group.skills.map((skill) => (
                  <li key={skill.name}>
                    <span
                      className={`group/skill relative inline-block py-1 text-base leading-snug sm:text-xl ${skill.concept ? "italic text-fg-muted" : "text-fg"}`}
                    >
                      {skill.name}
                      {skill.concept && <span className="sr-only"> (concept)</span>}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out-soft group-hover/skill:scale-x-100"
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
