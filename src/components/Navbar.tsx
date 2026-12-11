import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onReplayIntro: () => void;
}

const navLinks = [
  { href: '#story', label: 'Hamari Kahani' },
  { href: '#letters', label: 'Letters' },
  { href: '#reasons', label: '50 Reasons' },
  { href: '#games', label: 'Games' },
  { href: '#music', label: 'Music' },
];

export const Navbar: React.FC<NavbarProps> = ({ onReplayIntro }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sky-200/10 bg-[#060d1f]/85 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 py-3.5 sm:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 sm:text-2xl"
        >
          Naina&apos;s Universe
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-sky-100/75 transition-colors hover:text-sky-300 whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#cake"
            className="hidden rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Birthday Cake 🎂
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sky-200/15 bg-slate-900/70 text-sky-100 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-sky-200/10 bg-[#071028] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-sky-100/90 hover:bg-sky-500/10 hover:text-sky-300"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#cake"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-sky-300 hover:bg-sky-500/10"
            >
              Birthday Cake 🎂
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onReplayIntro();
              }}
              className="mt-1 rounded-lg border border-sky-300/20 px-3 py-2 text-left text-xs font-medium text-sky-200/80 hover:bg-sky-500/10"
            >
              Replay Eyes Intro 👀
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
