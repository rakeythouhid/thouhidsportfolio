import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FileText, Mail, X } from 'lucide-react';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateContact: () => void;
}

export function CvModal({ isOpen, onClose, onNavigateContact }: CvModalProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-[#25262B] bg-[#111318] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#25262B] bg-[#08090B] text-[#8B9DFF]">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    id="cv-modal-title"
                    className="text-base font-semibold text-[#F5F5F7]"
                  >
                    Curriculum Vitae (Placeholder)
                  </h3>
                  <p className="text-xs text-[#A1A1AA]">
                    PDF attachment not yet configured
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV notice"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#25262B] bg-[#08090B] text-[#A1A1AA] transition-colors hover:text-[#F5F5F7]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
              To enable direct CV downloads, add your PDF file to{' '}
              <code className="rounded bg-[#08090B] px-1.5 py-0.5 font-mono text-xs text-[#F5F5F7]">
                public/cv/
              </code>{' '}
              and set <code className="rounded bg-[#08090B] px-1.5 py-0.5 font-mono text-xs text-[#F5F5F7]">cvUrl</code> in{' '}
              <code className="rounded bg-[#08090B] px-1.5 py-0.5 font-mono text-xs text-[#F5F5F7]">src/data/profile.ts</code>.
            </p>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-[#25262B] px-4 py-2 text-sm text-[#A1A1AA] transition-colors hover:text-[#F5F5F7]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateContact();
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#8B9DFF] px-4 py-2 text-sm font-medium text-[#08090B] transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4" />
                Request via Contact
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
