import { PROJECTS } from "../data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

export default function Projects() {
  return (
    <section id="projects" className="border-b border-slate-800/80 bg-slate-950 py-12 sm:py-16 lg:py-20">
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            03 // Practical Labs &amp; Notes
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Cybersecurity Projects
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Hands-on labs conducted strictly in authorized virtual environments. No fabricated
            findings or real-world target data.
          </p>
        </div>

        {/* Integrity notice */}
        <div className="mb-8 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-200 sm:text-sm">
          <strong className="font-semibold text-amber-300">Ethical Lab Standard:</strong> All
          assessments are performed on self-owned virtual lab systems. Evidence placeholders mark
          where sanitized screenshots and lab outputs belong.
        </div>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-[0_0_28px_rgba(34,211,238,0.18)] sm:p-6 lg:p-7"
            >
              <div>
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-cyan-400">
                    PROJECT {project.number} · {project.badge}
                  </span>
                  <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-bold text-white sm:text-2xl">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.objective}</p>

                {/* Scope & Methodology */}
                <div className="mt-5 space-y-2 rounded-xl border border-slate-800/90 bg-slate-950/60 p-4 text-xs text-slate-400">
                  <p>
                    <span className="font-semibold text-slate-200">Authorized Scope: </span>
                    {project.scope}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-200">Methodology: </span>
                    {project.methodology}
                  </p>
                </div>

                {/* Tools */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-cyan-500/20 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs text-cyan-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Evidence Checklist */}
                <div className="mt-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Portfolio Evidence
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
                    {project.evidence.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1 text-emerald-400">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Screenshot Placeholder */}
                <div className="mt-5 rounded-xl border border-dashed border-slate-700 bg-slate-950/50 p-4 text-center font-mono text-xs text-slate-500">
                  {project.screenshotPlaceholder}
                </div>
              </div>

              {/* Footer */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
                <span className="break-all font-mono text-xs text-slate-500">{project.repoPath}</span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-2 font-mono text-xs font-semibold text-cyan-300 transition-all duration-300 hover:border-cyan-400/70 hover:bg-slate-800 hover:shadow-[0_0_18px_rgba(34,211,238,0.25)]"
                >
                  View on GitHub ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
