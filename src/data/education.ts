import type { EducationItem } from '@/types';

/**
 * Academic background data.
 * Update `period`, `expectedGraduation`, and `notes` when ready.
 */
export const educationData: EducationItem[] = [
  {
    id: 'aust-cse',
    institution: 'Ahsanullah University of Science and Technology (AUST)',
    shortName: 'AUST',
    degree: 'Bachelor of Science in Computer Science and Engineering',
    department: 'Department of Computer Science and Engineering',
    period: 'Undergraduate — Timeline Editable',
    expectedGraduation: 'Expected Graduation: [Editable Year]',
    location: 'Dhaka, Bangladesh',
    notes: [
      'Coursework & Lab Projects: Software Development (LawConnect), Database Systems (Bank Management System)',
      'Active participation in collaborative engineering and hackathon teams',
    ],
  },
];
