import { projects } from "../data/projects";
import { PROJECT_VISUALS } from "../data/projectVisuals";
import Eyebrow from "./ui/Eyebrow";
import FrostedFolderLookbook, {
  type FolderSheet,
} from "./ui/frosted-folder-lookbook";
import ProjectIndex from "./ProjectIndex";

// Each project becomes a print in the folder, linking to its case study.
const SHEETS: FolderSheet[] = projects.map((project, index) => {
  const look = PROJECT_VISUALS[project.id];
  return {
    image: project.image,
    alt: `${project.title} project visual`,
    imageWidth: look?.width,
    imageHeight: look?.height,
    focus: look?.focus,
    code: String(index + 1).padStart(2, "0"),
    title: project.title,
    detail: project.status,
    description: project.description,
    tags: project.tech,
    href: `/projects/${project.id}`,
    linkHint: ", read case study",
  };
});

export default function Projects() {
  const count = String(projects.length).padStart(2, "0");

  return (
    <section id="projects" aria-labelledby="projects-title">
      {/* Less top padding: the hero already ends with a rule and spacing. */}
      <div className="container-page pb-section pt-12 md:pt-16">
        <header className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow>Featured Products · {count}</Eyebrow>
            <h2
              id="projects-title"
              className="mt-4 font-display text-display-lg text-fg"
            >
              Building products{" "}
              <em className="block text-fg-muted">with purpose.</em>
            </h2>
          </div>
          <p className="max-w-[34rem] leading-relaxed text-fg-muted lg:col-span-5">
            Every project starts with a real-world problem. My focus is on
            combining AI, modern web technologies, and thoughtful product
            design to build solutions that create meaningful impact.
          </p>
        </header>

        {/* The folder is a dark "table" in both themes: the frosted plastic
            only reads against a dark surface. */}
        <div className="mt-16 overflow-hidden rounded-panel border border-line shadow-card md:mt-20">
          <FrostedFolderLookbook
            sheets={SHEETS}
            title="Selected Work"
            subtitle={`Featured products · ${count}`}
            line="AI · Product · Web"
            footer="Ankit Majumder"
            wordmark="Works"
            openLabel="Open projects"
            closeLabel="Close projects"
            background="#0e1011"
            height="clamp(620px, 86svh, 860px)"
          />
        </div>

        {/* Scannable index under the lookbook: names, statuses, and a
            direct path into every case study. */}
        <div className="mt-16 md:mt-24">
          <div className="mb-6 flex items-baseline justify-between gap-6">
            <Eyebrow>Index</Eyebrow>
            <p className="font-mono text-eyebrow uppercase text-fg-subtle">
              Case studies · {count}
            </p>
          </div>
          <ProjectIndex />
        </div>
      </div>
    </section>
  );
}
