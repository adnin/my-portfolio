export type ResumeRole = {
  company: string;
  title: string;
  dates: string;
  bullets: string[];
};

export const headline = 'Mobile Engineer | Full-Stack Developer';
export const location = 'Philippines (open to remote)';
export const summary = [
  'Build production mobile apps and enterprise web + API systems with a focus on clean architecture, performance, and reliability.',
  'Strong in React Native (Expo), TypeScript frontends, and Laravel backends.',
];

export const coreSkills = [
  'React Native (Expo)',
  'TypeScript',
  'React / Next.js',
  'Vue / Angular',
  'Laravel',
  'Node.js',
  'MySQL',
  'Redis',
  'RBAC / Policies',
  'SSO',
  'CI/CD',
  'Testing',
];

export const roles: ResumeRole[] = [
  {
    company: 'ViewQwest',
    title: 'Mobile Engineer',
    dates: 'Sep 2019 — Present',
    bullets: [
      'Shipped production mobile features with strong UX, reliability, and maintainable architecture.',
      'Built role-based portals and internal tooling with predictable workflows.',
      'Worked across UI, API integration, and release readiness (self-QA).',
    ],
  },
  {
    company: 'Questronix',
    title: 'Software Developer',
    dates: 'Aug 2018 — Aug 2019',
    bullets: [
      'Delivered web features and integrations with a focus on clean code and maintainability.',
    ],
  },
  {
    company: '11-FTC Enterprises',
    title: 'Software Developer',
    dates: 'Jun 2018 — Jul 2019',
    bullets: [
      'Built business apps and portals; improved UI flows and data handling.',
    ],
  },
  {
    company: 'Wireless Link Technologies',
    title: 'Software Developer',
    dates: 'May 2017 — Jun 2018',
    bullets: [
      'Implemented web application features and supported production systems.',
    ],
  },
];

export const projects = [
  {
    name: 'Enterprise Portals (2024)',
    bullets: [
      'Microsoft SSO authentication, staff management, and RBAC.',
      'Admin dashboards for daily operations.',
    ],
  },
  {
    name: 'OTP Verification (2022)',
    bullets: ['Secure OTP-based user verification flow.'],
  },
  {
    name: 'Online Product Portal (2022)',
    bullets: ['Product catalog with add-ons and integrated card payments.'],
  },
  {
    name: 'My Cocolife (2023)',
    bullets: ['Financial protection mobile application.'],
  },
  {
    name: 'Supply Chain Financing — UnionBank (2022)',
    bullets: ['Automated collections and disbursements using digital invoice presentment.'],
  },
];
