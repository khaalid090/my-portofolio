import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { CV_INFO } from '../data/portfolio';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-charcoal-deep/80 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[90vh] flex flex-col bg-light-surface text-light-on-surface border border-light-outline-variant rounded-md shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-light-surface border-b border-light-outline-variant">
          <div className="flex flex-col min-w-0">
            <span className="font-label text-xs font-medium text-light-secondary">
              Curriculum Vitae · PDF Document
            </span>
            <h2
              id="cv-modal-title"
              className="font-headline text-xl font-medium text-light-on-surface truncate"
            >
              Khalid Abdirizak Adam — CV
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={CV_INFO.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-light-on-surface bg-light-surface-container-lowest border border-light-outline-variant rounded-sm hover:border-champagne-gold transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Open Tab</span>
            </a>
            <a
              href={CV_INFO.url}
              download={CV_INFO.downloadName}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-light-on-primary bg-light-primary border border-light-primary rounded-sm hover:bg-light-primary-container transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-champagne-gold hover:bg-champagne-soft transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-light-surface-container overflow-hidden">
          <iframe
            src={CV_INFO.url}
            title="Khalid Abdirizak Adam CV"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
