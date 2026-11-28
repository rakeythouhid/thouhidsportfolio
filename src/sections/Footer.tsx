import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { profileData } from '@/data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#25262B] bg-[#08090B] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-[#F5F5F7]">
            {profileData.fullName}
          </p>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            © {currentYear} {profileData.fullName}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {profileData.socials.map((social) => {
            const Icon = social.label === 'GitHub' ? Github : Linkedin;
            return (
              <a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#25262B] bg-[#111318] text-[#A1A1AA] transition-colors hover:border-[#3A3D47] hover:text-[#F5F5F7]"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#25262B] bg-[#111318] px-4 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-[#3A3D47] hover:text-[#F5F5F7]"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 text-[#8B9DFF]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
