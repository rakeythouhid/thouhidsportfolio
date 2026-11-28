export interface NavItem {
  id: string;
  label: string;
}

export interface SocialLink {
  label: 'GitHub' | 'LinkedIn';
  url: string;
  handle: string;
}

export interface ProfileData {
  eyebrow: string;
  fullName: string;
  shortBrand: string;
  title: string;
  heroBio: string;
  emailPlaceholder: string;
  isEmailConfigured: boolean;
  location: string;
  university: string;
  department: string;
  cvUrl: string | null;
  profileImageUrl: string | null;
  socials: SocialLink[];
  about: {
    heading: string;
    paragraphs: string[];
    highlights: Array<{
      label: string;
      value: string;
    }>;
  };
  contactPrompt: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
  editableHint?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  shortDescription: string;
  detailedDescription: string;
  context: string;
  highlights: string[];
  techStack: string[];
  imageUrl: string | null;
  imageAlt: string;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  isPlaceholderDetails?: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  award: string;
  team: string;
  year: string;
  description: string;
  certificateImageUrl: string | null;
  certificateAlt: string;
  verified: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  shortName: string;
  degree: string;
  department: string;
  period: string;
  expectedGraduation: string;
  location: string;
  notes: string[];
}
