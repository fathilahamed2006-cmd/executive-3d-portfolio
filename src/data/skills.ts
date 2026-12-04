import type { IconKey, Skill, SkillCategory } from '../types';

type Row = [name: string, icon: IconKey, description: string, aliases?: string[]];

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const category = (id: string, title: string, summary: string, icon: IconKey, rows: Row[]): SkillCategory => ({
  id,
  title,
  summary,
  icon,
  skills: rows.map(([name, ic, description, aliases]): Skill => ({
    id: `${id}-${slug(name)}`,
    name,
    icon: ic,
    description,
    aliases,
  })),
});

// Exact resume skills. PHP intentionally appears in two categories. No proficiency levels are stored.
export const skillCategories: SkillCategory[] = [
  category('languages', 'Programming Languages', 'Languages used for software and web development.', 'Code2', [
    ['C', 'Code2', 'A general-purpose, low-level programming language.'],
    ['Java', 'Coffee', 'An object-oriented, general-purpose programming language.'],
    ['Python', 'Terminal', 'A high-level language used for scripting, automation and data work.'],
    ['JavaScript', 'Braces', 'The programming language of the web, running in browsers and on servers.'],
    ['TypeScript', 'FileCode2', 'A typed superset of JavaScript that compiles to plain JavaScript.'],
    ['PHP', 'Server', 'A server-side scripting language widely used for web applications.'],
  ]),
  category('frontend', 'Frontend Development', 'Building interfaces, motion and 3D experiences in the browser.', 'Layout', [
    ['HTML5', 'Globe', 'The standard markup language for structuring web content.'],
    ['CSS3', 'Palette', 'The stylesheet language for layout, typography and visual design.', ['CSS']],
    ['React', 'Atom', 'A component-based JavaScript library for building user interfaces.'],
    ['AngularJS', 'Shield', 'A JavaScript front-end framework for building web applications.'],
    ['Three.js', 'Box', 'A JavaScript library for rendering 3D graphics in the browser with WebGL.'],
    ['React Three Fiber', 'Boxes', 'A React renderer for Three.js that lets 3D scenes be built as components.'],
    ['GSAP', 'Sparkles', 'A JavaScript animation library for timelines, easing and motion design.'],
  ]),
  category('backend', 'Backend & Database', 'Server-side logic and data storage.', 'Server', [
    ['Node.js', 'Hexagon', 'A JavaScript runtime for running code on the server.'],
    ['PHP', 'Server', 'A server-side scripting language widely used for web applications.'],
    ['MySQL', 'Database', 'An open-source relational database management system.'],
  ]),
  category('design', 'UI/UX & Creative Design', 'Interface design, graphics and 3D content creation.', 'Palette', [
    ['Figma', 'Figma', 'A collaborative interface design and prototyping tool.'],
    ['Canva', 'Brush', 'An online graphic design platform.'],
    ['Adobe Photoshop', 'Image', 'A raster image editing and compositing application.'],
    ['Adobe Illustrator', 'PenTool', 'A vector graphics design application.'],
    ['Blender', 'Box', 'An open-source suite for 3D modelling, animation and rendering.'],
  ]),
  category('tools', 'Development Tools', 'Everyday tooling for version control, editing and packages.', 'Wrench', [
    ['Git', 'GitBranch', 'A distributed version control system.'],
    ['GitHub', 'Github', 'A platform for hosting code and collaborating with Git.'],
    ['Visual Studio Code', 'FileCode2', 'A source-code editor with a large extension ecosystem.'],
    ['npm', 'Package', 'The default package manager for JavaScript and Node.js.'],
    ['pnpm', 'Package', 'A fast, disk-efficient package manager for JavaScript.'],
  ]),
  category('interests', 'Professional Interests', 'Areas of work I am focused on and keen to grow in.', 'Compass', [
    ['Full Stack Development', 'Layers', 'A professional interest listed on my resume.'],
    ['UI/UX Design', 'Layout', 'A professional interest listed on my resume.'],
    ['Artificial Intelligence', 'Brain', 'A professional interest listed on my resume.'],
    ['Interactive 3D Web Development', 'Box', 'A professional interest listed on my resume.'],
  ]),
];
