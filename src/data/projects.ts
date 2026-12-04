import type { Project } from '../types';

// Only facts from the resume are stored here. `github` / `live` stay undefined until real URLs exist.
export const projects: Project[] = [
  {
    id: 'executive-3d-portfolio',
    title: 'Executive 3D Portfolio & Digital Workspace',
    status: 'Completed',
    visual: 'office',
    accent: '#C6A56B',
    summary: 'An interactive 3D portfolio set in a virtual executive office.',
    description: [
      'Built an interactive 3D portfolio set in a virtual executive office, with interactive 3D elements and navigation.',
      'Designed for responsive layouts and an immersive experience to showcase skills, projects, and creative work.',
    ],
    purpose: 'Showcase skills, projects, and creative work through an immersive, responsive experience.',
    features: [
      'Virtual executive office setting',
      'Interactive 3D elements and navigation',
      'Responsive layouts',
      'Immersive experience',
    ],
    technologies: ['React', 'TypeScript', 'Three.js', 'React Three Fiber', 'Drei', 'GSAP', 'CSS'],
  },
  {
    id: 'renting-out',
    title: 'RENTING OUT – Workspace Sharing Platform',
    status: 'In Development',
    visual: 'rental',
    accent: '#6FB3A8',
    summary: 'A marketplace connecting workspace providers with workspace seekers.',
    description: [
      'Developing a marketplace connecting workspace providers with workspace seekers, supporting daily, weekly, and monthly rentals.',
      'Following a frontend-first approach. Firebase integration is planned for backend and data management.',
    ],
    purpose: 'Connect workspace providers with workspace seekers.',
    features: [
      'Marketplace for workspace providers and seekers',
      'Daily, weekly, and monthly rentals',
      'Frontend-first development approach',
      'Target platforms: Web, Android, and iOS',
    ],
    technologies: ['React', 'TypeScript', 'JavaScript'],
    notes: ['Firebase integration is planned for backend and data management. It has not been completed.'],
  },
  {
    id: 'multilingual-learning-chatbot',
    title: 'Multilingual Learning Chatbot',
    status: 'Prototype',
    visual: 'chat',
    accent: '#9AA5F0',
    summary: 'A prototype chatbot concept that supports learning through multiple languages.',
    description: [
      'Developed a prototype chatbot concept that supports learning through multiple languages.',
      'Explored technology solutions for accessible and interactive education.',
    ],
    purpose: 'Explore technology solutions for accessible and interactive education.',
    features: [
      'Chatbot concept that supports learning through multiple languages',
      'Prototype built for NextGen Hackathon 2026 – Hack Hive',
    ],
    technologies: [],
    event: 'NextGen Hackathon 2026 – Hack Hive',
  },
];

export const projectIndex = (id: string): number => Math.max(0, projects.findIndex((p) => p.id === id));
