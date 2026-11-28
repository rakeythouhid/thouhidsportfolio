import { motion, useReducedMotion } from 'framer-motion';

interface ProfilePhotoProps {
  src: string | null;
  alt: string;
}

export function ProfilePhoto({ src, alt }: ProfilePhotoProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
      animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[330px] sm:max-w-[360px] lg:ml-auto lg:mr-0 lg:max-w-[380px]"
    >
      {/* Outer studio bezel */}
      <div className="relative overflow-hidden rounded-[2rem] border border-[#25262B] bg-gradient-to-b from-[#151820] to-[#0D0F14] p-2.5 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.9)]">
        {/* Subtle top edge specular highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#8B9DFF]/35 to-transparent"
        />

        <div className="relative aspect-[1106/1422] w-full overflow-hidden rounded-[1.45rem] border border-white/[0.04] bg-[#090B0F]">
          {src ? (
            <>
              <img
                src={src}
                alt={alt}
                width={1106}
                height={1422}
                decoding="async"
                fetchPriority="high"
                className="block h-full w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[1.45rem] ring-1 ring-inset ring-white/[0.08]"
              />
            </>
          ) : (
            <div
              className="relative flex h-full w-full flex-col justify-between p-6"
              role="img"
              aria-label={alt}
            >
              {/* Soft radial studio backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 35%, rgba(139, 157, 255, 0.09) 0%, rgba(17, 19, 24, 0.25) 55%, rgba(8, 9, 11, 0.9) 100%)',
                }}
              />

              {/* Subtle architectural orbital ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#25262B]/60"
              />

              {/* Top metadata bar */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                  Portrait
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#25262B] bg-[#111318]/90 px-2.5 py-1 font-mono text-[10px] text-[#A1A1AA]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#8B9DFF]" />
                  AUST · CSE
                </span>
              </div>

              {/* Minimalist vector portrait silhouette */}
              <div className="relative z-10 flex flex-1 items-center justify-center">
                <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-[#25262B] bg-[#111318]/80 shadow-inner">
                  <svg
                    viewBox="0 0 120 120"
                    fill="none"
                    className="h-28 w-28"
                    aria-hidden="true"
                  >
                    <circle
                      cx="60"
                      cy="44"
                      r="18"
                      stroke="#F5F5F7"
                      strokeOpacity="0.65"
                      strokeWidth="1.75"
                    />
                    <path
                      d="M27 98C27 79.7746 41.7746 65 60 65C78.2254 65 93 79.7746 93 98"
                      stroke="#8B9DFF"
                      strokeOpacity="0.7"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Bottom caption */}
              <div className="relative z-10 flex items-center justify-between border-t border-[#25262B]/80 pt-3.5">
                <div>
                  <p className="text-xs font-medium text-[#F5F5F7]">
                    Md. Thouhidul Islam Apurbo
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#71717A]">
                    Photo placeholder · src/data/profile.ts
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#8B9DFF]">
                  4:5
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
