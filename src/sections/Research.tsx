import { useState } from 'react';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Maximize2,
} from 'lucide-react';
import { ImageLightbox } from '@/components/ImageLightbox';
import { Reveal } from '@/components/Reveal';
import { SectionHeader } from '@/components/SectionHeader';
import { researchData } from '@/data/research';
import type { AchievementMediaItem } from '@/types';

export function Research() {
  const [lightboxItem, setLightboxItem] = useState<AchievementMediaItem | null>(
    null
  );

  return (
    <section
      id="research"
      className="scroll-mt-16 border-t border-[#25262B]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Research & Publications"
            title="Academic Research & Publications"
            description="Peer-reviewed conference publication and official presentation certificate."
          />
        </Reveal>

        <div className="mt-12 space-y-6">
          {researchData.map((item, index) => {
            const mediaEntry: AchievementMediaItem = {
              id: item.id,
              label: `Publication Certificate · ${item.year}`,
              caption: item.paperTitle,
              imageUrl: item.certificateImageUrl,
              imageAlt: item.certificateAlt,
              fit: 'contain',
              isCertificate: true,
            };

            return (
              <Reveal key={item.id} delay={index * 0.08}>
                <article className="relative overflow-hidden rounded-3xl border border-[#25262B] bg-gradient-to-br from-[#141720] via-[#111318] to-[#0D0F14] p-6 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)] sm:p-8 lg:p-10">
                  {/* Subtle top specular accent line */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#8B9DFF]/45 to-transparent"
                  />

                  <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                    {/* Left column: Paper Title & Publication Metadata */}
                    <div className="lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#8B9DFF]/35 bg-[#8B9DFF]/10 text-[#8B9DFF]">
                          <BookOpen className="h-5 w-5 stroke-[1.7]" />
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-semibold text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {item.status}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#25262B] bg-[#08090B] px-3 py-1 font-mono text-xs text-[#A1A1AA]">
                            <Calendar className="h-3.5 w-3.5 text-[#8B9DFF]" />
                            {item.year}
                          </span>
                        </div>
                      </div>

                      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8B9DFF]">
                        Conference Paper
                      </p>
                      <h3 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-[#F5F5F7] sm:text-2xl lg:text-[1.65rem]">
                        {item.paperTitle}
                      </h3>

                      <dl className="mt-7 grid grid-cols-1 gap-3 border-t border-[#25262B] pt-6 sm:grid-cols-2">
                        <div className="rounded-xl border border-[#25262B] bg-[#08090B]/80 px-4 py-3 sm:col-span-2">
                          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                            Conference
                          </dt>
                          <dd className="mt-1 text-sm font-medium leading-relaxed text-[#F5F5F7]">
                            {item.conference}
                          </dd>
                        </div>

                        <div className="rounded-xl border border-[#25262B] bg-[#08090B]/80 px-4 py-3">
                          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                            Publication Year
                          </dt>
                          <dd className="mt-1 text-sm font-medium text-[#F5F5F7]">
                            {item.year}
                          </dd>
                        </div>

                        <div className="rounded-xl border border-[#25262B] bg-[#08090B]/80 px-4 py-3">
                          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                            Status
                          </dt>
                          <dd className="mt-1 text-sm font-medium text-emerald-300">
                            {item.status}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {/* Right column: Clickable Certificate */}
                    <div className="lg:col-span-5">
                      <button
                        type="button"
                        onClick={() => setLightboxItem(mediaEntry)}
                        aria-label={`View larger certificate for ${item.paperTitle}`}
                        className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[#25262B] bg-[#08090B] text-left transition-colors duration-200 hover:border-[#8B9DFF]/50"
                      >
                        <div className="relative aspect-[2238/1704] w-full overflow-hidden bg-[#060709] p-2">
                          <img
                            src={item.certificateImageUrl}
                            alt={item.certificateAlt}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full rounded-lg object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                          />
                          <span
                            aria-hidden="true"
                            className="absolute top-3.5 right-3.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#25262B] bg-[#08090B]/85 text-[#F5F5F7] backdrop-blur-sm transition-transform duration-200 group-hover:scale-105"
                          >
                            <Maximize2 className="h-3.5 w-3.5 text-[#8B9DFF]" />
                          </span>
                        </div>

                        <div className="flex items-center justify-between border-t border-[#25262B] px-4 py-3">
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8B9DFF]">
                            ETTIS-2026 Certificate
                          </span>
                          <span className="font-mono text-[11px] text-[#A1A1AA] transition-colors group-hover:text-[#F5F5F7]">
                            Click to enlarge →
                          </span>
                        </div>
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ImageLightbox
        items={lightboxItem ? [lightboxItem] : []}
        activeIndex={lightboxItem ? 0 : null}
        onClose={() => setLightboxItem(null)}
        onSelect={() => {}}
      />
    </section>
  );
}
