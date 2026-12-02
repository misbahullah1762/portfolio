import { PROFILE, REPO_STRUCTURE, REPORT_TEMPLATE_SECTIONS } from "../data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

export default function Portfolio() {
  return (
    <section id="portfolio" className="border-b border-slate-800/80 bg-slate-900/30 py-12 sm:py-16 lg:py-20">
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            04 // GitHub Documentation
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            GitHub Portfolio &amp; Report Structure
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Every lab is organized with reproducible documentation, sanitized screenshots, and
            structured security reports.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2">
          {/* Repository Structure */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
              <h3 className="break-all font-mono text-sm font-semibold text-white">
                Cyber-Security-Portfolio/
              </h3>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-cyan-400 hover:underline"
              >
                Open Repo ↗
              </a>
            </div>

            <div className="mt-4 space-y-3 font-mono text-xs sm:text-sm">
              {REPO_STRUCTURE.map((entry) => (
                <div key={entry.name} className="rounded-lg border border-slate-800/70 bg-slate-900/50 p-3">
                  <div className="flex items-center gap-2 font-semibold text-cyan-300">
                    <span>{entry.type === "folder" ? "📁" : "📄"}</span>
                    <span>{entry.name}</span>
                  </div>
                  {entry.note && <p className="mt-1 text-xs text-slate-400">{entry.note}</p>}
                  {entry.children && (
                    <ul className="mt-2 space-y-1 pl-6 text-xs text-slate-400">
                      {entry.children.map((child) => (
                        <li key={child}>├── {child}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Standard Report Template */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
            <h3 className="text-lg font-bold text-white">Standard Project Report Template</h3>
            <p className="mt-2 text-sm text-slate-400">
              Each lab report follows an 8-part structure to keep findings clear, honest, and
              verifiable:
            </p>

            <ol className="mt-5 space-y-2.5">
              {REPORT_TEMPLATE_SECTIONS.map((section, idx) => (
                <li
                  key={section}
                  className="flex items-center gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 px-4 py-2.5 text-sm text-slate-200"
                >
                  <span className="font-mono text-xs font-bold text-emerald-400">
                    0{idx + 1}
                  </span>
                  <span>{section}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
