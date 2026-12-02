import { PROFILE } from "../data/portfolioData";
import RevealOnScroll from "./RevealOnScroll";

export default function Contact() {
  const hasLinkedIn = Boolean(PROFILE.linkedinUrl);
  const hasEmail = Boolean(PROFILE.email);

  return (
    <section id="contact" className="bg-slate-900/40 py-12 sm:py-16 lg:py-20">
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl sm:mb-10">
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-400">
            06 // Connect
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            Contact &amp; Professional Links
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            {PROFILE.location}. Reach out for entry-level roles, internships, or lab collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {/* GitHub */}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-slate-800 bg-slate-950/80 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:shadow-[0_0_24px_rgba(34,211,238,0.18)] sm:p-6"
          >
            <span className="font-mono text-xs font-semibold text-cyan-400">GITHUB</span>
            <h3 className="mt-2 break-words text-lg font-bold text-white group-hover:text-cyan-300">
              Cyber-Security-Portfolio
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Explore documented labs, markdown notes, and project reports.
            </p>
            <span className="mt-4 inline-block font-mono text-xs text-cyan-400">
              github.com/misbahullah1762 ↗
            </span>
          </a>

          {/* LinkedIn */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5 sm:p-6">
            <span className="font-mono text-xs font-semibold text-cyan-400">LINKEDIN</span>
            <h3 className="mt-2 text-lg font-bold text-white">LinkedIn Profile</h3>
            <p className="mt-2 text-sm text-slate-400">
              Professional network, certifications, and learning updates.
            </p>
            {hasLinkedIn ? (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block break-all font-mono text-xs text-cyan-400 hover:underline"
              >
                View LinkedIn Profile ↗
              </a>
            ) : (
              <span className="mt-4 inline-block rounded border border-dashed border-amber-500/40 bg-amber-500/10 px-2.5 py-1 font-mono text-xs text-amber-300">
                [Add your LinkedIn profile URL]
              </span>
            )}
          </div>

          {/* Email */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5 sm:col-span-2 sm:p-6 lg:col-span-1">
            <span className="font-mono text-xs font-semibold text-cyan-400">EMAIL</span>
            <h3 className="mt-2 text-lg font-bold text-white">Direct Email</h3>
            <p className="mt-2 text-sm text-slate-400">
              For internship inquiries, junior analyst roles, or project discussions.
            </p>
            {hasEmail ? (
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-4 inline-block break-all font-mono text-xs text-cyan-400 hover:underline"
              >
                {PROFILE.email}
              </a>
            ) : (
              <span className="mt-4 inline-block rounded border border-dashed border-amber-500/40 bg-amber-500/10 px-2.5 py-1 font-mono text-xs text-amber-300">
                [Add professional email]
              </span>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
          <p className="font-mono text-slate-400">
            {PROFILE.name} · {PROFILE.tagline}
          </p>
          <p className="mt-2">
            Built with React JS &amp; Tailwind CSS · Static front-end portfolio (no Python backend)
          </p>
        </footer>
      </RevealOnScroll>
    </section>
  );
}
