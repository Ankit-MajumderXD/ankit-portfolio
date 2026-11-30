import communityMark from "../assets/brand/community-mark.webp";
import Reveal from "./ui/Reveal";

type Role = { organisation: string; role: string };

// Community roles supplied by Ankit, names and titles exactly as given (moved
// from the Journey timeline). No confirmed start dates, so none are shown.
const ROLES: Role[] = [
  { organisation: "AWS Student Builder Group – EPCET", role: "Chief Technical Leader" },
  { organisation: "Student Community – EPCET", role: "Vice President" },
  { organisation: "Google Student Ambassador Program 2026", role: "Google Student Ambassador" },
  { organisation: "Unstop Campus", role: "Campus Champion 2026" },
  { organisation: "HackerRank Campus Crew – EPCET", role: "Campus Crew member" },
];

// Dark "ink" band in both themes: breaks the run of light sections and gives
// the community work its own stage.
export default function Community() {
  return (
    <section
      id="community"
      aria-labelledby="community-title"
      className="relative isolate overflow-hidden bg-[#111415] text-[#ecebe6] dark:border-y dark:border-line dark:bg-surface"
    >
      <div className="container-page py-section">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            {/* Ankit's community emblem: black-on-white artwork, inverted
                and screened so only the white mark shows on the ink. */}
            <img
              src={communityMark}
              alt=""
              width={400}
              height={432}
              loading="lazy"
              className="h-16 w-auto contrast-200 invert mix-blend-screen md:h-20"
            />
            <p className="mt-10 font-mono text-eyebrow uppercase text-white/50">
              Community &amp; leadership
            </p>
            <h2 id="community-title" className="mt-4 font-display text-display-lg">
              Building community, <em className="block text-white/55">not just code.</em>
            </h2>
            <p className="mt-6 max-w-[26rem] leading-relaxed text-white/65">
              Student groups and campus programs I'm part of, from leading
              technical teams to representing global developer programs on campus.
            </p>
          </Reveal>

          <ol className="border-t border-white/12 lg:col-span-7">
            {ROLES.map((item, index) => (
              <li key={item.organisation}>
                <Reveal delay={Math.min(index, 3) * 0.05}>
                  <div className="group relative grid grid-cols-[2.25rem_1fr] gap-x-4 border-b border-white/12 py-6 md:grid-cols-[3rem_1fr_auto] md:items-baseline md:py-7">
                    {/* Lime bar grows in on hover */}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-[-1px] left-0 h-px w-full origin-left scale-x-0 bg-[#c6f135] transition-transform duration-500 ease-out-soft group-hover:scale-x-100"
                    />
                    <span className="font-mono text-xs text-white/40">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-xl font-medium leading-snug transition-transform duration-500 ease-out-soft group-hover:translate-x-2 md:text-2xl">
                      {item.organisation}
                    </p>
                    <p className="col-start-2 mt-2 font-mono text-eyebrow uppercase text-[#c6f135] md:col-start-3 md:mt-0 md:text-right">
                      {item.role}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
