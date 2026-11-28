import type { SkillCategory } from '@/types';

/**
 * Editable Technical Skills Configuration
 * ---------------------------------------------------------------------------
 * Only include technologies you have confirmed and used directly.
 * No proficiency percentages, progress bars, or unverified tools are shown.
 *
 * To add a skill: append its name string to the `items` array of the
 * corresponding category below.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description: 'Languages used in coursework and software development projects.',
    items: [
      'PHP',
      'SQL',
      // Add confirmed languages here, e.g.:
      // 'C',
      // 'C++',
      // 'JavaScript',
      // 'Python',
    ],
    editableHint: 'Add confirmed languages in src/data/skills.ts',
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Libraries and technologies for building user interfaces.',
    items: [
      'React',
      // Add confirmed frontend technologies here, e.g.:
      // 'HTML5',
      // 'CSS3',
      // 'Tailwind CSS',
    ],
    editableHint: 'Add confirmed frontend tools in src/data/skills.ts',
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Server-side frameworks and application development.',
    items: [
      'Laravel',
      // Add confirmed backend technologies here, e.g.:
      // 'Node.js',
      // 'Express.js',
    ],
    editableHint: 'Add confirmed backend tools in src/data/skills.ts',
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational database design, querying, and data management.',
    items: [
      'MySQL',
      'Relational Database Management',
      // Add confirmed databases here, e.g.:
      // 'MongoDB',
      // 'PostgreSQL',
    ],
    editableHint: 'Add confirmed databases in src/data/skills.ts',
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    description: 'Version control and collaborative development workflows.',
    items: [
      'GitHub',
      // Add confirmed developer tools here, e.g.:
      // 'Git',
      // 'VS Code',
      // 'Postman',
    ],
    editableHint: 'Add confirmed tools in src/data/skills.ts',
  },
];
