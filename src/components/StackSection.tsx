import { ArrowRight, Download } from 'lucide-react';
import { LINKS, ProjectKey, STACK_ROWS } from '../data/portfolioData';

interface StackSectionProps {
  onSelectProject: (key: ProjectKey) => void;
}

export function StackSection({ onSelectProject }: StackSectionProps) {
  return (
    <section id="stack" className="py-section-lg">
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase text-primary">
              STACK &amp; CAPABILITIES
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              One engineer. Full-stack from API to UI.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Every system I build is structured for clean data flow, authentication security, and
              reliable deployment.
            </p>
          </div>
          <a
            href={LINKS.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-sm bg-surface-container-low border border-outline-variant text-on-surface font-label text-label-lg px-gutter-lg py-gutter-sm rounded-full hover:bg-surface-container transition-colors duration-state-change self-start md:self-auto whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download CV</span>
          </a>
        </div>

        {/* 01-06 Numbered Editorial Rows */}
        <div className="divide-y divide-outline-variant border-t border-b border-outline-variant">
          {STACK_ROWS.map((row) => (
            <div
              key={row.index}
              className="py-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-center"
            >
              <div className="md:col-span-5 flex items-center gap-gutter-lg">
                <span className="font-mono text-label-sm tabular-nums text-on-surface-variant">
                  {row.index}
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-headline-md text-on-surface">{row.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-variant">{row.subtitle}</p>
                </div>
              </div>

              <div className="md:col-span-6 flex flex-col gap-gutter-sm">
                <p className="font-body text-body-md text-on-surface-variant">{row.description}</p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-label-sm font-label text-on-surface-variant">
                  {row.skills.map((skill, idx) => (
                    <span key={skill} className="inline-flex items-center gap-2 whitespace-nowrap">
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span className="text-on-surface">{skill}</span>
                    </span>
                  ))}
                  {row.accentSkill && (
                    <span className="inline-flex items-center gap-2 whitespace-nowrap">
                      <span aria-hidden="true">·</span>
                      <span className="text-primary font-semibold">{row.accentSkill}</span>
                    </span>
                  )}
                </div>
              </div>

              <div className="md:col-span-1 flex md:justify-end">
                <button
                  type="button"
                  onClick={() => onSelectProject(row.projectKey)}
                  aria-label={row.ariaLabel}
                  className="w-10 h-10 rounded-full bg-surface-dark text-on-surface-dark inline-flex items-center justify-center hover:scale-105 hover:bg-primary transition-all duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
