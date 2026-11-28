import { GraduationCap, MapPin } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeader } from '@/components/SectionHeader';
import { educationData } from '@/data/education';

export function Education() {
  return (
    <section
      id="education"
      className="scroll-mt-16 border-t border-[#25262B]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader eyebrow="Education" title="Academic Foundation" />
        </Reveal>

        <div className="mt-12">
          <ol className="relative space-y-8 border-l border-[#25262B] pl-6 sm:pl-8">
            {educationData.map((edu, index) => (
              <li key={edu.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#8B9DFF] bg-[#08090B] sm:-left-[39px]"
                />
                <Reveal delay={index * 0.06}>
                  <div className="rounded-2xl border border-[#25262B] bg-[#111318] p-6 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#25262B] bg-[#08090B] text-[#8B9DFF]">
                          <GraduationCap className="h-5 w-5 stroke-[1.6]" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold tracking-tight text-[#F5F5F7]">
                            {edu.institution}
                          </h3>
                          <p className="mt-1 text-base font-medium text-[#8B9DFF]">
                            {edu.department}
                          </p>
                          <p className="mt-1 text-sm text-[#A1A1AA]">
                            {edu.degree}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col items-start gap-1.5 sm:items-end">
                        <span className="rounded-lg border border-[#25262B] bg-[#08090B] px-3 py-1 font-mono text-xs text-[#F5F5F7]">
                          {edu.expectedGraduation}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-[#A1A1AA]">
                          <MapPin className="h-3.5 w-3.5 text-[#8B9DFF]" />
                          {edu.location}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-6 space-y-2 border-t border-[#25262B] pt-5">
                      {edu.notes.map((note) => (
                        <li
                          key={note}
                          className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B9DFF]" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
