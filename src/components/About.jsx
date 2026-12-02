import profileImg from "../assets/profile.jpeg";
import { PROFILE } from "../data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

export default function About() {
  return (
    <section id="about" className="border-b border-slate-800/80 bg-slate-950 py-12 sm:py-16 lg:py-20">
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            01 // Professional Profile
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            About Me
          </h2>
        </div>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-3">
          {/* Left Identity Card */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6">
            <div className="inline-block rounded-full border-2 border-cyan-500/40 bg-white p-1 shadow-lg shadow-cyan-500/10">
              <img
                src={profileImg}
                alt={`${PROFILE.name} profile`}
                className="h-24 w-24 rounded-full bg-white object-cover"
              />
            </div>
            <h3 className="mt-4 text-xl font-bold text-white">{PROFILE.name}</h3>
            <p className="mt-1 font-mono text-xs text-slate-400">{PROFILE.location}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {["CEH v13", "BSCS Student", "Cybersecurity Learner", "Agentic AI"].map((badge) => (
                <span
                  key={badge}
                  className="rounded-md border border-slate-700 bg-slate-800/80 px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {badge}
                </span>
              ))}
            </div>

            <div className="mt-6 border-t border-slate-800 pt-5">
              <p className="text-xs leading-relaxed text-slate-400">
                Committed to ethical security practices: authorized lab testing only, accurate skill
                representation, and clear documentation.
              </p>
            </div>
          </div>

          {/* Right Summary & Career Objective */}
          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-cyan-400">Profile Summary</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {PROFILE.aboutSummary}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-emerald-400">Career Objective</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {PROFILE.careerObjective}
              </p>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
