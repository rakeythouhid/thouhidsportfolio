import { useState } from 'react';
import {
  Award,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Maximize2,
  Trophy,
  Users,
} from 'lucide-react';
import { ImageLightbox } from '@/components/ImageLightbox';
import { Reveal } from '@/components/Reveal';
import { SectionHeader } from '@/components/SectionHeader';
import { achievementsData } from '@/data/achievements';
import type { AchievementMediaItem } from '@/types';
import { cn } from '@/utils/cn';

export function Achievements() {
  const [lightboxItems, setLightboxItems] = useState<AchievementMediaItem[]>([]);
  const [activeMediaIndex, setActiveMediaIndex] = useState<number | null>(null);

  const openLightbox = (media: AchievementMediaItem[], index: number) => {
    setLightboxItems(media);
    setActiveMediaIndex(index);
  };

  const closeLightbox = () => {
    setActiveMediaIndex(null);
  };

  return (
    <section
      id="achievements"
      className="scroll-mt-16 border-t border-[#25262B]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Achievements"
            title="Competitions & Recognition"
            description="Verified hackathon recognition, official certification, and event highlights."
          />
        </Reveal>

        <div className="mt-12 space-y-8">
          {achievementsData.map((achievement, index) => (
            <Reveal key={achievement.id} delay={index * 0.08}>
              <article className="relative overflow-hidden rounded-3xl border border-[#25262B] bg-gradient-to-br from-[#141720] via-[#111318] to-[#0D0F14] p-6 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)] sm:p-8 lg:p-10">
                {/* Subtle top specular accent line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#8B9DFF]/45 to-transparent"
                />

                {/* Top Summary Header */}
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#8B9DFF]/35 bg-[#8B9DFF]/10 text-[#8B9DFF]">
                        <Trophy className="h-6 w-6 stroke-[1.7]" />
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B9DFF]/35 bg-[#8B9DFF]/15 px-3.5 py-1 font-mono text-xs font-semibold text-[#8B9DFF]">
                          <Award className="h-3.5 w-3.5" />
                          {achievement.award}
                        </span>
                        {achievement.verified && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#25262B] bg-[#08090B] px-3 py-1 font-mono text-xs text-[#A1A1AA]">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#8B9DFF]" />
                            Verified Local Event Result
                          </span>
                        )}
                        {achievement.dateLabel && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#25262B] bg-[#08090B] px-3 py-1 font-mono text-xs text-[#A1A1AA]">
                            <Calendar className="h-3.5 w-3.5 text-[#8B9DFF]" />
                            {achievement.dateLabel}
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[#F5F5F7] sm:text-3xl lg:text-[2.1rem]">
                      {achievement.title}
                    </h3>

                    <p className="mt-3.5 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                      {achievement.description}
                    </p>
                  </div>

                  {achievement.prototypeUrl && (
                    <div className="shrink-0">
                      <a
                        href={achievement.prototypeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#8B9DFF] to-[#7488FF] px-5 py-2.5 text-sm font-semibold text-[#08090B] transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-95"
                      >
                        <span>Open Live Prototype</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  )}
                </div>

                {/* Structured Factual Details Strip */}
                <dl className="mt-7 grid grid-cols-1 gap-3 border-t border-[#25262B] pt-6 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-xl border border-[#25262B] bg-[#08090B]/80 px-4 py-3">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                      Event
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#F5F5F7]">
                      {achievement.event}
                    </dd>
                  </div>

                  <div className="rounded-xl border border-[#25262B] bg-[#08090B]/80 px-4 py-3">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                      Recognition
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[#8B9DFF]">
                      {achievement.award}
                    </dd>
                  </div>

                  <div className="rounded-xl border border-[#25262B] bg-[#08090B]/80 px-4 py-3">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                      Team
                    </dt>
                    <dd className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F5F7]">
                      <Users className="h-3.5 w-3.5 text-[#8B9DFF]" />
                      {achievement.team}
                    </dd>
                  </div>

                  {achievement.projectTitle && (
                    <div className="rounded-xl border border-[#25262B] bg-[#08090B]/80 px-4 py-3">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                        Project
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-[#F5F5F7]">
                        {achievement.projectTitle}
                      </dd>
                    </div>
                  )}
                </dl>

                {/* Real Event Gallery: Award Announcement, Certificate, Team Photo */}
                {achievement.media.length > 0 && (
                  <div className="mt-8 border-t border-[#25262B] pt-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8B9DFF]">
                        Event Gallery &amp; Certificate
                      </p>
                      <p className="text-xs text-[#A1A1AA]">
                        Click any image to view larger
                      </p>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                      {achievement.media.map((item, mediaIdx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => openLightbox(achievement.media, mediaIdx)}
                          aria-label={`View larger ${item.label}: ${item.caption}`}
                          className="group flex flex-col overflow-hidden rounded-2xl border border-[#25262B] bg-[#08090B] text-left transition-colors duration-200 hover:border-[#8B9DFF]/50"
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#060709]">
                            <img
                              src={item.imageUrl}
                              alt={item.imageAlt}
                              loading="lazy"
                              decoding="async"
                              style={
                                item.objectPosition
                                  ? { objectPosition: item.objectPosition }
                                  : undefined
                              }
                              className={cn(
                                'h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]',
                                item.fit === 'contain'
                                  ? 'object-contain p-2'
                                  : 'object-cover'
                              )}
                            />
                            <span
                              aria-hidden="true"
                              className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#08090B]/80 text-[#F5F5F7] opacity-85 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                            >
                              <Maximize2 className="h-3.5 w-3.5 text-[#8B9DFF]" />
                            </span>
                          </div>

                          <div className="flex flex-1 flex-col justify-between border-t border-[#25262B] px-4 py-3.5">
                            <div>
                              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8B9DFF]">
                                {item.label}
                              </span>
                              <p className="mt-1 text-sm font-medium leading-snug text-[#F5F5F7]">
                                {item.caption}
                              </p>
                            </div>
                            <span className="mt-2.5 font-mono text-[11px] text-[#71717A] transition-colors group-hover:text-[#A1A1AA]">
                              {item.isCertificate
                                ? 'Click to inspect certificate →'
                                : 'Click to enlarge →'}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ImageLightbox
        items={lightboxItems}
        activeIndex={activeMediaIndex}
        onClose={closeLightbox}
        onSelect={setActiveMediaIndex}
      />
    </section>
  );
}
