import profileImg from "../assets/profile.jpeg";
import { PROFILE } from "../data/portfolioData";

export default function Hero() {
  return (
    <section
      id="hero"
      className="cyber-grid relative overflow-hidden border-b border-slate-800/80 py-12 sm:py-20 lg:py-28"
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse items-center justify-between gap-8 sm:gap-10 lg:flex-row lg:items-center">
          <div className="w-full max-w-2xl text-center lg:text-left">
            {/* Terminal-style prompt badge */}
            <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-slate-800 bg-slate-900/90 px-3.5 py-1.5 font-mono text-[11px] text-cyan-300 shadow-sm sm:mb-6 sm:px-4 sm:text-xs">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
              <span className="truncate">misbahullah@cybersec:~$ whoami</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Hi, I&apos;m <span className="text-cyan-400">{PROFILE.name}</span>
            </h1>

            <p className="mt-3 font-mono text-xs font-medium text-emerald-400 sm:mt-4 sm:text-sm md:text-base">
              {PROFILE.tagline}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:mt-6 sm:text-base lg:text-lg">
              {PROFILE.portfolioObjective}
            </p>

            <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 lg:justify-start">
              <a
                href="#projects"
                className="rounded-lg bg-cyan-500 px-5 py-3 text-center text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400"
              >
                Explore Projects
              </a>
              <a
                href="#contact"
                className="rounded-lg border border-slate-700 bg-slate-900/80 px-5 py-3 text-center text-sm font-semibold text-slate-200 transition hover:border-cyan-500/60 hover:text-cyan-300"
              >
                Contact &amp; Links
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 text-center font-mono text-sm font-medium text-slate-400 underline decoration-slate-700 underline-offset-4 transition hover:text-cyan-400 hover:decoration-cyan-400"
              >
                GitHub Portfolio ↗
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="shrink-0">
            <div className="relative rounded-full border-2 border-cyan-500/40 bg-white p-1 shadow-2xl shadow-cyan-500/15 sm:p-1.5">
              <img
                src={profileImg}
                alt={`${PROFILE.name} — Cybersecurity Portfolio`}
                className="h-36 w-36 rounded-full bg-white object-cover sm:h-48 sm:w-48 md:h-52 md:w-52 lg:h-64 lg:w-64"
              />
            </div>
          </div>
        </div>

        {/* Quick highlight cards */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-4 sm:gap-4">
          {[
            { value: "CEH v13", label: "Training / Cert" },
            { value: "BSCS", label: "Student" },
            { value: "4 Labs", label: "Documented" },
            { value: "Agentic AI", label: "Exploring" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 backdrop-blur-sm sm:p-4"
            >
              <div className="font-mono text-base font-bold text-cyan-400 sm:text-lg lg:text-xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
