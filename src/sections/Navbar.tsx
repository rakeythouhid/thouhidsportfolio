import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navItems } from '@/data/navigation';
import { profileData } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { cn } from '@/utils/cn';

const SECTION_IDS = ['hero', ...navItems.map((item) => item.id)];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isScrolled = useScrollPosition(20);
  const activeSection = useActiveSection(SECTION_IDS);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full transition-colors duration-300',
        isScrolled || mobileOpen
          ? 'border-b border-[#25262B] bg-[#08090B]/90 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#hero"
          onClick={handleNavClick}
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F5F5F7] transition-opacity hover:opacity-90"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-[#8B9DFF] transition-transform duration-300 group-hover:scale-125"
          />
          <span>{profileData.shortBrand}</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={cn(
                    'relative inline-flex items-center px-3.5 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'text-[#F5F5F7]'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F7]'
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId={shouldReduceMotion ? undefined : 'navActiveIndicator'}
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-x-3.5 -bottom-[1px] h-[2px] rounded-full bg-[#8B9DFF]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#25262B] bg-[#111318] text-[#F5F5F7] transition-colors hover:border-[#3A3D47] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-[#25262B] bg-[#08090B] px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    className={cn(
                      'flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-medium transition-colors',
                      isActive
                        ? 'bg-[#111318] text-[#F5F5F7]'
                        : 'text-[#A1A1AA] hover:bg-[#111318]/60 hover:text-[#F5F5F7]'
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#8B9DFF]" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
