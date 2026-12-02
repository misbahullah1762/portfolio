import { SKILLS } from "../data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

export default function Skills() {
  return (
    <section id="skills" className="border-b border-slate-800/80 bg-slate-900/30 py-12 sm:py-16 lg:py-20">
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            02 // Core Capabilities
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Skills &amp; Tools
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Foundational cybersecurity skills honestly labeled by current learning and lab-practice
            stage.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {SKILLS.map((skill) => (
            <div
              key={skill.area}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:shadow-[0_0_24px_rgba(34,211,238,0.14)] sm:p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-white">{skill.area}</h3>
                  <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                    {skill.level}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{skill.description}</p>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                {skill.tools.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-md bg-slate-950/80 px-2.5 py-1 font-mono text-xs text-cyan-300 ring-1 ring-slate-800"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
