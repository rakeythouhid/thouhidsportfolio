import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Github, Info, X } from 'lucide-react';
import type { ProjectItem } from '@/types';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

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
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#25262B] bg-[#111318] p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8B9DFF]">
                  {project.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl font-semibold tracking-tight text-[#F5F5F7]"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[#A1A1AA]">{project.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#25262B] bg-[#08090B] text-[#A1A1AA] transition-colors hover:border-[#3A3C44] hover:text-[#F5F5F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6">
              <ProjectVisual project={project} />
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                  Project Overview
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F5F7]/90 sm:text-base">
                  {project.detailedDescription}
                </p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                  Key Features &amp; Context
                </h4>
                <p className="mt-1.5 text-sm font-medium text-[#8B9DFF]">
                  {project.context}
                </p>
                <ul className="mt-3 space-y-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B9DFF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#A1A1AA]">
                  Technologies Used
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#25262B] bg-[#08090B] px-3 py-1 font-mono text-xs text-[#F5F5F7]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.isPlaceholderDetails &&
                !project.githubUrl &&
                !project.liveDemoUrl && (
                  <div className="flex items-start gap-3 rounded-xl border border-[#25262B] bg-[#08090B] p-4 text-xs leading-relaxed text-[#A1A1AA]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8B9DFF]" />
                    <span>
                      Repository links, live demo URLs, and project screenshots are
                      managed in <code className="text-[#F5F5F7]">src/data/projects.ts</code>{' '}
                      and can be added when ready for public release.
                    </span>
                  </div>
                )}

              <div className="flex flex-wrap items-center gap-3 border-t border-[#25262B] pt-5">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#25262B] bg-[#08090B] px-4 py-2.5 text-sm font-medium text-[#F5F5F7] transition-colors hover:border-[#8B9DFF]/60"
                  >
                    <Github className="h-4 w-4" />
                    View Repository
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-[#25262B] bg-[#08090B]/60 px-4 py-2.5 text-sm text-[#71717A]"
                  >
                    <Github className="h-4 w-4" />
                    Repository Pending
                  </button>
                )}

                {project.liveDemoUrl ? (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#8B9DFF] px-4 py-2.5 text-sm font-medium text-[#08090B] transition-opacity hover:opacity-90"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-[#25262B] bg-[#08090B]/60 px-4 py-2.5 text-sm text-[#71717A]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo Pending
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
