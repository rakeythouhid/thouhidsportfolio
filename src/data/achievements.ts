import type { AchievementItem } from '@/types';

/**
 * Verified achievements data.
 * Only include officially verified distinctions and awards.
 *
 * To add a certificate or event photo:
 * 1. Place the image in `public/achievements/nasa-space-apps-2026.jpg`
 * 2. Set `certificateImageUrl: '/achievements/nasa-space-apps-2026.jpg'`
 */
export const achievementsData: AchievementItem[] = [
  {
    id: 'nasa-space-apps-2026',
    title: 'NASA SPACE APPS CHALLENGE 2026',
    event: 'Dhaka Local Event',
    award: '1st Runner-up',
    team: 'Team Last Call',
    year: '2026',
    description:
      'Recognized as 1st Runner-up at the NASA Space Apps Challenge 2026 Dhaka Local Event as part of Team Last Call with the project Meghbedh.',
    certificateImageUrl: null,
    certificateAlt: 'NASA Space Apps Challenge 2026 Dhaka Local Event certificate placeholder',
    verified: true,
  },
];
