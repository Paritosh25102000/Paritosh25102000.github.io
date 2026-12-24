/**
 * All content lives here. Anything in [square brackets] renders as a placeholder.
 * Optional project fields (year, role, link) are hidden when empty.
 */

export const isPlaceholder = (v: string) => v.trim().startsWith('[');

export const site = {
  name: 'Paritosh Raikar',
  location: 'Boston, MA',
  title: 'Paritosh Raikar · making sure AI earns its keep',
  description:
    'Hey, I’m Tosh. I build AI tools on real data and the evals that show when they’re wrong. Try the grader that caught my own mistakes, then read the story.',
  ogImage: '/og.png',
};

export const contact = {
  email: 'raikarparitosh@gmail.com',
  linkedin: 'https://www.linkedin.com/in/paritoshraikar/',
  resume: '/Paritosh-Raikar-Resume.pdf',
};

// Inline links: [text](href). Root-relative hrefs get the site base prepended at render time.
export const hero = {
  lede: 'my passion is making sure AI earns its keep.',
  story: [
    'I started in statistics, and my first corporate rodeo was checking healthcare claims data before anyone used it. The tools have changed since, from spreadsheets to models to AI agents. The question hasn’t: is this worth acting on? I don’t have it figured out. Right now I’m learning it through evals, the tests that show when AI is wrong.',
    'I’m in Boston, finishing an MS in Business Analytics at [Babson College](https://www.babson.edu/). I’m looking for a forward-deployed role: sit with a team, learn how the work actually gets done, build the AI they need, and make sure it holds up.',
  ],
  newsletter: 'I also write [Unsupervised](/writing), a bi-weekly newsletter of interviews with people building AI. Twelve editions so far, read by about 2,600 subscribers.',
};

export type StoryItem = { kind: 'job' | 'study'; org: string; url?: string; role: string; when: string; place: string; note?: string };
export type Chapter = { n: string; years: string; title: string; story: string[]; items: StoryItem[] };

export const chapters: Chapter[] = [
  {
    n: '01',
    years: '2018 – 2023',
    title: 'Get the data right',
    story: [
      'I came to data through statistics: a bachelor’s at Fergusson College in Pune, then a master’s in data science at Christ University in Bengaluru. At IHX I rebuilt a healthcare claims pipeline. It ran 20% faster afterwards, and the checks I added caught 40+ defects before anyone used the data.',
      'It taught me something I still lean on: a number is only as good as the last time someone checked it.',
    ],
    items: [
      { kind: 'job', org: 'IHX', url: 'https://www.ihx.in/', role: 'Intern Data Scientist', when: 'Jan 2023 - May 2023', place: 'Bengaluru, India', note: 'Rebuilt a healthcare claims pipeline: 20% faster, 40+ data defects caught.' },
      { kind: 'study', org: 'Christ University', url: 'https://www.christuniversity.in/', role: 'MS, Data Science', when: '2021 - 2023', place: 'Bengaluru, India' },
      { kind: 'study', org: 'Fergusson College', url: 'https://www.fergusson.edu/', role: 'BS, Statistics', when: '2018 - 2021', place: 'Pune, India' },
    ],
  },
  {
    n: '02',
    years: '2023 – 2025',
    title: 'Make it change a decision',
    story: [
      'Next lesson: being right isn’t enough. The work has to change what someone does. In the founder’s office at Maker’s Nest, a voice prosthesis startup, I wrote the research behind product decisions and the funnel analysis behind a 34% lift in customer engagement. At SpicyRocket I built market sizing and self-service tools for European companies entering India, and learned to build for people who would use them without me in the room.',
      'In 2025 I started Aluminati to test an idea before building it: do students want honest advice from alumni? We published 16 alumni stories first. The project later grew into Unsupervised, my newsletter on AI.',
    ],
    items: [
      { kind: 'job', org: 'Aluminati', url: 'https://paritosh25102000.github.io/aluminati-site/', role: 'Founder', when: 'Apr 2025 - Present', place: 'Mumbai, India', note: 'Published 16 alumni college stories, then launched [Unsupervised](https://www.linkedin.com/newsletters/unsupervised-7388584880336560129/) in October 2025: 12 editions, 2,600 subscribers.' },
      { kind: 'job', org: 'SpicyRocket', url: 'https://www.linkedin.com/company/spicyrocketventure/home/', role: 'Consultant', when: 'Jun 2024 - Aug 2025', place: 'Pune, India', note: 'India-entry market sizing for European clients, contributing to one client’s 18% share of its target market; 8+ models and self-service tools.' },
      { kind: 'job', org: 'Maker’s Nest', url: 'https://www.makersnests.com/', role: 'Founder’s Office Associate', when: 'Jun 2023 - May 2024', place: 'Bengaluru, India', note: '12+ research reports that shaped 7+ product decisions; customer engagement up 34% in 8 months.' },
    ],
  },
  {
    n: '03',
    years: '2025 – now',
    title: 'Make the AI earn its keep',
    story: [
      'In 2025 I moved to Boston for a master’s in business analytics at Babson, just as AI was arriving in the kind of work I’d done. The question came with me and got harder. If people are going to act on what AI says, someone has to check it.',
      'At Babson’s Metropoulos Institute I benchmarked 15+ agents and put MCP on Microsoft Copilot, lifting retrieval accuracy on policy questions by 34%. At Technology Innovation Studio I reviewed the data and architecture behind 8+ AI products for 6 investment decisions. At Resurety I run a three-agent content workflow whose compliance agent saves 22 hours a week. In my own projects I’m working on the testing side: each tool comes with an eval, and the evals keep showing me where I was wrong.',
    ],
    items: [
      { kind: 'job', org: 'Resurety', url: 'https://resurety.com/', role: 'AI Marketing Intern', when: 'Sep 2026 - Present', place: 'Boston, MA', note: 'Three-agent n8n workflow: 15 posts published, 22 hours a week saved by its compliance agent; 2,000 prospects enriched in Clay.' },
      { kind: 'job', org: 'Technology Innovation Studio', url: 'https://tins.world/', role: 'AI Fellow', when: 'May 2026 - Aug 2026', place: 'Cambridge, MA', note: 'Reviewed data quality and architecture of 8+ early-stage AI products, informing 6 investment decisions.' },
      { kind: 'job', org: 'C. Dean Metropoulos Institute, Babson', url: 'https://www.babson.edu/c-dean-metropoulos-institute-for-technology-and-entrepreneurship/', role: 'AI Innovation Fellow', when: 'Feb 2026 - Sep 2026', place: 'Boston, MA', note: 'Benchmarked 15+ agents; MCP on Microsoft Copilot and Azure lifted policy-query retrieval accuracy 34% and cut resolution time 22%.' },
      { kind: 'job', org: 'Babson College', url: 'https://www.babson.edu/', role: 'Research Assistant', when: 'Jan 2026 - May 2026', place: 'Boston, MA', note: 'Researched GenAI, collective intelligence, and workforce readiness with [Prof. Nada Hashmi](https://nadahashmi.com).' },
      { kind: 'study', org: 'Babson College', url: 'https://www.babson.edu/', role: 'MS, Business Analytics', when: '2025 - 2026', place: 'Boston, MA' },
    ],
  },
];

export type Project = {
  title: string;
  year: string;
  role: string;
  summary: string;
  stack: string[];
  link: string;
  repo?: string;
  /** One line of headline results, shown in the accent colour on the card. */
  highlight?: string;
};

export const projects: Project[] = [
  {
    title: 'Climate-Tech RAG Evaluation',
    year: '2026',
    role: '',
    summary:
      'Built an evaluation harness for a fully local RAG pipeline over power-market documentation, with a 50-question gold set scoring retrieval, correctness, abstention and faithfulness across chunk sizes, embedders and LLMs. The best setup retrieved 98% of evidence, a 2B model answered 89% correctly in under a second, and no model invented answers. Auditing the grader first showed 9 of 24 initial errors were scoring mistakes.',
    stack: ['Python', 'Ollama', 'RAG', 'LLM evaluation'],
    link: '/rag-eval',
    highlight: '98% evidence retrieved · 89% correct · 0 invented answers',
    repo: 'https://github.com/Paritosh25102000/climate-rag-eval',
  },
  {
    title: 'Hospital Readmission Context Board',
    year: '2026',
    role: '',
    summary:
      'Built a hospital operations board on CMS Hospital Readmissions Reduction Program (HRRP) and CDC Social Vulnerability Index (SVI) data. It flags sites with 30-day readmission performance worse than expected and shows the county community context they sit in. Ask the data uses a guarded NL-to-SQL layer, tested by an [eval suite](https://github.com/Paritosh25102000/readmission-board/tree/main/evals) of 43 questions (including 12 it must refuse) that grades the rows each query returns and reports pass^k across repeated runs.',
    stack: ['DuckDB', 'Streamlit', 'Python', 'LLM evaluation'],
    link: 'https://readmission-board.streamlit.app/',
    highlight: '43 eval tasks · 12 must-refuse cases · graded on result rows',
    repo: 'https://github.com/Paritosh25102000/readmission-board',
  },
  {
    title: 'County Climate-Health Explorer',
    year: '2026',
    role: '',
    summary:
      'Built a county-level explorer of EPA AQI, NOAA heat, and CDC PLACES asthma and COPD prevalence for Massachusetts, 2018-2024. Ask the data uses a guarded NL-to-SQL layer with an [eval suite](https://github.com/Paritosh25102000/climate-health-explorer/tree/main/evals) of 40 questions built around the data’s traps (age-adjusted rates, missing monitors, daily vs yearly grain), which also measures how often the retry rescues a failed first query.',
    stack: ['DuckDB', 'Streamlit', 'Python', 'LLM evaluation'],
    link: 'https://climate-health-explorer.streamlit.app/',
    highlight: '40 eval tasks · data traps tested · retry rescues measured',
    repo: 'https://github.com/Paritosh25102000/climate-health-explorer',
  },
  {
    title: 'Smart SAR',
    year: '2026',
    role: '',
    summary:
      'Built an explainable fraud pipeline: XGBoost scores transactions, SHAP explains each score, and an LLM drafts the Suspicious Activity Report. Its [evals](https://github.com/Paritosh25102000/Smart-SAR/tree/main/evals) check every narrative against the transaction facts with 11 code checks and an LLM judge measured on 60 labelled reports, and found the template fallback passed only 30% of cases and none below Critical risk.',
    stack: ['Python', 'XGBoost', 'SHAP', 'Streamlit', 'LLMs', 'LLM evaluation'],
    link: 'https://github.com/Paritosh25102000/Smart-SAR',
    highlight: '11 code checks · LLM judge on 60 labelled reports',
  },
];

export const experience = [
  {
    role: 'AI Marketing Intern',
    org: 'Resurety',
    url: 'https://resurety.com',
    when: 'Sep 2026 - present',
    place: 'Boston, MA',
    note: 'Built a 3-agent n8n content workflow that has published 15 posts across three clean energy verticals, with a compliance agent that saves 22 hours a week, and enriched 2,000 prospects through automated prospecting in Clay.',
  },
  {
    role: 'AI Fellow',
    org: 'Technology Innovation Studio (TINS)',
    url: 'https://tins.world',
    when: 'May 2026 - Aug 2026',
    place: 'Cambridge, MA',
    note: 'Assessed data quality, lineage, and architectural readiness across 8+ early-stage AI products, informing 6 investment decisions.',
  },
  {
    role: 'AI Innovation Fellow',
    org: 'C. Dean Metropoulos Institute, Babson College',
    url: 'https://www.babson.edu/c-dean-metropoulos-institute-for-technology-and-entrepreneurship/',
    when: 'Feb 2026 - Sep 2026',
    place: 'Boston, MA',
    note: 'Benchmarked 15+ agents and implemented MCP on Microsoft Copilot and Azure, lifting policy-query retrieval accuracy by 34% and cutting policy-resolution time by 22%.',
  },
  {
    role: 'Research Assistant (On-Campus)',
    org: 'Babson College',
    url: 'https://www.babson.edu/',
    when: 'Jan 2026 - May 2026',
    place: 'Boston, MA',
    note: 'Researched GenAI, collective intelligence, and workforce readiness under [Prof. Nada Hashmi](https://nadahashmi.com).',
  },
  {
    role: 'Founder',
    org: 'Aluminati',
    url: 'https://paritosh25102000.github.io/aluminati-site/',
    when: 'Apr 2025 - Present',
    place: 'Mumbai, India',
    note: 'Tested whether students want candid, no-fluff advice from alumni before choosing a college: collected 30+ alumni stories from IIMs, IITs and other institutions, published 16 on a [prototype site](https://paritosh25102000.github.io/aluminati-site/), and scoped a “Career Compass” MVP for early-career guidance. Since October 2025 it also publishes [Unsupervised](https://www.linkedin.com/newsletters/unsupervised-7388584880336560129/), a bi-weekly AI newsletter built on founder interviews.',
  },
  {
    role: 'Consultant',
    org: 'SpicyRocket',
    url: 'https://www.linkedin.com/company/spicyrocketventure/home/',
    when: 'Jun 2024 - Aug 2025',
    place: 'Pune, India',
    note: 'Built data models, market-sizing, and self-service analytics for European clients entering India, work that contributed to 18% market share capture in a target market.',
  },
  {
    role: 'Founder’s Office Associate',
    org: 'Maker’s Nest',
    url: 'https://www.makersnests.com/',
    when: 'Jun 2023 - May 2024',
    place: 'Bengaluru, India',
    note: 'Optimized product roadmaps for four medical devices and improved customer engagement by 34% through funnel analysis and AI-driven GTM work.',
  },
  {
    role: 'Intern Data Scientist',
    org: 'IHX',
    url: 'https://www.ihx.in/',
    when: 'Jan 2023 - May 2023',
    place: 'Bengaluru, India',
    note: 'Re-engineered a healthcare claims data pipeline, cutting processing time by 20%, and built Power BI and Tableau dashboards on claims KPIs.',
  },
];

export const tools = [
  { group: 'Languages', items: ['Python', 'SQL', 'R'] },
  { group: 'AI & LLMs', items: ['RAG', 'LLM evaluation', 'LangChain', 'Ollama'] },
  { group: 'Data & apps', items: ['DuckDB', 'Streamlit'] },
  { group: 'Business intelligence', items: ['Power BI', 'Tableau'] },
  { group: 'Agents & automation', items: ['n8n agents', 'Clay'] },
  { group: 'Platforms', items: ['MCP on Microsoft Copilot / Azure'] },
];

export const education = [
  { degree: 'MS, Business Analytics', school: 'Babson College', url: 'https://www.babson.edu/', when: 'Aug 2025 - Dec 2026' },
  { degree: 'MS, Data Science', school: 'Christ University', url: 'https://www.christuniversity.in/', when: 'Aug 2021 - May 2023' },
  { degree: 'BS, Statistics', school: 'Fergusson College, India', url: 'https://www.fergusson.edu/', when: 'Jun 2018 - May 2021' },
];

export const newsletter = {
  name: 'Unsupervised',
  platform: 'LinkedIn newsletter',
  tagline: 'decoding tomorrow’s AI, an aluminati initiative',
  description:
    'A bi-weekly newsletter on practical AI, built on interviews with AI founders and leaders. Twelve editions so far, read by about 2,600 subscribers.',
  subscribers: '~2,600',
  editionCount: 10,
  link: 'https://www.linkedin.com/newsletters/unsupervised-7388584880336560129/',
};

export type Edition = { n: number; title: string; guest: string; date: string; link: string };
export const editions: Edition[] = [
  { n: 12, title: "Wilbert Kragten: One Brand for Humans and AI", guest: "Wilbert Kragten", date: "24 Dec 2026", link: "https://www.linkedin.com/pulse/wilbert-kragten-one-brand-humans-ai-paritosh-raikar-uzujc" },
  { n: 11, title: "Kamran Tavangar: AI is the new spreadsheet", guest: "Kamran Tavangar", date: "21 Dec 2026", link: "https://www.linkedin.com/pulse/kamran-tavangar-ai-new-spreadsheet-paritosh-raikar-newbc" },
  { n: 10, title: "Sophia Kambanis: manufacturing innovation, one startup at a time", guest: "Sophia Kambanis", date: "7 Dec 2026", link: "https://www.linkedin.com/pulse/sophia-kambanis-manufacturing-innovation-one-startup-time-raikar-7ddfc" },
  { n: 9, title: "Bryan Burrows: Clinical AI on a Short Leash", guest: "Bryan Burrows", date: "3 Dec 2026", link: "https://www.linkedin.com/pulse/bryan-burrows-clinical-ai-short-leash-paritosh-raikar-fy9he" },
  { n: 8, title: "Raza Shaikh: AI On Boards & Beyond Wrappers", guest: "Raza Shaikh", date: "11 Nov 2026", link: "https://www.linkedin.com/pulse/raza-shaikh-ai-boards-beyond-wrappers-paritosh-raikar-vgclc" },
  { n: 7, title: "Surgical Oncologist Dr. Vishal Rao: Empowering AI with a scalpel of Disruptive Innovation", guest: "Dr. Vishal Rao", date: "17 Sep 2026", link: "https://www.linkedin.com/pulse/surgical-oncologist-dr-vishal-rao-empowering-ai-scalpel-raikar-higgc" },
  { n: 6, title: "Nirmal Jingar: Building Trust Comes Before Building AI", guest: "Nirmal Jingar", date: "28 Jul 2026", link: "https://www.linkedin.com/pulse/nirmal-jingar-building-trust-comes-before-ai-paritosh-raikar-y887c" },
  { n: 5, title: "Mireia Torello: 'Kreating' a future where students think with AI, not through it", guest: "Mireia Torello", date: "13 Jul 2026", link: "https://www.linkedin.com/pulse/mireia-torello-kreating-future-where-students-think-ai-raikar-tam9c" },
  { n: 4, title: "Mo Saeed: Hiring's Mo-ment of Truth", guest: "Mo Saeed", date: "22 Jun 2026", link: "https://www.linkedin.com/pulse/mo-saeed-hirings-mo-ment-truth-paritosh-raikar-ixiec" },
  { n: 3, title: "Mohd Qaiser Malik: the 'Answerr' Education has been long praying for", guest: "Mohd Qaiser Malik", date: "15 Jun 2026", link: "https://www.linkedin.com/pulse/mohd-qaiser-malik-answerr-education-has-been-long-praying-raikar-lvsqc" },
  { n: 2, title: "Dr. David Cardoso: from Down Under to Quantum Wonder", guest: "Dr. David Cardoso", date: "9 Jun 2026", link: "https://www.linkedin.com/pulse/from-down-under-quantum-wonder-dr-david-cardoso-paritosh-raikar-sumhe" },
  { n: 1, title: "Tête-à-tête with Babson's very own Dr. Phil", guest: "Phil Ahn", date: "26 Mar 2026", link: "https://www.linkedin.com/pulse/t%C3%AAte-%C3%A0-t%C3%AAte-babsons-very-own-dr-phil-paritosh-raikar-dbsxe" },
];
