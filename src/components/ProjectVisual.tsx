import { Award, Database, Globe, HeartPulse } from 'lucide-react';
import type { ProjectItem } from '@/types';

interface ProjectVisualProps {
  project: ProjectItem;
}

const categoryIconMap: Record<string, typeof Globe> = {
  Hackathon: Award,
  'Full-Stack Web': Globe,
  'MERN Stack': HeartPulse,
  'Database Systems': Database,
};

function DomainPreviewWireframe({ projectId }: { projectId: string }) {
  if (projectId === 'meghbedh') {
    return (
      <div className="grid grid-cols-3 gap-2">
        <div className="col-span-2 rounded-md border border-[#25262B] bg-[#08090B]/90 p-2.5">
          <div className="flex items-center justify-between">
            <span className="h-1.5 w-14 rounded-full bg-[#8B9DFF]/50" />
            <span className="h-1.5 w-6 rounded-full bg-[#25262B]" />
          </div>
          <div className="mt-2.5 flex items-end gap-1.5">
            <span className="h-5 w-2 rounded-sm bg-[#25262B]" />
            <span className="h-7 w-2 rounded-sm bg-[#8B9DFF]/45" />
            <span className="h-4 w-2 rounded-sm bg-[#25262B]" />
            <span className="h-8 w-2 rounded-sm bg-[#8B9DFF]/70" />
            <span className="h-6 w-2 rounded-sm bg-[#25262B]" />
          </div>
        </div>
        <div className="flex flex-col justify-between rounded-md border border-[#25262B] bg-[#08090B]/90 p-2.5">
          <span className="font-mono text-[9px] uppercase tracking-wider text-[#8B9DFF]">
            2026
          </span>
          <span className="h-1.5 w-full rounded-full bg-[#25262B]" />
          <span className="h-1.5 w-2/3 rounded-full bg-[#8B9DFF]/40" />
        </div>
      </div>
    );
  }

  if (projectId === 'lawconnect') {
    return (
      <div className="grid grid-cols-12 gap-2">
        <div className="col-span-4 space-y-1.5 rounded-md border border-[#25262B] bg-[#08090B]/90 p-2.5">
          <span className="block h-1.5 w-full rounded-full bg-[#8B9DFF]/55" />
          <span className="block h-1.5 w-4/5 rounded-full bg-[#25262B]" />
          <span className="block h-1.5 w-3/5 rounded-full bg-[#25262B]" />
        </div>
        <div className="col-span-8 space-y-1.5 rounded-md border border-[#25262B] bg-[#08090B]/90 p-2.5">
          <div className="flex items-center justify-between">
            <span className="h-1.5 w-16 rounded-full bg-[#F5F5F7]/30" />
            <span className="h-2 w-8 rounded bg-[#8B9DFF]/25" />
          </div>
          <span className="block h-1.5 w-full rounded-full bg-[#25262B]" />
          <span className="block h-1.5 w-5/6 rounded-full bg-[#25262B]" />
        </div>
      </div>
    );
  }

  if (projectId === 'pulse-of-hope') {
    return (
      <div className="grid grid-cols-3 gap-2">
        {['A+', 'O+', 'B+'].map((group) => (
          <div
            key={group}
            className="rounded-md border border-[#25262B] bg-[#08090B]/90 p-2"
          >
            <span className="font-mono text-[10px] font-semibold text-[#8B9DFF]">
              {group}
            </span>
            <span className="mt-2 block h-1.5 w-full rounded-full bg-[#25262B]" />
            <span className="mt-1 block h-1.5 w-2/3 rounded-full bg-[#25262B]" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-1.5 rounded-md border border-[#25262B] bg-[#08090B]/90 p-2.5">
      <div className="flex items-center justify-between border-b border-[#25262B]/70 pb-1.5">
        <span className="h-1.5 w-14 rounded-full bg-[#8B9DFF]/50" />
        <span className="h-1.5 w-10 rounded-full bg-[#25262B]" />
        <span className="h-1.5 w-8 rounded-full bg-[#25262B]" />
      </div>
      <div className="flex items-center justify-between pt-0.5">
        <span className="h-1.5 w-16 rounded-full bg-[#25262B]" />
        <span className="h-1.5 w-12 rounded-full bg-[#25262B]" />
      </div>
      <div className="flex items-center justify-between">
        <span className="h-1.5 w-12 rounded-full bg-[#25262B]" />
        <span className="h-1.5 w-14 rounded-full bg-[#8B9DFF]/35" />
      </div>
    </div>
  );
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  const Icon = categoryIconMap[project.category] ?? Globe;

  if (project.imageUrl) {
    const isContain = project.imageFit === 'contain';
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#25262B] bg-[#08090B]">
        <img
          src={project.imageUrl}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          className={
            isContain
              ? 'h-full w-full object-contain p-1.5 transition-transform duration-500 ease-out group-hover:scale-[1.02]'
              : 'h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]'
          }
        />
      </div>
    );
  }

  return (
    <div
      className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#25262B] bg-[#0A0C10] p-3.5 sm:p-4"
      role="img"
      aria-label={project.imageAlt}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#8B9DFF]/[0.07] via-transparent to-transparent"
      />
      <div className="relative z-10 flex h-full flex-col justify-between rounded-lg border border-[#25262B]/80 bg-[#111318]/95 p-3">
        <div className="flex items-center justify-between border-b border-[#25262B]/70 pb-2">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md border border-[#25262B] bg-[#08090B] text-[#8B9DFF]">
              <Icon className="h-3.5 w-3.5 stroke-[1.7]" />
            </div>
            <span className="font-mono text-[10px] font-medium tracking-wide text-[#F5F5F7]">
              {project.title}
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#A1A1AA]">
            {project.category}
          </span>
        </div>

        <div className="py-1.5">
          <DomainPreviewWireframe projectId={project.id} />
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <span className="truncate font-mono text-[10px] text-[#71717A]">
            {project.subtitle}
          </span>
          <span className="shrink-0 font-mono text-[10px] text-[#71717A]">
            Screenshot Placeholder
          </span>
        </div>
      </div>
    </div>
  );
}
