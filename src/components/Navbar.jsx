import { useState } from "react";
import { PROFILE } from "../data/portfolioData";

const NAV_ITEMS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "GitHub Repo", href: "#portfolio" },
  { label: "Roles", href: "#roles" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        <a
          href="#hero"
          className="font-mono text-base font-bold tracking-tight text-slate-100 transition hover:text-cyan-400 sm:text-lg"
        >
          <span className="text-cyan-400">[</span>
          {PROFILE.name}
          <span className="text-cyan-400">]</span>
        </a>

        {/* Desktop & Laptop Links (lg+) */}
        <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-sm font-medium text-slate-300 transition hover:text-cyan-400"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-cyan-300 transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-500/20 hover:shadow-[0_0_18px_rgba(34,211,238,0.28)]"
            >
              GitHub ↗
            </a>
          </li>
        </ul>

        {/* Mobile & Tablet Menu Toggle (< lg) */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-400 lg:hidden"
        >
          {menuOpen ? (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile & Tablet Dropdown (< lg) */}
      {menuOpen && (
        <div className="border-t border-slate-800 bg-slate-950 px-4 py-4 sm:px-6 lg:hidden">
          <ul className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-md px-2 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-slate-900 hover:text-cyan-400"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-1">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-block rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-2 font-mono text-xs font-semibold text-cyan-300"
              >
                GitHub Repository ↗
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
