import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { AchievementMediaItem } from '@/types';

interface ImageLightboxProps {
  items: AchievementMediaItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (index: number) => void;
}

export function ImageLightbox({
  items,
  activeIndex,
  onClose,
  onSelect,
}: ImageLightboxProps) {
  const shouldReduceMotion = useReducedMotion();
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && items.length > 1) {
        onSelect((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft' && items.length > 1) {
        onSelect((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onSelect]);

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-caption"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
          />

          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion ? undefined : { opacity: 0, y: 8, scale: 0.98 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#25262B] bg-[#111318] shadow-2xl"
          >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#25262B] px-5 py-3.5">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8B9DFF]">
                  {activeItem.label}
                </p>
                <p
                  id="lightbox-caption"
                  className="truncate text-sm font-medium text-[#F5F5F7]"
                >
                  {activeItem.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close image preview"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#25262B] bg-[#08090B] text-[#A1A1AA] transition-colors hover:border-[#3A3D47] hover:text-[#F5F5F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image viewport */}
            <div className="relative flex flex-1 items-center justify-center bg-[#08090B] p-3 sm:p-5">
              <img
                src={activeItem.imageUrl}
                alt={activeItem.imageAlt}
                className="max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>

            {/* Footer controls */}
            {items.length > 1 && (
              <div className="flex items-center justify-between border-t border-[#25262B] px-5 py-3">
                <span className="font-mono text-xs text-[#A1A1AA]">
                  {activeIndex + 1} / {items.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onSelect((activeIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous image"
                    className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#25262B] bg-[#08090B] px-3 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#8B9DFF]/50"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelect((activeIndex + 1) % items.length)}
                    aria-label="Next image"
                    className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#25262B] bg-[#08090B] px-3 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#8B9DFF]/50"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
