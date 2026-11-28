/**
 * All content lives here. Anything in [square brackets] renders as a placeholder.
 * Optional project fields (year, role, link) are hidden when empty.
 */

export const isPlaceholder = (v: string) => v.trim().startsWith('[');

export const site = {
  name: 'Paritosh Raikar',
  location: 'Boston, MA',
  title: 'Paritosh Raikar — AI solutions analyst',
  description:
    'Paritosh Raikar is a graduate student in Business Analytics at Babson College, based in Boston, exploring full-time roles in applied AI and analytics (AI solutions analyst, data analyst, business analyst, founder’s office) at early-stage teams. Available January 2027.',
  // Optional: add a 1200x630 image at public/og.png and set this to '/og.png'
  ogImage: '',
};

export const contact = {
  email: 'raikarparitosh@gmail.com',
  linkedin: 'https://www.linkedin.com/in/paritoshraikar/',
  resume: '/Paritosh-Raikar-Resume.pdf',
};

// Inline links: [text](href). Root-relative hrefs get the site base prepended at render time.
export const hero = {
  variants: [
    {
      label: 'Anyone',
      lede: 'Finishing my master’s in business analytics, and looking for applied AI and analytics roles from January 2027.',
      text: [
        'I’m an AI Marketing Intern at Resurety, and this summer I worked with Suman Lal as an AI fellow, advising early-stage founders. Before that I consulted for European firms on India entry and held founder’s office roles at MedTech startups. I’ve also researched AI maturity models with Professor Nada Hashmi and built agentic RAG through the Babson fellowship.',
        'I write [Unsupervised](/writing), a bi-weekly newsletter on practical AI, and [what I’ve built](#work) is below. If your team is growing, or you know one that is, here’s my [resume](' + contact.resume + ') and I’d love to talk.',
      ],
    },
    {
      label: 'Recruiters',
      lede: 'Open to full-time AI and analytics roles from January 2027, no sponsorship needed.',
      text: [
        'I’m looking for full-time roles in applied AI and analytics: AI solutions analyst first, and also data analyst, business analyst and founder’s office. I’m in Boston, finishing my MS in Business Analytics at Babson College in December, and I can start in January 2027. I’m on STEM OPT (3 years), so no sponsorship is required currently. Here’s my [resume](' + contact.resume + '), or [email me](mailto:' + contact.email + ').',
      ],
    },
    {
      label: 'Founders',
      lede: 'Early-stage teams are where I want to be.',
      text: [
        'Early-stage teams are where I want to be. I’ve worked in a founder’s office (Maker’s Nest), built portfolio-monitoring and investor-memo agents at an AI venture studio (Technology Innovation Studio), and automated content and outbound prospecting with n8n and Clay at Resurety. Have a look at the [work](#work), or [email me](mailto:' + contact.email + ').',
      ],
    },
  ],
  availability: 'Available Jan 2027',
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
    title: 'Smart SAR',
    year: '2026',
    role: '',
    summary:
      'Built an explainable ML and LLM pipeline for financial fraud detection on complex transactional datasets, enforcing data quality standards for compliance stakeholders and cutting investigative time by 60%.',
    stack: ['Python', 'XGBoost', 'SHAP', 'Streamlit', 'LLMs'],
    link: 'https://github.com/Paritosh25102000/Smart-SAR',
  },
  {
    title: 'Scout Agent',
    year: '',
    role: '',
    summary:
      'Designed an LLM agent automating research synthesis, monitoring, and insight extraction from unstructured sources.',
    stack: ['LLM'],
    link: '',
  },
  {
    title: 'Admissions AI Agent',
    year: '',
    role: '',
    summary:
      'Architected a GenAI agent (Microsoft Copilot + LangChain, RAG, 90% accuracy) with MCP on Azure. Built under contract for Babson; code confidential.',
    stack: ['Microsoft Copilot', 'LangChain', 'RAG', 'MCP', 'Azure'],
    link: '',
  },
];

export const experience = [
  {
    role: 'AI Marketing Intern',
    org: 'Resurety',
    when: 'Sep 2026 – present',
    place: 'Boston, MA',
    note: 'Built a 3-agent n8n workflow automating weekly content for three clean energy verticals, and automated outbound prospecting in Clay.',
  },
  {
    role: 'AI Fellow',
    org: 'Technology Innovation Studio (TINS)',
    when: 'May 2026 – Aug 2026',
    place: 'Cambridge, MA',
    note: 'Assessed data quality, lineage, and architectural readiness across 8+ early-stage AI products, informing 6 investment decisions.',
  },
  {
    role: 'AI Innovation Fellow',
    org: 'C. Dean Metropoulos Institute, Babson College',
    when: 'Feb 2026 – present',
    place: 'Boston, MA',
    note: 'Benchmarked 15+ agents and implemented MCP on Microsoft Copilot and Azure, lifting policy-query retrieval accuracy by 34% and cutting policy-resolution time by 22%.',
  },
  {
    role: 'Research Assistant (On-Campus)',
    org: 'Babson College',
    when: 'Jan 2026 – May 2026',
    place: 'Boston, MA',
    note: 'Researched GenAI, collective intelligence, and workforce readiness under Prof. Nada Hashmi.',
  },
  {
    role: 'Consultant',
    org: 'SpicyRocket',
    when: 'Jun 2024 – Aug 2025',
    place: 'Remote',
    note: 'Built data models, market-sizing, and self-service analytics for European clients entering India, work that contributed to 18% market share capture in a target market.',
  },
  {
    role: 'Founder’s Office Associate',
    org: 'Maker’s Nest',
    when: 'Jun 2023 – May 2024',
    place: 'Remote',
    note: 'Optimized product roadmaps for four medical devices and improved customer engagement by 34% through funnel analysis and AI-driven GTM work.',
  },
  {
    role: 'Intern Data Scientist',
    org: 'IHX',
    when: 'Jan 2023 – May 2023',
    place: 'Remote',
    note: 'Re-engineered a healthcare claims data pipeline, cutting processing time by 20%, and built Power BI and Tableau dashboards on claims KPIs.',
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
  { degree: 'MS, Data Science', school: 'Christ University', when: 'Aug 2021 – May 2023' },
  { degree: 'BS, Statistics', school: 'Fergusson College, India', when: 'Jun 2018 – May 2021' },
];

export const newsletter = {
  name: 'Unsupervised',
  platform: 'LinkedIn newsletter',
  tagline: 'decoding tomorrow’s AI — an aluminati initiative',
  description:
    'A bi-weekly newsletter on practical AI, built on interviews with AI founders and leaders. Ten editions so far, read by about 2,600 subscribers.',
  subscribers: '~2,600',
  editionCount: 10,
  link: 'https://www.linkedin.com/newsletters/unsupervised-7388584880336560129/',
};

export type Edition = { n: number; title: string; guest: string; date: string; link: string };
export const editions: Edition[] = [
  { n: 8, title: "Raza Shaikh: AI On Boards & Beyond Wrappers", guest: "Raza Shaikh", date: "11 Nov 2026", link: "https://www.linkedin.com/pulse/raza-shaikh-ai-boards-beyond-wrappers-paritosh-raikar-vgclc" },
  { n: 7, title: "Surgical Oncologist Dr. Vishal Rao: Empowering AI with a scalpel of Disruptive Innovation", guest: "Dr. Vishal Rao", date: "17 Sep 2026", link: "https://www.linkedin.com/pulse/surgical-oncologist-dr-vishal-rao-empowering-ai-scalpel-raikar-higgc" },
  { n: 6, title: "Nirmal Jingar: Building Trust Comes Before Building AI", guest: "Nirmal Jingar", date: "28 Jul 2026", link: "https://www.linkedin.com/pulse/nirmal-jingar-building-trust-comes-before-ai-paritosh-raikar-y887c" },
  { n: 5, title: "Mireia Torello: 'Kreating' a future where students think with AI, not through it", guest: "Mireia Torello", date: "13 Jul 2026", link: "https://www.linkedin.com/pulse/mireia-torello-kreating-future-where-students-think-ai-raikar-tam9c" },
  { n: 4, title: "Mo Saeed: Hiring's Mo-ment of Truth", guest: "Mo Saeed", date: "22 Jun 2026", link: "https://www.linkedin.com/pulse/mo-saeed-hirings-mo-ment-truth-paritosh-raikar-ixiec" },
  { n: 3, title: "Mohd Qaiser Malik: the 'Answerr' Education has been long praying for", guest: "Mohd Qaiser Malik", date: "15 Jun 2026", link: "https://www.linkedin.com/pulse/mohd-qaiser-malik-answerr-education-has-been-long-praying-raikar-lvsqc" },
  { n: 2, title: "Dr. David Cardoso: from Down Under to Quantum Wonder", guest: "Dr. David Cardoso", date: "9 Jun 2026", link: "https://www.linkedin.com/pulse/from-down-under-quantum-wonder-dr-david-cardoso-paritosh-raikar-sumhe" },
  { n: 1, title: "Tête-à-tête with Babson's very own Dr. Phil", guest: "Phil Ahn", date: "26 Mar 2026", link: "https://www.linkedin.com/pulse/t%C3%AAte-%C3%A0-t%C3%AAte-babsons-very-own-dr-phil-paritosh-raikar-dbsxe" },
];
