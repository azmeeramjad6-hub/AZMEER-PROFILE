export interface NavItem {
  id: string;
  label: string;
}

export type LearningStage = 'Exploring' | 'Practicing' | 'Building Projects';

export interface SkillItem {
  id: string;
  name: string;
  category: 'Language' | 'Core Engineering' | 'Data & Intelligence';
  stage: LearningStage;
  focus: string;
  notes: string;
}

export interface ProjectItem {
  id: string;
  slotLabel: string;
  category: 'AI' | 'Web' | 'Database';
  title: string;
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  liveDemoUrl: string;
  sourceCodeUrl: string;
  hideSourceCode?: boolean;
  isPlaceholder: boolean;
}

export interface AiDevPillar {
  id: string;
  title: string;
  summary: string;
  details: string;
  focusPoints: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'ai-dev', label: 'AI & Dev' },
  { id: 'contact', label: 'Contact' },
];

export const INITIAL_SKILLS: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Language',
    stage: 'Practicing',
    focus: 'Scripting, data handling, and AI logic foundations',
    notes: 'Writing clean scripts, exploring automation workflows, and practicing foundational AI libraries.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Language',
    stage: 'Practicing',
    focus: 'Interactive UI logic, async APIs, and modern ES6+ patterns',
    notes: 'Building responsive client-side interactions, state management, and clean browser modules.',
  },
  {
    id: 'html-css',
    name: 'HTML & CSS',
    category: 'Language',
    stage: 'Building Projects',
    focus: 'Semantic markup, responsive layouts, and modern styling',
    notes: 'Structuring accessible interfaces with CSS Grid, Flexbox, and dark-theme visual systems.',
  },
  {
    id: 'artificial-intelligence',
    name: 'Artificial Intelligence',
    category: 'Data & Intelligence',
    stage: 'Exploring',
    focus: 'Applied AI concepts, prompt engineering, and smart tools',
    notes: 'Learning how modern AI models integrate into everyday software workflows and utilities.',
  },
  {
    id: 'web-development',
    name: 'Web Development',
    category: 'Core Engineering',
    stage: 'Building Projects',
    focus: 'Component architecture, routing, and responsive design',
    notes: 'Combining modern frontend frameworks with clean UX and performance-conscious layouts.',
  },
  {
    id: 'software-development',
    name: 'Software Development',
    category: 'Core Engineering',
    stage: 'Practicing',
    focus: 'Problem solving, modular code structure, and version control',
    notes: 'Developing maintainable applications from concept and design through testing and iteration.',
  },
  {
    id: 'database-development',
    name: 'Database Development',
    category: 'Data & Intelligence',
    stage: 'Exploring',
    focus: 'Schema design, structured queries, and data persistence',
    notes: 'Practicing relational modeling, clean query structure, and reliable application storage.',
  },
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'project-slot-1',
    slotLabel: 'Live Project 01',
    category: 'AI',
    title: 'Velqora AI',
    description:
      'Live AI application hosted at velqora.ai.studio. Click Live Demo to open the app in a new tab.',
    technologies: ['Artificial Intelligence', 'Web Interface'],
    image: '/src/assets/images/project_ai_workspace_1796290380206.jpg',
    imageAlt: 'Dark futuristic glass monitor displaying red neural waveform visualization',
    liveDemoUrl: 'https://velqora.ai.studio/',
    sourceCodeUrl: '',
    hideSourceCode: true,
    isPlaceholder: false,
  },
  {
    id: 'project-slot-2',
    slotLabel: 'Live Project 02',
    category: 'Web',
    title: 'Al-Quran Al-Kareem Tilawat',
    description:
      'Live web application hosted at al-quran-al-kareem-tilawat.ai.studio. Click Live Demo to open it directly in a new tab.',
    technologies: ['JavaScript', 'HTML & CSS', 'Web Development'],
    image: '/src/assets/images/project_web_architecture_1796290380209.jpg',
    imageAlt: 'Layered dark smoked glass interface planes with crimson light edges',
    liveDemoUrl: 'https://al-quran-al-kareem-tilawat.ai.studio/',
    sourceCodeUrl: '',
    hideSourceCode: true,
    isPlaceholder: false,
  },
  {
    id: 'project-slot-3',
    slotLabel: 'Live Project 03',
    category: 'Database',
    title: 'Code Analyzer',
    description:
      'Live code analysis tool. Click Live Demo to launch the tool directly in a new tab.',
    technologies: ['Software Development', 'Python'],
    image: '/src/assets/images/project_database_matrix_1796290381396.jpg',
    imageAlt: 'Dark anodized modular storage units with thin glowing crimson indicators',
    liveDemoUrl: 'https://my-code-analyzer-752460274981.asia-southeast1.run.app/',
    sourceCodeUrl: '',
    hideSourceCode: true,
    isPlaceholder: false,
  },
];

export const AI_DEV_PILLARS: AiDevPillar[] = [
  {
    id: 'ai-apps',
    title: 'AI Applications',
    summary: 'Designing practical interfaces that bring intelligent capabilities to everyday workflows.',
    details:
      'Exploring how modern language and reasoning models can be wrapped in fast, reliable, user-focused applications that solve real problems clearly.',
    focusPoints: ['Human-centered AI UX', 'Structured model outputs', 'Reliable validation layers'],
  },
  {
    id: 'intelligent-software',
    title: 'Intelligent Software',
    summary: 'Combining foundational software engineering with adaptive logic and clean architecture.',
    details:
      'Focusing on modular codebases where smart features enhance usability without sacrificing clarity, maintainability, or speed.',
    focusPoints: ['Modular system design', 'Clean TypeScript & Python logic', 'Maintainable state flows'],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    summary: 'Crafting dark-mode, high-contrast, responsive web experiences built for every screen.',
    details:
      'Developing semantic, accessible, and visually sharp web interfaces with intentional typography, smooth transitions, and modern tooling.',
    focusPoints: ['Responsive mobile-first grids', 'Accessible interactive UI', 'Performance optimization'],
  },
  {
    id: 'automation',
    title: 'Automation',
    summary: 'Eliminating repetitive manual tasks through structured scripts and connected workflows.',
    details:
      'Learning to connect data sources, developer tools, and repeatable processes so routine work becomes faster and less error-prone.',
    focusPoints: ['Python workflow scripting', 'Data transformation pipelines', 'Developer productivity tools'],
  },
  {
    id: 'digital-solutions',
    title: 'Modern Digital Solutions',
    summary: 'Turning concepts into thoughtful digital products with precision and purpose.',
    details:
      'Bridging visual design, software logic, and database thinking to deliver cohesive digital tools that feel effortless to navigate.',
    focusPoints: ['End-to-end problem framing', 'Clean data modeling', 'Polished visual execution'],
  },
];

export const CONTACT_EMAIL = 'azmeeramjad6@gmail.com';

export const INSTAGRAM_PROFILE = {
  username: '@hafizazmeer',
  url: 'https://www.instagram.com/hafizazmeer/',
};
