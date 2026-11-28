import { Reveal } from '@/components/Reveal';
import { SectionHeader } from '@/components/SectionHeader';
import { profileData } from '@/data/profile';

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-[#25262B]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="About Me"
            title={profileData.about.heading}
          />
        </Reveal>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal delay={0.08} className="space-y-5 lg:col-span-7">
            {profileData.about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-[#A1A1AA] sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.14} className="lg:col-span-5">
            <div className="divide-y divide-[#25262B] overflow-hidden rounded-2xl border border-[#25262B] bg-[#111318]">
              {profileData.about.highlights.map((item) => (
                <div key={item.label} className="px-5 py-4 sm:px-6 sm:py-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8B9DFF]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-sm font-medium leading-snug text-[#F5F5F7] sm:text-base">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
