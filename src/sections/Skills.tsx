import { Code2, Database, Layers, Server, Wrench } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeader } from '@/components/SectionHeader';
import { skillCategories } from '@/data/skills';
import { cn } from '@/utils/cn';

const categoryIconMap: Record<string, typeof Code2> = {
  languages: Code2,
  frontend: Layers,
  backend: Server,
  databases: Database,
  tools: Wrench,
};

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-16 border-t border-[#25262B]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Technical Skills"
            title="Technologies & Tools"
            description="Core technologies used across my academic coursework and software development projects."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {skillCategories.map((category, idx) => {
            const Icon = categoryIconMap[category.id] ?? Code2;
            const spanClass =
              idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

            return (
              <Reveal
                key={category.id}
                delay={idx * 0.05}
                className={spanClass}
              >
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#25262B] bg-[#111318] p-6 transition-colors duration-200 hover:border-[#34363E]">
                  <div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#25262B] bg-[#08090B] text-[#8B9DFF]">
                        <Icon className="h-5 w-5 stroke-[1.6]" />
                      </div>
                      <h3 className="text-lg font-semibold tracking-tight text-[#F5F5F7]">
                        {category.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                      {category.description}
                    </p>

                    {category.items.length > 0 ? (
                      <ul
                        aria-label={`${category.title} skills`}
                        className="mt-5 flex flex-wrap gap-2"
                      >
                        {category.items.map((skill) => (
                          <li
                            key={skill}
                            className="rounded-lg border border-[#25262B] bg-[#08090B] px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#F5F5F7]"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-5 rounded-lg border border-dashed border-[#25262B] bg-[#08090B]/40 px-3 py-2 font-mono text-xs text-[#71717A]">
                        {category.editableHint ?? 'Configurable in src/data/skills.ts'}
                      </p>
                    )}
                  </div>

                  {category.editableHint && category.items.length > 0 && (
                    <p
                      className={cn(
                        'mt-6 border-t border-[#25262B]/60 pt-3 font-mono text-[11px] text-[#71717A]'
                      )}
                    >
                      {category.editableHint}
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
