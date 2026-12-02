import profileImg from "../assets/profile.jpeg";
import { PROFILE } from "../data/portfolioData";

const HEADING_PREFIX = "Hi, I'm ";
const HEADING_NAME = "Misbah Ullah";

function RevealText({ text, startIndex = 0, stepMs = 30 }) {
  const words = text.split(" ");
  let charOffset = startIndex;

  return words.map((word, wordIdx) => {
    const wordStart = charOffset;
    charOffset += word.length + 1;

    return (
      <span key={`${word}-${wordIdx}`} className="inline-block whitespace-nowrap">
        {word.split("").map((char, idx) => (
          <span
            key={`${wordIdx}-${idx}`}
            style={{ animationDelay: `${(wordStart + idx) * stepMs}ms` }}
            className="animate-letter-reveal"
          >
            {char}
          </span>
        ))}
        {wordIdx < words.length - 1 ? (
          <span
            style={{ animationDelay: `${(wordStart + word.length) * stepMs}ms` }}
            className="animate-letter-reveal"
          >
            {"\u00A0"}
          </span>
        ) : null}
      </span>
    );
  });
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="cyber-grid relative overflow-hidden border-b border-slate-800/80 py-12 sm:py-20 lg:py-28"
    >
      {/* Gentle animated cyan background glow */}
      <div
        aria-hidden="true"
        className="animate-gentle-glow pointer-events-none absolute -top-24 left-1/2 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl sm:h-[28rem] sm:w-[28rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-10 h-64 w-64 rounded-full bg-cyan-400/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse items-center justify-between gap-8 sm:gap-10 lg:flex-row lg:items-center">
          <div className="w-full max-w-2xl text-center lg:text-left">
            {/* Terminal-style prompt badge */}
            <div className="animate-fade-in mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-slate-800 bg-slate-900/90 px-3.5 py-1.5 font-mono text-[11px] text-cyan-300 shadow-sm sm:mb-6 sm:px-4 sm:text-xs">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
              <span className="truncate">misbahullah@cybersec:~$ whoami</span>
            </div>

            <h1
              aria-label={`${HEADING_PREFIX}${HEADING_NAME}`}
              className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              <span aria-hidden="true">
                <RevealText text={HEADING_PREFIX} startIndex={0} />
                <span className="animate-heading-glow text-cyan-400">
                  <RevealText text={HEADING_NAME} startIndex={HEADING_PREFIX.length} />
                </span>
              </span>
            </h1>

            <p className="animate-fade-in-delay-1 mt-3 font-mono text-xs font-medium text-emerald-400 sm:mt-4 sm:text-sm md:text-base">
              {PROFILE.tagline}
            </p>

            <p className="animate-fade-in-delay-2 mt-4 text-sm leading-relaxed text-slate-300 sm:mt-6 sm:text-base lg:text-lg">
              {PROFILE.portfolioObjective}
            </p>

            <div className="animate-fade-in-delay-3 mt-7 flex flex-col items-stretch justify-center gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 lg:justify-start">
              <a
                href="#projects"
                className="rounded-lg bg-cyan-500 px-5 py-3 text-center text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.45)]"
              >
                Explore Projects
              </a>
              <a
                href="#contact"
                className="rounded-lg border border-slate-700 bg-slate-900/80 px-5 py-3 text-center text-sm font-semibold text-slate-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/70 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.22)]"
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
          <div className="animate-fade-in-delay-2 shrink-0">
            <div className="relative rounded-full border-2 border-cyan-500/40 bg-white p-1 shadow-[0_0_32px_rgba(34,211,238,0.18)] transition-all duration-500 hover:border-cyan-400/70 hover:shadow-[0_0_40px_rgba(34,211,238,0.3)] sm:p-1.5">
              <img
                src={profileImg}
                alt={`${HEADING_NAME} — Cybersecurity Portfolio`}
                className="h-36 w-36 rounded-full bg-white object-cover sm:h-48 sm:w-48 md:h-52 md:w-52 lg:h-64 lg:w-64"
              />
            </div>
          </div>
        </div>

        {/* Quick highlight cards */}
        <div className="animate-fade-in-delay-3 mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-4 sm:gap-4">
          {[
            { value: "CEH v13", label: "Training / Cert" },
            { value: "BSCS", label: "Student" },
            { value: "4 Labs", label: "Documented" },
            { value: "Agentic AI", label: "Exploring" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 backdrop-blur-sm transition-all duration-300 hover:border-cyan-500/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.12)] sm:p-4"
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
