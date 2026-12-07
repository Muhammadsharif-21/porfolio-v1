import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';

const BENTO_HEADLINE_WORDS =
  'Shipping clean software is just the start. I build backends with strong auth, containerization, and CI checks so projects stay reliable in production.'.split(
    /\s+/
  );

const CERTIFICATIONS = [
  'Harvard CS50P (Python · edX)',
  'GitByBit Part 1: Git & GitHub',
  'SQL: BroCode & SQLBolt',
];

export function EducationBentoSection() {
  const academicsCardRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLParagraphElement>(null);
  const [litWordCount, setLitWordCount] = useState(BENTO_HEADLINE_WORDS.length);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const onScrollUpdate = () => {
      ticking = false;
      const vh = window.innerHeight || 800;

      if (academicsCardRef.current) {
        const rect = academicsCardRef.current.getBoundingClientRect();
        const p = Math.min(Math.max((vh - rect.top) / (vh * 0.7), 0), 1);
        const scale = 0.96 + p * 0.04;
        academicsCardRef.current.style.transform = `scale(${scale.toFixed(4)})`;
      }

      if (headlineRef.current) {
        const rect = headlineRef.current.getBoundingClientRect();
        const start = vh * 0.85;
        const end = vh * 0.3;
        const p = Math.min(Math.max((start - rect.top) / (start - end), 0), 1);
        setLitWordCount(Math.floor(p * BENTO_HEADLINE_WORDS.length) + 1);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScrollUpdate);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Dark Obsidian Academics & Certifications Highlight Card */}
      <section id="education" className="py-section">
        <div className="max-w-6xl mx-auto px-page-margin">
          <div
            ref={academicsCardRef}
            className="bg-surface-dark text-on-surface-dark rounded-xl p-gutter-xl md:p-section flex flex-col items-center text-center gap-gutter-xl will-change-transform"
          >
            <span className="font-label text-label-sm uppercase text-accent">
              ACADEMICS &amp; CERTIFICATIONS
            </span>

            <blockquote className="max-w-3xl">
              <p className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface-dark text-balance">
                &ldquo;BS Artificial Intelligence at Sindh University, reinforced by Harvard CS50P
                and hands-on SQL &amp; Git engineering.&rdquo;
              </p>
            </blockquote>

            <div className="flex flex-col items-center gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-on-surface-dark-muted">
                2ND YEAR · 4TH SEMESTER · HYDERABAD, PAKISTAN
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-label-lg font-label text-on-surface-dark">
              {CERTIFICATIONS.map((cert, idx) => (
                <span key={cert} className="inline-flex items-center gap-4">
                  {idx > 0 && (
                    <span className="text-on-surface-dark-muted" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <span className={idx === 0 ? 'text-accent' : 'text-on-surface-dark'}>{cert}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Two-Card Bento Split */}
      <section className="py-section">
        <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
          <p
            ref={headlineRef}
            className="font-headline text-headline-md text-on-surface text-center max-w-3xl mx-auto text-balance"
          >
            {BENTO_HEADLINE_WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="transition-opacity duration-180 ease-out"
                style={{ opacity: idx < litWordCount ? 1 : 0.25 }}
              >
                {idx > 0 ? ' ' : ''}
                {word}
              </span>
            ))}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {/* Left Bento Card */}
            <article className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col justify-between h-full">
              <div className="bg-primary text-on-primary p-gutter-lg flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase text-accent">
                  ENGINEERING STANDARDS
                </span>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-label-sm font-label text-on-primary">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                    <span>JWT &amp; bcrypt</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                    <span>Docker Compose</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                    <span>GitHub Actions CI</span>
                  </span>
                </div>
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-md">
                <h3 className="font-headline text-headline-md text-on-surface">
                  Production-ready backends.
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Ownership enforcement, Gunicorn WSGI serving, and automated CI pipelines built
                  into every full-stack project.
                </p>
              </div>
            </article>

            {/* Right Bento Card */}
            <article className="bg-surface-container-low border border-outline-variant rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase text-primary">
                  TARGET ROLES · 2026
                </span>
                <span
                  className="w-10 h-10 rounded-full bg-accent text-on-accent inline-flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <Sparkles className="w-4 h-4" />
                </span>
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-headline-md text-on-surface">
                  AI Application &amp; Backend Internships
                </h3>
                <p className="font-body text-body-md text-on-surface-variant">
                  Looking to join engineering teams working on Python/Flask APIs, Node.js services,
                  and Claude API-powered applications.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-label-sm font-label text-on-surface-variant">
                <span className="text-on-surface">SWE Intern</span>
                <span aria-hidden="true">·</span>
                <span className="text-on-surface">Junior Backend</span>
                <span aria-hidden="true">·</span>
                <span className="text-on-surface">AI App Engineering</span>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
