import { useState } from 'react';
import { ArrowRight, Box, Menu, X } from 'lucide-react';
import { LINKS } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Work', href: '#projects' },
  { label: 'Stack', href: '#stack' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-gutter-md z-40 px-page-margin pt-gutter-md">
      <nav
        aria-label="Primary Navigation"
        className="max-w-3xl mx-auto bg-surface-dark text-on-surface-dark rounded-full px-gutter-md py-gutter-sm flex items-center justify-between gap-8 shadow-lg border border-surface-dark-elevated"
      >
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-gutter-sm pl-gutter-xs shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-full"
        >
          <span className="w-8 h-8 rounded-full bg-surface-dark-elevated text-accent inline-flex items-center justify-center shrink-0">
            <Box className="w-4 h-4" aria-hidden="true" />
          </span>
          <span className="font-label text-label-lg text-on-surface-dark hidden sm:inline whitespace-nowrap">
            Muhammad Sharif
          </span>
        </a>

        {/* Zone 2: Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-gutter-lg">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-label-lg text-on-surface-dark-muted hover:text-on-surface-dark transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href={LINKS.email}
            className="inline-flex items-center gap-gutter-sm bg-accent text-on-accent font-label text-label-lg px-gutter-lg py-gutter-sm rounded-full transition-transform duration-state-change ease-state-change hover:scale-105 shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface-dark"
          >
            <span>Email me</span>
            <span
              className="w-6 h-6 rounded-full bg-on-accent text-accent inline-flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden w-10 h-10 rounded-full bg-surface-dark-elevated text-on-surface-dark inline-flex items-center justify-center shrink-0 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden max-w-3xl mx-auto mt-gutter-sm bg-surface-dark text-on-surface-dark rounded-lg p-gutter-md border border-surface-dark-elevated shadow-xl flex flex-col gap-gutter-xs">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="font-label text-label-lg text-on-surface-dark-muted hover:text-accent hover:bg-surface-dark-elevated px-gutter-md py-gutter-sm rounded-sm transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
