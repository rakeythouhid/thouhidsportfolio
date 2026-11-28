import { Award, CheckCircle2, Image as ImageIcon, Trophy, Users } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeader } from '@/components/SectionHeader';
import { achievementsData } from '@/data/achievements';

export function Achievements() {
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
          />
        </Reveal>

        <div className="mt-12 space-y-6">
          {achievementsData.map((achievement, index) => (
            <Reveal key={achievement.id} delay={index * 0.08}>
              <div className="relative overflow-hidden rounded-3xl border border-[#25262B] bg-gradient-to-br from-[#141720] via-[#111318] to-[#0D0F14] p-6 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)] sm:p-8 lg:p-10">
                {/* Subtle top specular accent line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#8B9DFF]/45 to-transparent"
                />

                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-7">
                    {/* Prominent Award Emblem + Badges */}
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
                      </div>
                    </div>

                    <h3 className="mt-6 text-2xl font-semibold tracking-tight text-[#F5F5F7] sm:text-3xl lg:text-[2rem]">
                      {achievement.title}
                    </h3>

                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
                      {achievement.description}
                    </p>

                    {/* Structured factual details strip */}
                    <dl className="mt-7 grid grid-cols-1 gap-3 border-t border-[#25262B] pt-6 sm:grid-cols-3">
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
                    </dl>
                  </div>

                  {/* Optional Certificate / Event Photograph Frame */}
                  <div className="lg:col-span-5">
                    {achievement.certificateImageUrl ? (
                      <div className="overflow-hidden rounded-2xl border border-[#25262B] bg-[#08090B]">
                        <img
                          src={achievement.certificateImageUrl}
                          alt={achievement.certificateAlt}
                          loading="lazy"
                          className="aspect-[16/10] w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        className="flex aspect-[16/10] flex-col items-center justify-center rounded-2xl border border-dashed border-[#25262B] bg-[#08090B]/85 p-6 text-center"
                        role="img"
                        aria-label={achievement.certificateAlt}
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#25262B] bg-[#111318] text-[#8B9DFF]">
                          <ImageIcon className="h-5 w-5 stroke-[1.6]" />
                        </div>
                        <p className="mt-3.5 text-sm font-medium text-[#F5F5F7]">
                          Certificate / Event Photo Placeholder
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-[#71717A]">
                          Configure image in src/data/achievements.ts
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
