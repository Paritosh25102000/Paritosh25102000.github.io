/**
 * All content lives here. Anything in [square brackets] renders as a placeholder.
 * Optional project fields (year, role, link) are hidden when empty.
 */

export const isPlaceholder = (v: string) => v.trim().startsWith('[');

export const site = {
  name: 'Paritosh Raikar',
  location: 'Boston, MA',
  title: 'Paritosh Raikar · AI solutions analyst',
  description:
    'Paritosh Raikar works in applied AI and analytics. Based in Boston, finishing an MS in Business Analytics at Babson College, and writing Unsupervised, a bi-weekly newsletter on practical AI.',
  ogImage: '/og.png',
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
      lede: 'I build AI tools on real data, and the evals that show whether they work.',
      text: [
        'I’m an AI Marketing Intern at [Resurety](https://resurety.com), a climate tech company in Boston, and this summer I was an AI fellow at [Technology Innovation Studio](https://tins.world) (TINS), advising early-stage founders. Before that I consulted for European firms on India entry and held founder’s office roles at MedTech startups. I’ve also researched AI maturity models with [Professor Nada Hashmi](https://nadahashmi.com) and built agentic RAG through the AI innovation fellowship at the [C. Dean Metropoulos Institute](https://www.babson.edu/c-dean-metropoulos-institute-for-technology-and-entrepreneurship/).',
        'I write [Unsupervised](/writing), a bi-weekly newsletter on practical AI. [What I’ve built](#projects) is below, and here’s my [resume](' + contact.resume + ').',
      ],
    },
    {
      label: 'Recruiters',
      lede: 'Open to roles in applied AI and analytics.',
      text: [
        'I work in applied AI and analytics: AI solutions analyst first, and also data analyst, business analyst and founder’s office. I’m in Boston, finishing an MS in Business Analytics at [Babson College](https://www.babson.edu/). Here’s my [resume](' + contact.resume + '), or [email me](mailto:' + contact.email + ').',
      ],
    },
    {
      label: 'Founders',
      lede: 'I like working close to the problem, with early-stage teams.',
      text: [
        'I’ve worked in a founder’s office at [Maker’s Nest](https://www.makersnests.com/), built portfolio-monitoring and investor-memo agents at [Technology Innovation Studio](https://tins.world) (TINS), and automated content and outbound prospecting with n8n and Clay at [Resurety](https://resurety.com). Have a look at the [projects](#projects), or [email me](mailto:' + contact.email + ').',
      ],
    },
  ],
};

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
  {
    title: 'Admissions AI Agent',
    year: '',
    role: '',
    summary:
      'Built a GenAI agent for admissions questions (Microsoft Copilot + LangChain, RAG) with MCP on Azure. Built under contract for [Babson](https://www.babson.edu/); code confidential.',
    stack: ['Microsoft Copilot', 'LangChain', 'RAG', 'MCP', 'Azure'],
    link: '',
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
    role: 'Founder (proof of concept)',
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
