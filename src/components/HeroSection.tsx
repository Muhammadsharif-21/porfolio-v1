import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { CORE_TECHNOLOGIES, HERO_SLIDES, LINKS, ProjectKey } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onSelectProject: (key: ProjectKey) => void;
}

export function HeroSection({ onSelectProject }: HeroSectionProps) {
  const heroStripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const updateParallax = () => {
      ticking = false;
      if (!heroStripRef.current) return;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const progress = Math.min(Math.max(scrollY / 600, 0), 1);
      heroStripRef.current.style.transform = `translateY(${(-progress * 20).toFixed(1)}px) scale(${(1 - progress * 0.03).toFixed(4)})`;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="pt-section pb-section-lg overflow-hidden">
      <div className="max-w-5xl mx-auto px-page-margin text-center flex flex-col items-center gap-gutter-xl">
        {/* Clean Editorial Kicker */}
        <p className="hero-animate font-label text-label-sm uppercase tracking-wider text-on-surface-variant">
          AI Student · Sindh University
        </p>

        {/* Display Headline */}
        <h1 className="hero-animate hero-delay-1 font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance max-w-4xl">
          I turn data &amp; ideas into <span className="text-primary">Software.</span>
        </h1>

        {/* Flowing Showcase Strip */}
        <div
          ref={heroStripRef}
          className="hero-animate hero-delay-2 w-full overflow-hidden py-gutter-md will-change-transform"
        >
          <div className="websites-marquee-track gap-gutter-lg items-center">
            {/* Track 1 */}
            <div className="flex items-center gap-gutter-lg pr-gutter-lg">
              {HERO_SLIDES.map((slide) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => onSelectProject(slide.projectKey)}
                  aria-label={`Inspect ${slide.alt}`}
                  className={`${slide.widthClass} shrink-0 rounded-lg overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-sm ${slide.tiltClass} transition-transform duration-surface-enter hover:rotate-0 hover:-translate-y-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`}
                >
                  <ResilientImage
                    src={slide.image}
                    alt={slide.alt}
                    className={`w-full ${slide.aspectClass} object-cover`}
                  />
                </button>
              ))}
            </div>

            {/* Track 2 (Seamless Loop) */}
            <div className="flex items-center gap-gutter-lg pr-gutter-lg" aria-hidden="true">
              {HERO_SLIDES.map((slide) => (
                <div
                  key={`${slide.id}-dup`}
                  className={`${slide.widthClass} shrink-0 rounded-lg overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-sm ${slide.tiltClass}`}
                >
                  <ResilientImage
                    src={slide.image}
                    alt=""
                    className={`w-full ${slide.aspectClass} object-cover`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Lead Paragraph */}
        <p className="hero-animate hero-delay-3 font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
          BS Artificial Intelligence student building backends and full-stack apps with Python, Flask,
          and Node.js. Working toward an AI application engineering internship.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="hero-animate hero-delay-4 flex flex-wrap items-center justify-center gap-gutter-md">
          <a
            href={LINKS.email}
            className="inline-flex items-center gap-gutter-sm bg-accent text-on-accent font-label text-label-lg px-gutter-lg py-gutter-sm rounded-full transition-transform duration-state-change ease-state-change hover:scale-105 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>Email me</span>
            <span
              className="w-7 h-7 rounded-full bg-surface-dark text-on-surface-dark inline-flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </a>

          <a
            href="#projects"
            className="inline-flex items-center gap-gutter-xs text-on-surface font-label text-label-lg px-gutter-md py-gutter-sm rounded-full hover:bg-surface-container-low transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>View projects</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* Core Technologies Marquee Strip */}
        <div className="w-full pt-gutter-xl border-t border-outline-variant flex flex-col items-center gap-gutter-md overflow-hidden">
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            CORE TECHNOLOGIES
          </span>
          <div className="w-full overflow-hidden">
            <div className="marquee-track gap-gutter-xl items-center text-on-surface-variant">
              <div className="flex items-center gap-gutter-xl pr-gutter-xl">
                {CORE_TECHNOLOGIES.map((tech) => (
                  <span key={tech} className="font-title text-title-lg whitespace-nowrap shrink-0">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-gutter-xl pr-gutter-xl" aria-hidden="true">
                {CORE_TECHNOLOGIES.map((tech) => (
                  <span
                    key={`${tech}-dup`}
                    className="font-title text-title-lg whitespace-nowrap shrink-0"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
