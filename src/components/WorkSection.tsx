import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { LINKS, PROJECTS, ProjectKey } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface WorkSectionProps {
  onSelectProject: (key: ProjectKey) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  return (
    <section id="projects" className="py-section bg-surface-container-low">
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-sm uppercase text-primary">SELECTED WORK</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Real software built from scratch.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Full-stack applications, REST APIs, and containerized deployments. Click any folder to
              inspect architecture details or open the repository.
            </p>
          </div>
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-sm bg-surface-container-lowest border border-outline-variant text-on-surface font-label text-label-lg px-gutter-lg py-gutter-sm rounded-full hover:bg-surface-container transition-colors duration-state-change self-start md:self-auto whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>View all on GitHub</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        {/* 2x2 Liquid-Glass Folder Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          {PROJECTS.map((project) => (
            <article
              key={project.key}
              onClick={() => onSelectProject(project.key)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProject(project.key);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Inspect ${project.title} details`}
              className="reveal-item folder-card group relative bg-surface-container rounded-xl pt-gutter-lg px-gutter-lg pb-gutter-lg border border-outline-variant cursor-pointer flex flex-col justify-end overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {/* Tucked Sheets */}
              <div className="folder-stage">
                <div
                  className={`folder-sheet-back rounded-t-lg border border-outline-variant shadow-sm ${
                    project.sheetBackVariant === 'accent' ? 'bg-accent' : 'bg-primary-soft'
                  }`}
                />
                <div className="folder-sheet-main rounded-t-lg overflow-hidden border border-outline-variant bg-surface-container-lowest shadow-lg">
                  <ResilientImage
                    src={project.image}
                    alt={project.imageAlt}
                    fallbackTitle={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Liquid-Glass Folder Sleeve */}
              <div className="relative z-10">
                <div className="w-28 h-3 bg-surface-container-lowest/80 border-t border-l border-r border-outline-variant rounded-t-sm ml-gutter-md" />
                <div className="folder-glass bg-surface-container-lowest/75 border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex items-start justify-between gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-headline text-headline-sm text-on-surface">
                        {project.title}
                      </h3>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {project.shortDesc}
                      </p>
                    </div>
                    <span className="font-mono text-label-sm tabular-nums text-on-surface-variant shrink-0">
                      {project.year}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-label-sm font-label text-on-surface-variant">
                      {project.tags.map((tag, i) => (
                        <span key={tag} className="inline-flex items-center gap-2 whitespace-nowrap">
                          {i > 0 && <span aria-hidden="true">·</span>}
                          <span className="text-on-surface">{tag}</span>
                        </span>
                      ))}
                      {project.accentTag && (
                        <span className="inline-flex items-center gap-2 whitespace-nowrap">
                          <span aria-hidden="true">·</span>
                          <span className="text-primary font-semibold">{project.accentTag}</span>
                        </span>
                      )}
                    </div>

                    <span
                      aria-hidden="true"
                      className="w-10 h-10 rounded-full bg-surface-dark text-on-surface-dark inline-flex items-center justify-center shrink-0 transition-transform duration-state-change group-hover:scale-110 group-hover:bg-primary"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
