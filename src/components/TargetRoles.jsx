import { TARGET_ROLES } from "../data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

export default function TargetRoles() {
  return (
    <section id="roles" className="border-b border-slate-800/80 bg-slate-950 py-12 sm:py-16 lg:py-20">
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            05 // Opportunities
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Target Roles
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            Open to entry-level positions, internships, and trainee roles where I can contribute
            responsibly and continue growing.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TARGET_ROLES.map((role) => (
            <div
              key={role.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:shadow-[0_0_22px_rgba(34,211,238,0.14)]"
            >
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <h3 className="text-base font-semibold text-white">{role.title}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{role.note}</p>
            </div>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
