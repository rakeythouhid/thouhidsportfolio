import type { ProjectItem } from '@/types';

/**
 * Featured projects configuration.
 *
 * Replace `githubUrl`, `liveDemoUrl`, `imageUrl`, and placeholder notes
 * once repositories, screenshots, and live deployments are ready.
 * Never add fabricated repository links, metrics, or unverified stats.
 */
export const projectsData: ProjectItem[] = [
  {
    id: 'meghbedh',
    title: 'Meghbedh',
    subtitle: 'NASA Space Apps Challenge 2026',
    category: 'Hackathon',
    shortDescription:
      'Collaborative hackathon project developed with Team Last Call for the NASA Space Apps Challenge 2026 Dhaka Local Event, earning 1st Runner-up.',
    detailedDescription:
      'Meghbedh was built by Team Last Call during the NASA Space Apps Challenge 2026 at the Dhaka Local Event, where the team achieved 1st Runner-up. Detailed problem scope, architecture notes, screenshots, and repository links can be updated here when published.',
    context: 'Dhaka Local Event · 1st Runner-up · Team Last Call',
    highlights: [
      'Awarded 1st Runner-up at the NASA Space Apps Challenge 2026 Dhaka Local Event',
      'Designed and built collaboratively as part of Team Last Call',
      'Detailed feature breakdown and architecture notes pending addition',
    ],
    techStack: ['Hackathon Prototype', 'Tech Stack Placeholder'],
    imageUrl: '/images/meghbedh/award-photo.jpg',
    imageAlt:
      'Meghbedh — Team Last Call 1st Runner-up at NASA Space Apps Challenge 2026 Dhaka',
    imageFit: 'contain',
    githubUrl: null,
    liveDemoUrl: 'https://meghbhed-prototype.vercel.app/',
    isPlaceholderDetails: true,
  },
  {
    id: 'lawconnect',
    title: 'LawConnect',
    subtitle: 'Online Crime Reporting System',
    category: 'Full-Stack Web',
    shortDescription:
      'A university software development project designed to structure online crime reporting, case submissions, and database-backed record tracking.',
    detailedDescription:
      'LawConnect is an online crime reporting web application created as a university software development project. Implemented with Laravel, PHP, and MySQL, it organizes incident reporting workflows and structured relational case storage.',
    context: 'University Software Development Project',
    highlights: [
      'Structured online incident reporting and case submission workflow',
      'Relational MySQL database backing case records and user data',
      'Built on the Laravel MVC architecture with server-side PHP logic',
    ],
    techStack: ['Laravel', 'PHP', 'MySQL'],
    imageUrl: null,
    imageAlt: 'LawConnect online crime reporting system screenshot placeholder',
    githubUrl: null,
    liveDemoUrl: null,
    isPlaceholderDetails: true,
  },
  {
    id: 'pulse-of-hope',
    title: 'Pulse of Hope',
    subtitle: 'Blood Donation Platform',
    category: 'MERN Stack',
    shortDescription:
      'A blood donation and donor management platform concept built around React and MERN-based development to help organize donor availability.',
    detailedDescription:
      'Pulse of Hope is a blood donation platform concept focused on donor management and connecting people seeking blood with registered donors. Built around React and MERN-based development patterns for clean, responsive workflows.',
    context: 'Blood Donation & Donor Management Concept',
    highlights: [
      'Donor management and blood request coordination concept',
      'Component-driven user interface built with React',
      'Structured around MERN-based full-stack development principles',
    ],
    techStack: ['React', 'MERN Stack'],
    imageUrl: null,
    imageAlt: 'Pulse of Hope blood donation platform screenshot placeholder',
    githubUrl: null,
    liveDemoUrl: null,
    isPlaceholderDetails: true,
  },
  {
    id: 'bank-management-system',
    title: 'Bank Management System',
    subtitle: 'Database Lab Project',
    category: 'Database Systems',
    shortDescription:
      'A university Database Lab project focused on modeling core banking operations, account records, and structured relational data management.',
    detailedDescription:
      'Developed for the university Database Lab course, the Bank Management System models fundamental banking operations and account workflows with an emphasis on relational schema design, data consistency, and structured database queries.',
    context: 'University Database Lab Project',
    highlights: [
      'Relational schema modeling customer accounts and banking operations',
      'Structured transaction and balance record management workflows',
      'Specific implementation language/UI tools editable in src/data/projects.ts',
    ],
    techStack: ['Relational Database', 'SQL', 'Stack Placeholder'],
    imageUrl: null,
    imageAlt: 'Bank Management System screenshot placeholder',
    githubUrl: null,
    liveDemoUrl: null,
    isPlaceholderDetails: true,
  },
];
