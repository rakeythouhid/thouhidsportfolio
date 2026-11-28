import type { ProfileData } from '@/types';

/**
 * Core personal profile & branding configuration.
 * Edit this file to update your photo, CV link, email address, and bio.
 *
 * To update your profile photo:
 * 1. Replace `public/images/profile.png` (or place a file in `src/assets/`)
 * 2. Update `profileImageUrl` below if using a different filename
 *
 * To add your CV:
 * 1. Place your PDF in `public/cv/Md-Thouhidul-Islam-Apurbo-CV.pdf`
 * 2. Set `cvUrl: '/cv/Md-Thouhidul-Islam-Apurbo-CV.pdf'`
 */
export const profileData: ProfileData = {
  eyebrow: "HELLO, I'M",
  fullName: 'Md. Thouhidul Islam Apurbo',
  shortBrand: 'Thouhidul Islam Apurbo',
  title: 'Aspiring Software Engineer',
  heroBio:
    'A Computer Science and Engineering student passionate about building meaningful digital experiences, solving real-world problems, and continuously exploring new technologies.',
  emailPlaceholder: 'rakeythouhid952@gmail.com',
  isEmailConfigured: true,
  location: 'Editable Location',
  university: 'Ahsanullah University of Science and Technology (AUST)',
  department: 'Department of Computer Science and Engineering',
  cvUrl: null,
  profileImageUrl: '/images/profile.png',
  socials: [
    {
      label: 'GitHub',
      url: 'https://github.com/rakeythouhid',
      handle: 'github.com/rakeythouhid',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/thouhid-rakey-42a24728a/',
      handle: 'linkedin.com/in/thouhid-rakey-42a24728a',
    },
  ],
  about: {
    heading: 'Learning through building, one practical system at a time.',
    paragraphs: [
      "I'm an undergraduate student in Computer Science and Engineering at Ahsanullah University of Science and Technology (AUST), drawn to how well-structured software can solve everyday problems clearly and reliably.",
      "Across university lab projects and team hackathons, I've enjoyed working on practical applications—whether designing relational banking workflows, building an online crime reporting system with Laravel and MySQL, or collaborating with Team Last Call on Meghbedh at the NASA Space Apps Challenge 2026.",
      "Right now, I'm focused on deepening my core software engineering and database fundamentals, writing cleaner full-stack code, and taking on projects and internships where I can contribute and keep learning.",
    ],
    highlights: [
      {
        label: 'University',
        value: 'Ahsanullah University of Science and Technology (AUST)',
      },
      {
        label: 'Department',
        value: 'Computer Science and Engineering',
      },
      {
        label: 'Technical Interests',
        value: 'Web Applications, Backend Logic & Database Systems',
      },
      {
        label: 'Team Collaboration',
        value: 'Team Last Call — NASA Space Apps Challenge 2026',
      },
    ],
  },
  contactPrompt:
    "Have an opportunity, an idea, or a project in mind? Let's connect.",
};
