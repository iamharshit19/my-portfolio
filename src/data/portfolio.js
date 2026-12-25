export const profile = {
  initials: 'HG',
  name: 'Harshit Gupta',
  role: 'AI Engineer & Full-Stack Developer',
  bio: "B.Tech (AI & Data Science) engineer building LLM and agent-based systems with Python and Node.js backends. Currently shipping full-stack web apps, centralised and decentralised (CEX/DEX) crypto platforms, and Play Store-deployed React Native apps at Appinop Technologies.",
  email: 'harshitgupta0901@gmail.com',
  github: 'https://github.com/iamharshit19',
  linkedin: 'https://linkedin.com/in/iamharshit19',
  resume: 'https://drive.google.com/file/d/1HRJpD1RcUyypScRJPcmoJy76CoqA46Id/view?usp=drive_link',
};

export const navLinks = [
  { id: 'projects', label: 'Projects', shortLabel: 'Work' },
  { id: 'experience', label: 'Experience', shortLabel: 'Exp' },
  { id: 'about', label: 'About', shortLabel: 'About' },
];

export const projects = [
  {
    id: 'ai-code-builder',
    title: 'AI Code Builder (SaaS)',
    type: 'AI Agents · LLMs',
    featured: true,
    outcome: 'Building a SaaS platform where an AI agent turns product requirements into distinct, category-tailored UIs instead of repeating a single template.',
    techStack: ['AI Agents', 'LLMs', 'React', 'Node.js', 'FastAPI'],
    githubLink: 'https://github.com/iamharshit19',
    liveLinks: [],
  },
  {
    id: 'image-scraper-classifier',
    title: 'Image Web Scraper & AI Classifier',
    type: 'AI / Vision',
    outcome: 'Automated Python pipeline collecting and organizing 200,000+ automobile images with BLIP/CLIP captioning, naming, and classification.',
    techStack: ['Python', 'BLIP', 'CLIP', 'TensorFlow'],
    githubLink: 'https://github.com/iamharshit19/Web-Scrapper-Classifier',
    liveLinks: [],
  },
  {
    id: 'grievance-redressal',
    title: 'AI Grievance Redressal System',
    type: 'Full Stack AI App',
    outcome: 'Led a 5-person team building a chatbot-assisted grievance portal with ML priority routing — 100% project grade.',
    techStack: ['Python', 'FastAPI', 'React', 'MongoDB'],
    githubLink: 'https://github.com/iamharshit19/AI-Grievance-Redressal-System',
    liveLinks: [
      { name: 'Citizen', url: 'https://grievance-citizen-portal.vercel.app' },
      { name: 'Admin', url: 'https://admin-grievance-redressal-system.vercel.app' },
    ],
  },
  {
    id: 'ai-research-assistant',
    title: 'AI Research Assistant',
    type: 'RAG · LLMs',
    outcome: 'Retrieval-augmented generation assistant grounding answers in relevant retrieved source content rather than model memory alone.',
    techStack: ['RAG', 'LLMs', 'React', 'FastAPI'],
    githubLink: 'https://github.com/iamharshit19/AI-Research-Assistant',
    liveLinks: [],
  },
  {
    id: 'marketing-audit',
    title: 'Marketing Audit & Analytics Platform',
    type: 'Full Stack Web App',
    outcome: 'Live Meta & Google Ads API ingestion with automated CTR, CPC, and conversion performance dashboards.',
    techStack: ['React', 'FastAPI', 'Python'],
    githubLink: 'https://github.com/iamharshit19',
    liveLinks: [],
  },
  {
    id: 'neural-net-chatbot',
    title: 'Neural Network Chatbot',
    type: 'AI/ML',
    outcome: 'Context-aware conversational bot trained with a neural network to handle user queries.',
    techStack: ['Python', 'TensorFlow'],
    githubLink: 'https://github.com/iamharshit19/neural-net-based-chatbot',
    liveLinks: [],
  },
  {
    id: 'lead-management-system',
    title: 'Lead Management System',
    type: 'Full Stack Web App',
    outcome: 'Full-stack CRM for automated lead capture, interaction tracking, and pipeline prioritization.',
    techStack: ['React', 'Express.js', 'Node.js', 'MongoDB'],
    githubLink: 'https://github.com/iamharshit19/Lead-management-system',
    liveLinks: [],
  },
];

export const experience = [
  {
    id: 'appinop',
    role: 'Full Stack Developer',
    company: 'Appinop Technologies',
    duration: 'May 2026 – Present',
    location: 'Jaipur, RJ',
    highlights: [
      'Built and shipped React web apps and fully functional Play Store-deployed React Native mobile applications backed by Node.js/Express and FastAPI services on MongoDB and PostgreSQL.',
      'Developed end-to-end centralised (CEX) and decentralised (DEX) crypto exchange platforms and multiple crypto products tailored to client specifications.',
      'Gathered requirements directly from clients, adapted the tech stack to each project, and operated as a core contributor across multiple production deliveries.',
      'Deployed, monitored, debugged, and resolved live production issues on Linux servers.',
    ],
  },
  {
    id: 'success-ladder',
    role: 'Software Engineer Intern',
    company: 'Success Ladder Technologies',
    duration: 'Sept 2025 – March 2026',
    location: 'Alwar, RJ',
    highlights: [
      'Built a marketing audit platform integrating Meta Ads and Google Ads APIs to fetch live campaign metrics and automate performance reporting.',
      'Engineered an automated image scraping and Computer Vision classification pipeline to streamline dataset processing.',
      'Authored Software Requirements Specification (SRS) documents to support scalability and cross-team collaboration.',
    ],
  },
];

export const skillCategories = [
  {
    category: 'AI & Agents',
    items: ['LLM Applications', 'AI Agents', 'RAG Pipelines', 'Gemini API', 'BLIP / CLIP', 'TensorFlow', 'Keras'],
  },
  {
    category: 'Backend & Crypto',
    items: ['Python', 'FastAPI', 'Flask', 'Node.js', 'Express.js', 'REST APIs', 'WebSockets', 'CEX / DEX'],
  },
  {
    category: 'Frontend & Mobile',
    items: ['JavaScript', 'TypeScript', 'React.js', 'Next.js', 'React Native'],
  },
  {
    category: 'Data & Tools',
    items: ['MongoDB', 'PostgreSQL', 'SQL', 'Docker', 'Linux', 'Git'],
  },
];

export const education = {
  institution: 'MITRC, Alwar',
  degree: 'B.Tech AI & Data Science',
  years: '2022 – 2026',
  cgpa: '9.22 / 10',
  focus: 'LLM Systems & Full-Stack',
};
