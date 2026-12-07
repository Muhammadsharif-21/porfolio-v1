import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-surface-dark/70 backdrop-blur-sm flex items-center justify-center p-page-margin"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
    >
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-xl w-full p-gutter-xl flex flex-col gap-gutter-lg shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-primary">
              {project.modalStack}
            </span>
            <h3 id="modalTitle" className="font-headline text-headline-md text-on-surface">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 rounded-full bg-surface-container-low text-on-surface inline-flex items-center justify-center hover:bg-surface-container transition-colors duration-state-change shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="rounded-lg overflow-hidden border border-outline-variant bg-surface-container-low">
          <ResilientImage
            src={project.image}
            alt={project.imageAlt}
            fallbackTitle={project.title}
            className="w-full h-48 object-cover"
          />
        </div>

        <p className="font-body text-body-md text-on-surface-variant">{project.modalDesc}</p>

        <ul className="flex flex-col gap-gutter-sm list-disc pl-gutter-lg text-on-surface-variant font-body text-body-md">
          {project.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>

        <div className="pt-gutter-sm flex items-center justify-end gap-gutter-md">
          <button
            type="button"
            onClick={onClose}
            className="font-label text-label-lg text-on-surface-variant hover:text-on-surface px-gutter-md py-gutter-sm rounded-full transition-colors cursor-pointer"
          >
            Close
          </button>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-sm bg-accent text-on-accent font-label text-label-lg px-gutter-lg py-gutter-sm rounded-full hover:scale-105 transition-transform duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>View on GitHub</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
