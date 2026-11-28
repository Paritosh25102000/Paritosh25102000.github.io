/**
 * All content lives here. Anything in [square brackets] is a placeholder.
 * Search this file for "TODO:" to find every item still to be filled in.
 */

export const isPlaceholder = (v: string) => v.trim().startsWith('[');

export const site = {
  name: 'Paritosh Raikar',
  location: 'Boston, MA',
  title: 'Paritosh Raikar — AI solutions analyst',
  description:
    'Paritosh Raikar is a graduate student in Business Analytics at Babson College, based in Boston, looking for AI solutions analyst roles at early-stage teams. Available February/March 2027.',
  // TODO: add a 1200x630 image at public/og.png and set this to '/og.png' (leave '' to omit)
  ogImage: '',
};

export const hero = {
  headline: 'Analytics and applied AI, from Boston.',
  intro: [
    'I’m a graduate student in Business Analytics at Babson College and an AI Innovation Fellow at the C. Dean Metropoulos Institute. I work in Python, R and BI tools, and I build with agent tooling such as n8n, Clay and MCP.',
    'I’m looking for AI solutions analyst roles, and also data analyst, business analyst and founder’s office roles, ideally on early-stage teams. I’m available from February/March 2027.',
  ],
  availability: 'Available Feb/Mar 2027',
};

export type Project = {
  title: string;
  year: string;
  role: string;
  summary: string;
  stack: string[];
  link: string;
};

export const projects: Project[] = [
  {
    title: '[Project title one]',
    year: '[Year]',
    role: '[Role]',
    summary: '[One-line summary of the project and the outcome.]',
    stack: ['[Stack]', '[Stack]'],
    link: '[Project link]', // TODO: project 1 URL
  },
  {
    title: '[Project title two]',
    year: '[Year]',
    role: '[Role]',
    summary: '[One-line summary of the project and the outcome.]',
    stack: ['[Stack]', '[Stack]'],
    link: '[Project link]', // TODO: project 2 URL
  },
  {
    title: '[Project title three]',
    year: '[Year]',
    role: '[Role]',
    summary: '[One-line summary of the project and the outcome.]',
    stack: ['[Stack]', '[Stack]'],
    link: '[Project link]', // TODO: project 3 URL
  },
];

export const experience = [
  {
    role: 'AI Innovation Fellow',
    org: 'C. Dean Metropoulos Institute, Babson College',
    when: 'Feb 2026 – present',
    note: '[placeholder: one-line description]', // TODO
  },
  {
    role: '[Role]', // TODO: role at Technology Innovation Studio
    org: 'Technology Innovation Studio, Babson College',
    when: '2026',
    note: '[placeholder: one-line description]', // TODO
  },
  {
    role: 'AI Marketing Intern',
    org: 'Resurety',
    when: '2026',
    note: '[placeholder: one-line description]', // TODO
  },
  {
    role: 'Consultant',
    org: 'SpicyRocket',
    when: '2024–25',
    note: '[placeholder: one-line description]', // TODO
  },
  {
    role: 'Founder’s Office',
    org: 'Maker’s Nest',
    when: '2023–24',
    note: '[placeholder: one-line description]', // TODO
  },
];

export const tools = [
  { group: 'Languages', items: ['Python', 'R'] },
  { group: 'Business intelligence', items: ['Power BI', 'Tableau'] },
  { group: 'Agents & automation', items: ['n8n agents', 'Clay'] },
  { group: 'Platforms', items: ['MCP on Microsoft Copilot / Azure'] },
];

export const education = [
  { degree: 'MS, Business Analytics', school: 'Babson College', when: 'Aug 2025 – Dec 2026' },
  { degree: 'MS, Data Science', school: 'Christ University', when: '[Years]' }, // TODO: dates
  { degree: 'BS, Statistics', school: 'Fergusson College, India', when: '[Years]' }, // TODO: dates
];

export const newsletter = {
  name: 'Unsupervised',
  platform: 'LinkedIn newsletter',
  tagline: 'decoding tomorrow’s AI — an aluminati initiative',
  description:
    'Interviews with AI founders and leaders. Ten editions so far, read by about 2,600 subscribers.',
  subscribers: '~2,600',
  editionCount: 10,
  link: '[Newsletter link]', // TODO: LinkedIn newsletter URL
};

export type Edition = { n: number; title: string; guest: string; date: string; link: string };
export const editions: Edition[] = [
  { n: 10, title: '[Edition title]', guest: '[Guest]', date: '[Date]', link: '[Edition link]' }, // TODO: edition 10
  { n: 9, title: '[Edition title]', guest: '[Guest]', date: '[Date]', link: '[Edition link]' }, // TODO: edition 9
  { n: 8, title: '[Edition title]', guest: '[Guest]', date: '[Date]', link: '[Edition link]' }, // TODO: edition 8
  { n: 7, title: '[Edition title]', guest: '[Guest]', date: '[Date]', link: '[Edition link]' }, // TODO: edition 7
  { n: 6, title: '[Edition title]', guest: '[Guest]', date: '[Date]', link: '[Edition link]' }, // TODO: edition 6
  { n: 5, title: '[Edition title]', guest: '[Guest]', date: '[Date]', link: '[Edition link]' }, // TODO: edition 5
  { n: 4, title: '[Edition title]', guest: '[Guest]', date: '[Date]', link: '[Edition link]' }, // TODO: edition 4
  { n: 3, title: '[Edition title]', guest: '[Guest]', date: '[Date]', link: '[Edition link]' }, // TODO: edition 3
  { n: 2, title: '[Edition title]', guest: '[Guest]', date: '[Date]', link: '[Edition link]' }, // TODO: edition 2
  { n: 1, title: '[Edition title]', guest: '[Guest]', date: '[Date]', link: '[Edition link]' }, // TODO: edition 1
];

export const contact = {
  email: '[email]', // TODO: e.g. you@example.com
  linkedin: '[LinkedIn URL]', // TODO
  resume: '[Resume PDF]', // TODO: put the PDF in public/ and use '/resume.pdf'
};
