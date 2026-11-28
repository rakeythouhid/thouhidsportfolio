import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin } from 'lucide-react';
import { profileData } from '@/data/profile';
import { ProfilePhoto } from '@/components/ProfilePhoto';
import { CvModal } from '@/components/CvModal';

export function Hero() {
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  const handleCvClick = () => {
    if (profileData.cvUrl) {
      const link = document.createElement('a');
      link.href = profileData.cvUrl;
      link.download = 'Md-Thouhidul-Islam-Apurbo-CV.pdf';
      link.click();
      return;
    }
    setCvModalOpen(true);
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      {/* Subtle ambient top radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[440px] w-[760px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 157, 255, 0.11) 0%, rgba(8, 9, 11, 0) 70%)',
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Typography & CTA */}
          <div className="lg:col-span-7">
            <motion.p
              {...fadeUp(0)}
              className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-[#8B9DFF]"
            >
              {profileData.eyebrow}
            </motion.p>

            <motion.h1
              {...fadeUp(0.06)}
              className="mt-4 max-w-[16ch] text-[2.1rem] font-semibold uppercase leading-[1.08] tracking-[-0.025em] text-[#F5F5F7] sm:text-5xl lg:text-[3.25rem]"
            >
              {profileData.fullName}
            </motion.h1>

            <motion.p
              {...fadeUp(0.12)}
              className="mt-3.5 text-xl font-medium tracking-tight text-[#A1A1AA] sm:text-2xl"
            >
              {profileData.title}
            </motion.p>

            <motion.p
              {...fadeUp(0.18)}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-[17px]"
            >
              {profileData.heroBio}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              {...fadeUp(0.24)}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#8B9DFF] to-[#7488FF] px-6 py-3 text-sm font-semibold text-[#08090B] transition-transform duration-200 hover:-translate-y-0.5 hover:opacity-95 active:translate-y-0"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={handleCvClick}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#25262B] bg-[#111318] px-6 py-3 text-sm font-medium text-[#F5F5F7] transition-colors duration-200 hover:border-[#3A3D47] hover:bg-[#161920]"
              >
                <Download className="h-4 w-4 text-[#8B9DFF]" />
                <span>Download CV</span>
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div
              {...fadeUp(0.3)}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              {profileData.socials.map((social) => {
                const Icon = social.label === 'GitHub' ? Github : Linkedin;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} profile`}
                    className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border border-[#25262B] bg-[#111318]/70 px-4 py-2 text-sm text-[#A1A1AA] transition-colors hover:border-[#3A3D47] hover:text-[#F5F5F7]"
                  >
                    <Icon className="h-4 w-4 text-[#8B9DFF]" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right column: Portrait presentation area */}
          <div className="lg:col-span-5">
            <ProfilePhoto
              src={profileData.profileImageUrl}
              alt="Portrait of Md. Thouhidul Islam Apurbo"
            />
          </div>
        </div>
      </div>

      <CvModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        onNavigateContact={scrollToContact}
      />
    </section>
  );
}
