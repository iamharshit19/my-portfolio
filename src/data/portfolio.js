export const profile = {
  initials: 'HG',
  name: 'Harshit Gupta',
  role: 'AI/ML & Full-Stack Engineer',
  bio: "I build practical AI pipelines and fast, dependable web applications — from RAG assistants and computer vision classifiers to full-stack analytics dashboards. Based in India and comfortable owning a feature from data ingestion to UI.",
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
    id: 'marketing-audit',
    title: 'Marketing Audit & Analytics Platform',
    type: 'Full Stack AI App',
    outcome: 'Live Meta & Google Ads ingestion with automated CTR, CPC, and conversion reporting.',
    techStack: ['React', 'FastAPI', 'Python'],
    githubLink: 'https://github.com/iamharshit19',
    liveLinks: [],
  },
  {
    id: 'grievance-redressal',
    title: 'AI Grievance Redressal System',
    type: 'Full Stack AI App',
    outcome: 'Led a 5-person team building ML-routed citizen grievance portals — 100% project grade.',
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
    type: 'AI/ML',
    outcome: 'LLM + RAG pipeline that automates literature review, extraction, and document Q&A.',
    techStack: ['React', 'FastAPI', 'TensorFlow'],
    githubLink: 'https://github.com/iamharshit19/AI-Research-Assistant',
    liveLinks: [],
  },
  {
    id: 'image-scraper-classifier',
    title: 'Image Web Scraper & AI Classifier',
    type: 'AI/ML',
    outcome: 'Automated scraping pipeline using BLIP and CLIP models to caption and sort image datasets.',
    techStack: ['Python', 'TensorFlow'],
    githubLink: 'https://github.com/iamharshit19/Web-Scrapper-Classifier',
    liveLinks: [],
  },
  {
    id: 'neural-net-chatbot',
    title: 'Neural Network Chatbot',
    type: 'AI/ML',
    outcome: 'Context-aware conversational bot trained from scratch with a neural network.',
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
    id: 'success-ladder',
    role: 'Software Engineer Intern',
    company: 'Success Ladder Technologies',
    duration: 'Sept 2024 – Present',
    location: 'Alwar, RJ',
    highlights: [
      'Built a marketing audit platform integrating Meta Ads and Google Ads APIs to fetch live campaign metrics and automate performance reporting.',
      'Engineered an automated image scraping and Computer Vision classification pipeline to streamline dataset processing.',
      'Authored a comprehensive Software Requirements Specification (SRS) to align engineering and support enterprise-level scaling.',
    ],
  },
];

export const skillCategories = [
  {
    category: 'Languages & Databases',
    items: ['Python', 'JavaScript', 'MongoDB', 'PostgreSQL', 'MySQL'],
  },
  {
    category: 'AI / ML',
    items: ['TensorFlow', 'PyTorch', 'Machine Learning'],
  },
  {
    category: 'Frameworks & Libraries',
    items: ['React', 'VueJS', 'FastAPI', 'Express.js', 'Node.js'],
  },
  {
    category: 'Tools & Platforms',
    items: ['Arch Linux', 'Git'],
  },
];

export const education = {
  institution: 'Modern Institute of Technology',
  degree: 'B.Tech AI & Data Science',
  gradYear: 2025,
  focus: 'Modern ML & Full-Stack',
};
