import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { ProjectModal } from '@/components/ProjectModal';
import { ProjectVisual } from '@/components/ProjectVisual';
import { Reveal } from '@/components/Reveal';
import { SectionHeader } from '@/components/SectionHeader';
import { projectsData } from '@/data/projects';
import type { ProjectItem } from '@/types';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-[#25262B]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Featured Projects"
              title="Selected Projects & Practical Builds"
              description="Academic, hackathon, and full-stack software projects. Screenshots, repository links, and live deployments use placeholders until published."
            />
            <span className="shrink-0 self-start rounded-full border border-[#25262B] bg-[#111318] px-3.5 py-1.5 font-mono text-xs text-[#A1A1AA] sm:self-auto">
              04 Featured Projects
            </span>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projectsData.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06}>
              <motion.article
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#25262B] bg-[#111318] p-5 transition-colors duration-200 hover:border-[#3A3D47] sm:p-6"
              >
                <div>
                  <ProjectVisual project={project} />

                  {/* Meta bar */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#71717A]">
                        0{index + 1}
                      </span>
                      <span className="rounded-md border border-[#8B9DFF]/25 bg-[#8B9DFF]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#8B9DFF]">
                        {project.category}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#A1A1AA]">
                      {project.context}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#F5F5F7]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#A1A1AA]">
                    {project.subtitle}
                  </p>

                  {/* Project Overview */}
                  <div className="mt-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                      Overview
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Key Features */}
                  <div className="mt-4 border-t border-[#25262B]/70 pt-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                      Key Features
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {project.highlights.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#A1A1AA]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B9DFF]/80"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies Used */}
                  <div className="mt-4 border-t border-[#25262B]/70 pt-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                      Technologies Used
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#25262B] bg-[#08090B] px-2.5 py-1 font-mono text-[11px] text-[#F5F5F7]/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Clear Action Footer */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#25262B] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#25262B] bg-[#08090B] px-3.5 py-2 text-xs font-semibold text-[#F5F5F7] transition-colors hover:border-[#8B9DFF]/60 hover:text-[#8B9DFF]"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8B9DFF]" />
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#25262B] bg-[#08090B] px-3 py-2 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#8B9DFF]/60"
                      >
                        <Github className="h-3.5 w-3.5 text-[#8B9DFF]" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title="GitHub repository placeholder — update in src/data/projects.ts"
                        className="inline-flex min-h-[40px] cursor-not-allowed items-center gap-1.5 rounded-lg border border-dashed border-[#25262B] bg-[#08090B]/40 px-3 py-2 text-xs text-[#71717A]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub · Placeholder</span>
                      </button>
                    )}

                    {project.liveDemoUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#8B9DFF] px-3 py-2 text-xs font-semibold text-[#08090B] transition-opacity hover:opacity-90"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        title="Live demo placeholder — update in src/data/projects.ts"
                        className="inline-flex min-h-[40px] cursor-not-allowed items-center gap-1.5 rounded-lg border border-dashed border-[#25262B] bg-[#08090B]/40 px-3 py-2 text-xs text-[#71717A]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo · Placeholder</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
