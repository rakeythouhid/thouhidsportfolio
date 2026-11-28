import type { AchievementItem } from '@/types';

/**
 * Verified achievements data.
 * Only include officially verified distinctions, awards, and real event assets.
 */
export const achievementsData: AchievementItem[] = [
  {
    id: 'nasa-space-apps-2026',
    title: 'NASA SPACE APPS CHALLENGE 2026',
    event: 'Dhaka Local Event',
    award: '1st Runner-up',
    team: 'Team Last Call',
    year: '2026',
    dateLabel: 'November 14–15, 2026',
    projectTitle: 'Meghbedh',
    prototypeUrl: 'https://meghbhed-prototype.vercel.app/',
    description:
      'Recognized as 1st Runner-up at the NASA Space Apps Challenge 2026 Dhaka Local Event as part of Team Last Call with our project Meghbedh, alongside receiving the Galactic Problem Solver certificate.',
    media: [
      {
        id: 'meghbedh-award-announcement',
        label: 'Award Announcement',
        caption: 'Team Last Call — 1st Runner-up (Dhaka Local Event)',
        imageUrl: '/images/meghbedh/award-photo.jpg',
        imageAlt:
          'NASA Space Apps Challenge 2026 Dhaka 1st Runner-up announcement graphic featuring Team Last Call',
        fit: 'contain',
      },
      {
        id: 'meghbedh-certificate',
        label: 'Official Certificate',
        caption:
          'Galactic Problem Solver Certificate — Md. Thouhidul Islam Apurbo',
        imageUrl: '/images/meghbedh/certificate-1.jpg',
        imageAlt:
          'NASA Space Apps Challenge 2026 Galactic Problem Solver certificate presented to Md. Thouhidul Islam Apurbo',
        fit: 'contain',
        isCertificate: true,
      },
      {
        id: 'meghbedh-team-ceremony',
        label: 'Award Ceremony',
        caption: 'Team Last Call on stage with the 1st Runner-up trophy',
        imageUrl: '/images/meghbedh/team-photo.jpg',
        imageAlt:
          'Team Last Call posing on stage at the NASA Space Apps Challenge 2026 Award Giving Ceremony',
        fit: 'cover',
        objectPosition: '50% 25%',
      },
    ],
    verified: true,
  },
];
