import { ArrowRight, ArrowUpRight, Briefcase, Code2, Mail } from 'lucide-react';
import { LINKS, PORTRAIT_IMAGE } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="py-section-lg">
      <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
          <p className="font-label text-label-sm uppercase tracking-wider text-primary">
            Available for internships &amp; junior roles
          </p>

          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            Hello, I&apos;m <span className="text-primary">Muhammad Sharif</span>
          </h2>

          <p className="font-title text-title-lg text-on-surface">
            BS Artificial Intelligence Student · Sindh University
          </p>

          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Currently in my 2nd year (4th semester) in Hyderabad, Pakistan. My coursework spans
            Machine Learning, Data Structures &amp; Algorithms, 8086 Assembly, Software Engineering,
            Information Security, and Digital Logic Design.
          </p>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href={LINKS.email}
              className="inline-flex items-center gap-gutter-sm bg-accent text-on-accent font-label text-label-lg px-gutter-lg py-gutter-sm rounded-full transition-transform duration-state-change hover:scale-105 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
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
              href={LINKS.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs text-on-surface font-label text-label-lg px-gutter-md py-gutter-sm rounded-full hover:bg-surface-container-low transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>Download CV</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="flex items-center gap-gutter-sm pt-gutter-xs">
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant inline-flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Code2 className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant inline-flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Briefcase className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={LINKS.email}
              aria-label="Send email"
              className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant inline-flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Hanging Lanyard ID Badge */}
        <div className="lg:col-span-5 flex flex-col items-center badge-pendulum reveal-item">
          <div className="w-1.5 h-12 bg-surface-dark rounded-t-full" />
          <div className="w-12 h-3 bg-accent rounded-full -mt-1 z-10 border border-on-accent" />
          <div className="w-full max-w-xs bg-surface-container-lowest border border-outline-variant rounded-xl p-gutter-lg shadow-lg -mt-1.5 flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm uppercase text-primary">ENGINEER PASS</span>
              <span className="font-mono text-label-sm tabular-nums text-on-surface-variant">
                2026
              </span>
            </div>
            <div className="rounded-lg overflow-hidden bg-surface-container-low border border-outline-variant">
              <ResilientImage
                src={PORTRAIT_IMAGE}
                alt="Portrait of Muhammad Sharif"
                fallbackTitle="Muhammad Sharif"
                className="w-full aspect-[3/4] object-cover"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-title text-title-lg text-on-surface">Muhammad Sharif</span>
              <span className="font-body text-body-sm text-on-surface-variant">
                AI &amp; Backend Engineer · Sindh University
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
