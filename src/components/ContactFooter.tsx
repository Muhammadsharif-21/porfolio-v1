import { useEffect, useRef } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { LINKS } from '../data/portfolioData';

export function ContactFooter() {
  const leftWordRef = useRef<HTMLSpanElement>(null);
  const rightWordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const updateWordmark = () => {
      ticking = false;
      if (!leftWordRef.current || !rightWordRef.current) return;
      const vh = window.innerHeight || 800;
      const rect = leftWordRef.current.getBoundingClientRect();
      const p = Math.min(Math.max((vh - rect.top) / (vh * 0.8), 0), 1);
      const offset = (1 - p) * 28;
      leftWordRef.current.style.transform = `translateX(${(-offset).toFixed(1)}px)`;
      rightWordRef.current.style.transform = `translateX(${offset.toFixed(1)}px)`;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateWordmark);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Giant Split Wordmark + Dark CTA Banner */}
      <section id="contact" className="pt-section pb-section-lg">
        <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-lg">
          {/* Oversized Split Wordmark */}
          <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-md overflow-hidden">
            <div className="flex items-baseline justify-between gap-gutter-md">
              <span
                ref={leftWordRef}
                className="font-display text-display-lg-mobile md:text-display-lg text-on-surface will-change-transform"
              >
                Muhammad
              </span>
              <span
                ref={rightWordRef}
                className="font-display text-display-lg-mobile md:text-display-lg text-on-surface will-change-transform"
              >
                Sharif
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                AI &amp; BACKEND ENGINEER
              </span>
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                HYDERABAD, PAKISTAN
              </span>
            </div>
          </div>

          {/* Dark CTA Card */}
          <div className="bg-surface-dark text-on-surface-dark rounded-xl p-gutter-xl md:p-section text-center flex flex-col items-center gap-gutter-lg">
            <span className="font-label text-label-sm uppercase text-accent">
              OPEN FOR INTERNSHIPS &amp; JUNIOR ROLES
            </span>

            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface-dark text-balance max-w-2xl">
              HAVE AN IDEA OR ROLE? LET&apos;S <span className="text-accent">BUILD IT.</span>
            </h2>

            <p className="font-body text-body-md text-on-surface-dark-muted max-w-md text-pretty">
              Reach out directly for software engineering internships, backend roles, or AI
              application engineering work.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-gutter-md">
              <a
                href={LINKS.email}
                className="inline-flex items-center gap-gutter-sm bg-accent text-on-accent font-label text-label-lg px-gutter-lg py-gutter-sm rounded-full transition-transform duration-state-change hover:scale-105 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-surface-dark"
              >
                <span>Email me</span>
                <span
                  className="w-7 h-7 rounded-full bg-on-accent text-accent inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <a
                href={LINKS.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs text-on-surface-dark font-label text-label-lg px-gutter-md py-gutter-sm rounded-full hover:bg-surface-dark-elevated transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Download CV</span>
                <Download className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Footer */}
      <footer className="bg-surface-dark text-on-surface-dark py-section border-t border-surface-dark-elevated">
        <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
            <div className="md:col-span-5 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-on-surface-dark">
                MUHAMMAD SHARIF · PORTFOLIO
              </span>
              <p className="font-body text-body-sm text-on-surface-dark-muted max-w-xs">
                © 2026 Muhammad Sharif. Hyderabad, Sindh, Pakistan.
              </p>
            </div>

            <div className="md:col-span-2 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-on-surface-dark-muted">
                NAVIGATION
              </span>
              <a
                href="#projects"
                className="font-body text-body-sm text-on-surface-dark hover:text-accent transition-colors"
              >
                Work
              </a>
              <a
                href="#stack"
                className="font-body text-body-sm text-on-surface-dark hover:text-accent transition-colors"
              >
                Stack
              </a>
              <a
                href="#about"
                className="font-body text-body-sm text-on-surface-dark hover:text-accent transition-colors"
              >
                About
              </a>
              <a
                href="#education"
                className="font-body text-body-sm text-on-surface-dark hover:text-accent transition-colors"
              >
                Education
              </a>
            </div>

            <div className="md:col-span-2 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-on-surface-dark-muted">
                CONNECT
              </span>
              <a
                href={LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-sm text-on-surface-dark hover:text-accent transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-sm text-on-surface-dark hover:text-accent transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>

            <div className="md:col-span-3 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm uppercase text-on-surface-dark-muted">
                CONTACT
              </span>
              <a
                href={LINKS.email}
                className="font-body text-body-sm text-on-surface-dark hover:text-accent transition-colors break-all"
              >
                {LINKS.emailRaw}
              </a>
              <a
                href={LINKS.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-body-sm text-accent hover:underline"
              >
                Download CV ↗
              </a>
            </div>
          </div>

          <div className="pt-gutter-lg border-t border-surface-dark-elevated flex items-center justify-between">
            <span className="font-label text-label-sm uppercase text-on-surface-dark-muted">
              BS ARTIFICIAL INTELLIGENCE
            </span>
            <a
              href="#top"
              className="font-label text-label-sm uppercase text-on-surface-dark hover:text-accent transition-colors"
            >
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
