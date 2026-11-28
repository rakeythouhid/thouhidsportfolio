import { cn } from '@/utils/cn';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn('max-w-2xl', className)}>
      <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#8B9DFF]">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#F5F5F7] sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
