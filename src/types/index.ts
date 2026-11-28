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
  imageFit?: 'cover' | 'contain';
  githubUrl: string | null;
  liveDemoUrl: string | null;
  isPlaceholderDetails?: boolean;
}

export interface AchievementMediaItem {
  id: string;
  label: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
  fit: 'cover' | 'contain';
  objectPosition?: string;
  isCertificate?: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  award: string;
  team: string;
  year: string;
  dateLabel?: string;
  projectTitle?: string;
  prototypeUrl?: string;
  description: string;
  media: AchievementMediaItem[];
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

export interface ResearchPublication {
  id: string;
  paperTitle: string;
  conference: string;
  year: string;
  status: string;
  certificateImageUrl: string;
  certificateAlt: string;
}
