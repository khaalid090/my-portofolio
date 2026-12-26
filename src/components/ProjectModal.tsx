import { useDialogFocus } from './useDialogFocus';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestDemo: (projectTitle: string) => void;
}

export function ProjectModal({ project, onClose, onRequestDemo }: ProjectModalProps) {
  const dialogRef = useDialogFocus(Boolean(project), onClose);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal-deep/75 backdrop-blur-[2px]"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-light-surface border-b border-light-outline-variant">
          <div className="flex flex-col min-w-0">
            <span className="font-label text-xs font-medium text-light-secondary truncate">
              {project.category}
            </span>
            <h2
              id="project-modal-title"
              className="font-headline text-2xl font-medium text-light-on-surface truncate"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project walkthrough"
            className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-champagne-gold hover:bg-champagne-soft transition-colors duration-150 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {project.image && (
          <div
            className={`border-b border-light-outline-variant ${
              project.imageBgClass ?? 'bg-light-surface-container-low'
            }`}
          >
            <SafeImage
              src={project.image}
              alt={project.imageAlt ?? `${project.title} interface preview`}
              fallbackTitle={project.title}
              className={
                project.imageFit === 'full'
                  ? 'w-full h-auto block'
                  : `w-full ${
                      project.imagePosition === 'top'
                        ? 'max-h-[420px] object-contain'
                        : 'aspect-video object-cover'
                    }`
              }
            />
          </div>
        )}

        <div className="p-6 sm:p-8 flex flex-col gap-6">
          {project.challenge && project.approach && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col gap-2">
                <h3 className="font-title text-sm font-semibold">The challenge</h3>
                <p className="font-body text-[15px] leading-relaxed text-light-on-surface-variant">{project.challenge}</p>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-title text-sm font-semibold">The approach</h3>
                <p className="font-body text-[15px] leading-relaxed text-light-on-surface-variant">{project.approach}</p>
              </div>
            </div>
          )}
          <div className="flex flex-col gap-3">
            <h3 className="font-title text-sm font-semibold text-light-on-surface">
              Project Overview
            </h3>
            <p className="font-body text-[15px] leading-relaxed text-light-on-surface-variant">
              {project.summary}
            </p>
          </div>

          {project.technologies?.length ? (
            <div className="flex flex-col gap-2">
              <h3 className="font-title text-sm font-semibold">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => <span key={technology} className="project-tag">{technology}</span>)}
              </div>
            </div>
          ) : null}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-light-outline-variant">
            <div className="p-4 bg-light-surface-container-low border border-light-outline-variant rounded-sm flex flex-col gap-1.5">
              <span className="font-label text-xs font-medium text-light-secondary">
                Project Focus
              </span>
              <p className="font-body text-sm text-light-on-surface leading-relaxed">
                {project.keyFocus}
              </p>
            </div>
            <div className="p-4 bg-light-surface-container-low border border-light-outline-variant rounded-sm flex flex-col gap-1.5">
              <span className="font-label text-xs font-medium text-light-secondary">
                Contribution
              </span>
              <p className="font-body text-sm text-light-on-surface leading-relaxed">
                {project.contribution}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-4 border-t border-light-outline-variant">
            <h3 className="font-title text-sm font-semibold text-light-on-surface">
              Core Capabilities
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.capabilities.map((capability) => (
                <li
                  key={capability}
                  className="flex items-start gap-2.5 text-sm text-light-on-surface-variant"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-light-secondary shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{capability}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 bg-champagne-soft/70 border border-champagne-gold/60 rounded-sm">
            <p className="font-body text-sm text-light-on-surface leading-relaxed">
              <span className="font-semibold text-light-secondary">Architecture: </span>
              {project.architectureNote}
            </p>
          </div>
        </div>

        <div className="px-6 py-4 bg-light-surface-container border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
          <span className="font-label text-xs text-light-on-surface-variant">
            Live walkthrough available during interview or on request
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-light-secondary bg-champagne-soft border border-champagne-gold rounded-sm hover:bg-champagne-soft/80 transition-colors duration-150 whitespace-nowrap"
              >
                <span>{project.liveLabel ?? 'Open Project'}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-light-on-surface bg-light-surface-container-lowest border border-light-outline-variant rounded-sm hover:border-champagne-gold transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onRequestDemo(project.title)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-light-on-primary bg-light-primary border border-light-primary rounded-sm hover:bg-light-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <span>Request Demo</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
