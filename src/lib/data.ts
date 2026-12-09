export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  resumeSummary: string;
  shortBio: string;
  github: string;
  linkedin: string;
  resumePath: string;
  graduationYear: string;
  department: string;
  idNumber: string;
  languages: string[];
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  number: string;
}

export interface SkillElement {
  atomicNumber: number;
  symbol: string;
  name: string;
  family: 'Languages' | 'Frontend' | 'Backend' | 'Databases' | 'Tools' | 'Concepts';
  isBrand: boolean;
  row: number;
  col: number;
  projects: string[];
  description: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  kicker: string;
  description: string;
  features: string[];
  tech: string[];
  github: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'experience';
  points: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  type: 'education';
  honours?: string;
}

export type TimelineItem = (ExperienceItem | EducationItem) & {
  year: string;
  title: string;
  subtitle: string;
  detail: string;
  badge?: string;
};

export interface CertificationItem {
  index: string;
  title: string;
  issuer: string;
  year?: string;
}

export interface AchievementItem {
  index: string;
  label: string;
  caption: string;
  detail: string;
  numberValue: number;
  displayNumber: string;
  platform: string;
  brandColor: string;
}

export const PROFILE: Profile = {
  name: 'Meet Sarvaiya',
  firstName: 'MEET',
  lastName: 'SARVAIYA',
  role: 'Full-Stack Software Developer',
  email: 'meetsarvaiya05@gmail.com',
  phone: '+91 94271 28187',
  phoneHref: 'tel:+919427128187',
  location: 'Gandhinagar, Gujarat, India',
  resumeSummary:
    'Full-Stack Software Developer with hands-on experience building web applications using the MERN stack, Java, Python, and AI-powered technologies. Skilled in frontend and backend development, REST API integration, JWT authentication, and database management. Focused on developing responsive, scalable, and user-friendly software solutions. Currently pursuing a B.E. in Computer Engineering with a CGPA of 8.68 through Semester 6.',
  shortBio:
    'Focused on developing responsive, scalable, and user-friendly software solutions with modern web and AI technologies.',
  github: 'https://github.com/Meet25official',
  linkedin: 'https://linkedin.com/in/sarvaiyameet',
  resumePath: '/resume.pdf',
  graduationYear: '2026',
  department: 'Computer Engineering',
  idNumber: 'BE-CE-8.68',
  languages: ['Gujarati (Native)', 'Hindi', 'English'],
};

export const NAV: NavItem[] = [
  { id: 'about', label: 'About', href: '#about', number: '01' },
  { id: 'skills', label: 'Skills', href: '#skills', number: '02' },
  { id: 'work', label: 'Work', href: '#work', number: '03' },
  { id: 'certifications', label: 'Certifications', href: '#certifications', number: '04' },
  { id: 'experience', label: 'Experience', href: '#experience', number: '05' },
  { id: 'achievements', label: 'Achievements', href: '#achievements', number: '06' },
  { id: 'contact', label: 'Contact', href: '#contact', number: '07' },
];

export const SKILL_GROUPS = [
  'All',
  'Languages',
  'Frontend',
  'Backend',
  'Databases',
  'Tools',
  'Concepts',
] as const;

export const SKILLS: SkillElement[] = [
  // Row 1
  {
    atomicNumber: 1,
    symbol: 'Js',
    name: 'JavaScript (ES6+)',
    family: 'Languages',
    isBrand: true,
    row: 1,
    col: 1,
    projects: ['AI Habit Tracker'],
    description: 'Modern asynchronous programming, DOM manipulation, ES6+ modular architecture',
  },
  {
    atomicNumber: 2,
    symbol: 'Py',
    name: 'Python',
    family: 'Languages',
    isBrand: true,
    row: 1,
    col: 2,
    projects: ['Advanced Billing System'],
    description: 'Desktop application development, SQLite integration, backend scripts',
  },
  {
    atomicNumber: 3,
    symbol: 'Jv',
    name: 'Java',
    family: 'Languages',
    isBrand: true,
    row: 1,
    col: 3,
    projects: ['Core Engineering'],
    description: 'Object-oriented programming, data structures, robust enterprise software',
  },
  {
    atomicNumber: 4,
    symbol: 'H5',
    name: 'HTML5',
    family: 'Frontend',
    isBrand: true,
    row: 1,
    col: 4,
    projects: ['AI Habit Tracker', 'Internship Projects'],
    description: 'Semantic document structure, accessibility standards, responsive viewport setup',
  },
  {
    atomicNumber: 5,
    symbol: 'Cs',
    name: 'CSS3',
    family: 'Frontend',
    isBrand: true,
    row: 1,
    col: 5,
    projects: ['AI Habit Tracker', 'Internship Projects'],
    description: 'Modern layout grids, flexbox, custom properties, animations',
  },
  {
    atomicNumber: 6,
    symbol: 'Re',
    name: 'React.js',
    family: 'Frontend',
    isBrand: true,
    row: 1,
    col: 6,
    projects: ['AI Habit Tracker', 'Internship Projects'],
    description: 'Component architecture, state management, hooks, client-side rendering',
  },
  {
    atomicNumber: 7,
    symbol: 'Tw',
    name: 'Tailwind CSS',
    family: 'Frontend',
    isBrand: true,
    row: 1,
    col: 7,
    projects: ['AI Habit Tracker'],
    description: 'Utility-first modern styling, responsive variants, design tokens',
  },
  {
    atomicNumber: 8,
    symbol: 'Bs',
    name: 'Bootstrap',
    family: 'Frontend',
    isBrand: true,
    row: 1,
    col: 8,
    projects: ['Internship Web Apps'],
    description: 'Rapid UI prototyping, grid layouts, accessible mobile-first components',
  },

  // Row 2
  {
    atomicNumber: 9,
    symbol: 'No',
    name: 'Node.js',
    family: 'Backend',
    isBrand: true,
    row: 2,
    col: 1,
    projects: ['AI Habit Tracker', 'Prodigy Info Tech'],
    description: 'Event-driven server runtime, async I/O, REST service implementation',
  },
  {
    atomicNumber: 10,
    symbol: 'Ex',
    name: 'Express.js',
    family: 'Backend',
    isBrand: true,
    row: 2,
    col: 2,
    projects: ['AI Habit Tracker', 'Prodigy Info Tech'],
    description: 'Middleware pipelines, HTTP routing, REST API controllers and error handlers',
  },
  {
    atomicNumber: 11,
    symbol: 'Ra',
    name: 'RESTful APIs',
    family: 'Backend',
    isBrand: false,
    row: 2,
    col: 3,
    projects: ['AI Habit Tracker', 'Prodigy Info Tech', 'Brainy Beam'],
    description: 'Stateless HTTP endpoints, status codes, payload serialization, CRUD actions',
  },
  {
    atomicNumber: 12,
    symbol: 'Mg',
    name: 'MongoDB',
    family: 'Databases',
    isBrand: true,
    row: 2,
    col: 4,
    projects: ['AI Habit Tracker'],
    description: 'NoSQL document schemas, indexing, aggregation pipelines, MongoDB Atlas',
  },
  {
    atomicNumber: 13,
    symbol: 'My',
    name: 'MySQL',
    family: 'Databases',
    isBrand: true,
    row: 2,
    col: 5,
    projects: ['Academic & Enterprise DBs'],
    description: 'Relational database design, joins, normalization, transactional queries',
  },
  {
    atomicNumber: 14,
    symbol: 'Or',
    name: 'Oracle SQL',
    family: 'Databases',
    isBrand: true,
    row: 2,
    col: 6,
    projects: ['Enterprise DB Systems'],
    description: 'Enterprise SQL standards, complex subqueries, data integrity constraints',
  },
  {
    atomicNumber: 15,
    symbol: 'Sq',
    name: 'SQLite',
    family: 'Databases',
    isBrand: true,
    row: 2,
    col: 7,
    projects: ['Advanced Billing System'],
    description: 'Embedded relational database for zero-config lightweight desktop persistence',
  },
  {
    atomicNumber: 16,
    symbol: 'Gm',
    name: 'Gemini AI',
    family: 'Tools',
    isBrand: true,
    row: 2,
    col: 8,
    projects: ['AI Habit Tracker'],
    description: 'Generative AI integration for personalized habit suggestions and insights',
  },

  // Row 3
  {
    atomicNumber: 17,
    symbol: 'Gt',
    name: 'Git',
    family: 'Tools',
    isBrand: true,
    row: 3,
    col: 1,
    projects: ['All Projects & Internships'],
    description: 'Branching strategies, version control, commit history, interactive rebase',
  },
  {
    atomicNumber: 18,
    symbol: 'Gh',
    name: 'GitHub',
    family: 'Tools',
    isBrand: true,
    row: 3,
    col: 2,
    projects: ['Meet25official Repos'],
    description: 'Remote repository hosting, PR reviews, Agile team collaboration',
  },
  {
    atomicNumber: 19,
    symbol: 'Pm',
    name: 'Postman',
    family: 'Tools',
    isBrand: true,
    row: 3,
    col: 3,
    projects: ['Prodigy Info Tech', 'AI Habit Tracker'],
    description: 'API testing, request collection runner, header inspection, auth tokens',
  },
  {
    atomicNumber: 20,
    symbol: 'Vc',
    name: 'VS Code',
    family: 'Tools',
    isBrand: true,
    row: 3,
    col: 4,
    projects: ['All Projects'],
    description: 'Modern development environment, extensions, integrated debugger, terminal',
  },
  {
    atomicNumber: 21,
    symbol: 'Oo',
    name: 'OOP',
    family: 'Concepts',
    isBrand: false,
    row: 3,
    col: 5,
    projects: ['Java & Python Applications'],
    description: 'Encapsulation, inheritance, polymorphism, abstraction in software design',
  },
  {
    atomicNumber: 22,
    symbol: 'Jw',
    name: 'JWT Auth',
    family: 'Concepts',
    isBrand: false,
    row: 3,
    col: 6,
    projects: ['AI Habit Tracker'],
    description: 'Stateless token issuance, signature verification, protected routes',
  },
  {
    atomicNumber: 23,
    symbol: 'Cr',
    name: 'CRUD Operations',
    family: 'Concepts',
    isBrand: false,
    row: 3,
    col: 7,
    projects: ['AI Habit Tracker', 'Billing System'],
    description: 'Create, Read, Update, Delete cycles across SQL and NoSQL engines',
  },
  {
    atomicNumber: 24,
    symbol: 'Rd',
    name: 'Responsive Design',
    family: 'Concepts',
    isBrand: false,
    row: 3,
    col: 8,
    projects: ['Web Application Projects'],
    description: 'Fluid viewports, media queries, mobile-first design, cross-device parity',
  },

  // Row 4
  {
    atomicNumber: 25,
    symbol: 'Ai',
    name: 'API Integration',
    family: 'Concepts',
    isBrand: false,
    row: 4,
    col: 1,
    projects: ['Brainy Beam Technologies', 'AI Habit Tracker'],
    description: 'Third-party API consumption, asynchronous error handling, payload mapping',
  },
  {
    atomicNumber: 26,
    symbol: 'Ve',
    name: 'Vercel',
    family: 'Tools',
    isBrand: true,
    row: 4,
    col: 2,
    projects: ['AI Habit Tracker'],
    description: 'Frontend cloud deployment, continuous deployment, edge CDN delivery',
  },
  {
    atomicNumber: 27,
    symbol: 'Rn',
    name: 'Render',
    family: 'Tools',
    isBrand: true,
    row: 4,
    col: 3,
    projects: ['AI Habit Tracker'],
    description: 'Cloud application hosting for backend web services and REST APIs',
  },
  {
    atomicNumber: 28,
    symbol: 'Ma',
    name: 'Atlas',
    family: 'Databases',
    isBrand: true,
    row: 4,
    col: 4,
    projects: ['AI Habit Tracker'],
    description: 'Fully managed cloud MongoDB cluster with automated backups and security',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-habit-tracker',
    index: '01',
    title: 'AI Habit Tracker',
    kicker: 'MERN Stack + Gemini AI',
    description:
      'Developed an AI-powered habit tracking web application using the MERN stack with Google Gemini AI integration to generate personalized habit suggestions, motivational insights, and progress analytics.',
    features: [
      'Google Gemini AI integration for personalized habit suggestions & motivational insights',
      'JWT authentication, secure session handling, and protected RESTful API endpoints',
      'Daily habit tracking, streak management, and comprehensive visual analytics',
      'Deployed production architecture: Vercel (Frontend), Render (Backend), MongoDB Atlas',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Gemini AI', 'JWT', 'Tailwind CSS'],
    github: 'https://github.com/Meet25official',
  },
  {
    id: 'advanced-billing-system',
    index: '02',
    title: 'Advanced Billing System',
    kicker: 'Python + SQLite',
    description:
      'Built a desktop-based billing system using Python and SQLite for local data storage, providing product catalog management, automated invoice generation, and sales tracking.',
    features: [
      'Comprehensive product inventory management with real-time stock tracking',
      'Instant invoice and receipt generation with accurate calculation algorithms',
      'Sales tracking with historical transaction persistence using SQLite',
      'Simple, user-friendly desktop interface engineered for efficient business operations',
    ],
    tech: ['Python', 'SQLite', 'Desktop UI'],
    github: 'https://github.com/Meet25official',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Full Stack Web Development Intern',
    company: 'Prodigy Info Tech',
    location: 'Mumbai, Maharashtra',
    period: 'July 2024 – August 2024',
    type: 'experience',
    points: [
      'Developed and tested web application features using full-stack technologies.',
      'Built REST APIs and improved backend efficiency by debugging and optimizing.',
      'Collaborated in Agile team to deliver features within sprint deadlines and improve development efficiency.',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'Brainy Beam Technologies Pvt. Ltd.',
    location: 'Ahmedabad, Gujarat',
    period: 'September 2022 – April 2023',
    type: 'experience',
    points: [
      'Developed and maintained web applications with frontend and backend integration.',
      'Worked on UI improvements and API integration for real-world client projects.',
      'Gained practical experience in debugging and improving performance.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.E. in Computer Engineering',
    institution: 'Swaminarayan University, Kalol, Gandhinagar, Gujarat',
    period: 'August 2024 – Present',
    score: 'CGPA: 8.68 (Through Semester 6)',
    type: 'education',
    honours: 'CGPA 8.68',
  },
  {
    degree: 'Diploma in Computer Engineering',
    institution: 'VPMP Polytechnic, Gandhinagar, Gujarat',
    period: 'October 2020 – March 2024',
    score: 'CGPA: 7.64',
    type: 'education',
    honours: 'CGPA 7.64',
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    year: '2024 – Present',
    title: 'B.E. in Computer Engineering',
    subtitle: 'Swaminarayan University, Kalol, Gandhinagar',
    detail: 'Academic pursuit in advanced computer engineering concepts. Maintaining a CGPA of 8.68 through Semester 6.',
    badge: 'CGPA 8.68',
    degree: 'B.E. in Computer Engineering',
    institution: 'Swaminarayan University, Kalol, Gandhinagar, Gujarat',
    period: 'August 2024 – Present',
    score: 'CGPA: 8.68 (Through Semester 6)',
    type: 'education',
  },
  {
    year: 'Jul 2024 – Aug 2024',
    title: 'Full Stack Web Development Intern',
    subtitle: 'Prodigy Info Tech · Mumbai, Maharashtra',
    detail: 'Engineered web features with full-stack technologies, built and optimized REST APIs, and collaborated in an Agile development sprint.',
    badge: 'Internship',
    role: 'Full Stack Web Development Intern',
    company: 'Prodigy Info Tech',
    location: 'Mumbai, Maharashtra',
    period: 'July 2024 – August 2024',
    type: 'experience',
    points: [
      'Developed and tested web application features using full-stack technologies.',
      'Built REST APIs and improved backend efficiency by debugging and optimizing.',
      'Collaborated in Agile team to deliver features within sprint deadlines.',
    ],
  },
  {
    year: '2020 – 2024',
    title: 'Diploma in Computer Engineering',
    subtitle: 'VPMP Polytechnic · Gandhinagar, Gujarat',
    detail: 'Graduated with CGPA 7.64. Built foundational principles in computing, data structures, and software engineering.',
    badge: 'CGPA 7.64',
    degree: 'Diploma in Computer Engineering',
    institution: 'VPMP Polytechnic, Gandhinagar, Gujarat',
    period: 'October 2020 – March 2024',
    score: 'CGPA: 7.64',
    type: 'education',
  },
  {
    year: 'Sep 2022 – Apr 2023',
    title: 'Web Development Intern',
    subtitle: 'Brainy Beam Technologies Pvt. Ltd. · Ahmedabad, Gujarat',
    detail: 'Delivered frontend and backend integration for real-world client projects, refined UI components, integrated APIs, and improved application runtime efficiency.',
    badge: 'Internship',
    role: 'Web Development Intern',
    company: 'Brainy Beam Technologies Pvt. Ltd.',
    location: 'Ahmedabad, Gujarat',
    period: 'September 2022 – April 2023',
    type: 'experience',
    points: [
      'Developed and maintained web applications with frontend and backend integration.',
      'Worked on UI improvements and API integration for real-world client projects.',
      'Gained practical experience in debugging and improving performance.',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    index: '01',
    title: 'Oracle Cloud Infrastructure 2023 AI Certified Foundations Associate',
    issuer: 'Oracle Cloud Infrastructure',
    year: '2023',
  },
  {
    index: '02',
    title: 'Full Stack Development',
    issuer: 'Royal Technosoft Pvt. Ltd.',
    year: '2023',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: '01 / 06',
    label: 'Academic Distinction',
    caption: 'B.E. Computer Engineering',
    detail: 'Swaminarayan University · Through Semester 6',
    numberValue: 8.68,
    displayNumber: '8.68',
    platform: 'Academic Excellence',
    brandColor: '#0d0d0d',
  },
  {
    index: '02 / 06',
    label: 'Diploma Distinction',
    caption: 'Diploma in Computer Engineering',
    detail: 'VPMP Polytechnic, Gandhinagar',
    numberValue: 7.64,
    displayNumber: '7.64',
    platform: 'VPMP Polytechnic',
    brandColor: '#0d0d0d',
  },
  {
    index: '03 / 06',
    label: 'Industry Internships',
    caption: 'Prodigy Info Tech & Brainy Beam',
    detail: 'Full Stack & Web Engineering experience',
    numberValue: 2,
    displayNumber: '02',
    platform: 'Industry Experience',
    brandColor: '#0d0d0d',
  },
  {
    index: '04 / 06',
    label: 'Professional Certifications',
    caption: 'Oracle AI & Full Stack Development',
    detail: 'Oracle Cloud Infrastructure & Royal Technosoft',
    numberValue: 2,
    displayNumber: '02',
    platform: 'Certifications',
    brandColor: '#0d0d0d',
  },
  {
    index: '05 / 06',
    label: 'Full Stack Projects',
    caption: 'AI Habit Tracker & Billing System',
    detail: 'MERN + Gemini AI, Python + SQLite',
    numberValue: 2,
    displayNumber: '02',
    platform: 'Production Code',
    brandColor: '#0d0d0d',
  },
  {
    index: '06 / 06',
    label: 'Spoken Languages',
    caption: 'Gujarati, Hindi, English',
    detail: 'Multilingual communication capability',
    numberValue: 3,
    displayNumber: '03',
    platform: 'Communication',
    brandColor: '#0d0d0d',
  },
];
