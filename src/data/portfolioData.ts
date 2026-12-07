export type ProjectKey = 'campus' | 'watchlist' | 'flaskmarket' | 'aidata';

export interface ProjectItem {
  key: ProjectKey;
  title: string;
  shortDesc: string;
  year: string;
  tags: string[];
  accentTag?: string;
  sheetBackVariant: 'soft' | 'accent';
  image: string;
  imageAlt: string;
  modalStack: string;
  modalDesc: string;
  bullets: string[];
  url: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  aspectClass: string;
  widthClass: string;
  tiltClass: string;
  projectKey: ProjectKey;
}

export interface StackRow {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
  accentSkill?: string;
  projectKey: ProjectKey;
  ariaLabel: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
  icon: 'lightbulb' | 'database' | 'terminal' | 'code' | 'verified' | 'rocket';
}

export interface FaqItem {
  index: string;
  question: string;
  answer: string;
}

export const LINKS = {
  email: 'mailto:steameraccount2222@gmail.com',
  emailRaw: 'steameraccount2222@gmail.com',
  github: 'https://github.com/Muhammadsharif-21',
  linkedin: 'https://www.linkedin.com/in/muahammad-sharif-9b0412240',
  cv: 'https://muhammadsharif-21.github.io/portfolio/assets/Muhammad_Sharif_CV.pdf',
};

export const PORTRAIT_IMAGE = '/src/assets/images/founder_portrait_1796639131488.jpg';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-campus',
    image: '/src/assets/images/hero_campus_marketplace_1796639129007.jpg',
    alt: 'Campus Marketplace web interface on laptop',
    aspectClass: 'aspect-[4/3]',
    widthClass: 'w-64',
    tiltClass: '-rotate-2',
    projectKey: 'campus',
  },
  {
    id: 'slide-watchlist',
    image: '/src/assets/images/hero_watchlist_app_1796639130098.jpg',
    alt: 'Movie and Anime Watchlist mobile tracker UI',
    aspectClass: 'aspect-[3/4]',
    widthClass: 'w-48',
    tiltClass: 'rotate-2',
    projectKey: 'watchlist',
  },
  {
    id: 'slide-flask',
    image: '/src/assets/images/hero_flask_api_1796639130908.jpg',
    alt: 'Python Flask REST API and Docker setup',
    aspectClass: 'aspect-[4/3]',
    widthClass: 'w-64',
    tiltClass: '-rotate-1',
    projectKey: 'flaskmarket',
  },
  {
    id: 'slide-ai',
    image: '/src/assets/images/hero_ai_analytics_1796639132150.jpg',
    alt: 'Data science visualizations and AI analytics',
    aspectClass: 'aspect-[3/4]',
    widthClass: 'w-48',
    tiltClass: 'rotate-1',
    projectKey: 'aidata',
  },
  {
    id: 'slide-workspace',
    image: '/src/assets/images/hero_workspace_1796639130975.jpg',
    alt: 'Software engineering desk and notebook',
    aspectClass: 'aspect-[4/3]',
    widthClass: 'w-64',
    tiltClass: '-rotate-2',
    projectKey: 'campus',
  },
  {
    id: 'slide-marketplace-2',
    image: '/src/assets/images/hero_campus_marketplace_1796639129007.jpg',
    alt: 'Full-stack web application preview',
    aspectClass: 'aspect-[4/3]',
    widthClass: 'w-64',
    tiltClass: 'rotate-2',
    projectKey: 'campus',
  },
];

export const CORE_TECHNOLOGIES = [
  'Python',
  'Flask',
  'Node.js',
  'React',
  'MongoDB',
  'SQL',
  'Docker',
  'GitHub Actions',
  'Claude API',
];

export const PROJECTS: ProjectItem[] = [
  {
    key: 'campus',
    title: 'Campus Marketplace',
    shortDesc: 'Buy-and-sell & lost-and-found web app for Sindh University students.',
    year: '2025',
    tags: ['Node.js', 'MongoDB', 'React'],
    sheetBackVariant: 'soft',
    image: '/src/assets/images/hero_campus_marketplace_1796639129007.jpg',
    imageAlt: 'Campus Marketplace preview',
    modalStack: 'Node.js, Express, MongoDB, React, JWT',
    modalDesc: 'A buy-and-sell and lost-and-found web app for Sindh University students.',
    bullets: [
      'REST APIs with listing CRUD and ownership checks',
      'Passwords hashed with bcrypt, routes secured with JWT',
      'Data stored in MongoDB Atlas, images uploaded with Multer and Cloudinary',
      'React frontend with login, registration, search, category filters and protected routes',
      'GitHub Actions CI that checks backend and frontend on every push',
    ],
    url: 'https://github.com/Muhammadsharif-21/campus-marketplace',
  },
  {
    key: 'watchlist',
    title: 'Movie & Anime Tracker',
    shortDesc: 'Full-stack watchlist app with OMDb API, aggregated ratings & Docker.',
    year: '2025',
    tags: ['Flask', 'SQLAlchemy', 'Docker'],
    sheetBackVariant: 'accent',
    image: '/src/assets/images/hero_watchlist_app_1796639130098.jpg',
    imageAlt: 'Movie and Anime Watchlist Tracker preview',
    modalStack: 'Flask, Flask-RESTful, SQLAlchemy, Flask-Login, Docker',
    modalDesc: 'A full-stack app for tracking movies and anime you want to watch or have finished.',
    bullets: [
      'REST API with filtering, pagination and sorting by aggregated rating',
      'OMDb API integration for movie and show data',
      'User login with Flask-Login and per-user ownership enforcement',
      'Containerized with Docker and docker-compose, served with Gunicorn',
    ],
    url: 'https://github.com/Muhammadsharif-21/MOVIE-REC',
  },
  {
    key: 'flaskmarket',
    title: 'FlaskMarket',
    shortDesc: 'E-commerce platform with admin panel, modals & modular Flask package.',
    year: '2024',
    tags: ['Flask', 'Flask-WTF', 'Bootstrap 5'],
    sheetBackVariant: 'soft',
    image: '/src/assets/images/hero_flask_api_1796639130908.jpg',
    imageAlt: 'FlaskMarket backend and e-commerce preview',
    modalStack: 'Flask, SQLAlchemy, Flask-WTF, Flask-Login, Bootstrap 5',
    modalDesc: 'An e-commerce app for buying and selling items.',
    bullets: [
      'Buying and selling logic with an admin panel and per-item modals',
      'Restructured the codebase into a proper Flask package as it grew',
    ],
    url: 'https://github.com/Muhammadsharif-21/FLASKMARKET',
  },
  {
    key: 'aidata',
    title: 'AI & Data Pipelines',
    shortDesc: 'Applied ML coursework, Seaborn visualizations & Claude API workflows.',
    year: '2026',
    tags: ['NumPy', 'Pandas'],
    accentTag: 'Claude API',
    sheetBackVariant: 'accent',
    image: '/src/assets/images/hero_ai_analytics_1796639132150.jpg',
    imageAlt: 'AI and Data Science lab preview',
    modalStack: 'Python, NumPy, Pandas, Matplotlib, Seaborn, Claude API',
    modalDesc: 'Applied Artificial Intelligence coursework and LLM-integrated application prototypes.',
    bullets: [
      'Exploratory data analysis and statistical visualization with Pandas & Seaborn',
      'Machine Learning & Data Structures coursework at Sindh University',
      'Building practical AI workflows with the Claude API',
    ],
    url: 'https://github.com/Muhammadsharif-21',
  },
];

export const STACK_ROWS: StackRow[] = [
  {
    index: '01',
    title: 'Languages',
    subtitle: 'Systems, scripting & query foundations',
    description:
      'Writing clean, maintainable logic across high-level application languages and low-level architecture.',
    skills: ['Python', 'JavaScript', 'Java', 'C', 'SQL', '8086 Assembly'],
    projectKey: 'aidata',
    ariaLabel: 'View projects using these languages',
  },
  {
    index: '02',
    title: 'Backend & APIs',
    subtitle: 'REST · Auth · Ownership rules',
    description:
      'Building secure RESTful APIs with JWT, bcrypt password hashing, pagination, and per-user access control.',
    skills: ['Flask', 'Flask-RESTful', 'Node.js', 'Express.js', 'JWT'],
    projectKey: 'watchlist',
    ariaLabel: 'View backend projects',
  },
  {
    index: '03',
    title: 'Frontend & UI',
    subtitle: 'Interactive client interfaces',
    description:
      'Crafting responsive frontends with protected routes, search, category filters, and clean form flows.',
    skills: ['React', 'HTML5', 'CSS3', 'Bootstrap 5'],
    projectKey: 'campus',
    ariaLabel: 'View frontend projects',
  },
  {
    index: '04',
    title: 'Databases',
    subtitle: 'Relational & document stores',
    description:
      'Schema modeling, JOINs, subqueries, GROUP BY aggregations, and cloud-hosted document collections.',
    skills: ['MongoDB', 'MySQL', 'Oracle SQL', 'SQLite'],
    projectKey: 'campus',
    ariaLabel: 'View database projects',
  },
  {
    index: '05',
    title: 'Data & AI',
    subtitle: 'ML foundations & LLM APIs',
    description:
      'Exploratory data analysis, statistical plotting, and integrating LLM capabilities into real products.',
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
    accentSkill: 'Claude API',
    projectKey: 'aidata',
    ariaLabel: 'View AI and data projects',
  },
  {
    index: '06',
    title: 'Tools & DevOps',
    subtitle: 'Containers · CI · Testing',
    description:
      'Containerizing apps with Docker, automating checks on every push with GitHub Actions, and serving via Gunicorn.',
    skills: ['Docker', 'GitHub Actions', 'Git', 'Gunicorn', 'Postman'],
    projectKey: 'watchlist',
    ariaLabel: 'View DevOps projects',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Problem',
    description: 'Scope user flows & data requirements.',
    icon: 'lightbulb',
  },
  {
    index: '02',
    title: 'Schema',
    description: 'Model SQL tables or MongoDB docs.',
    icon: 'database',
  },
  {
    index: '03',
    title: 'Backend',
    description: 'Build REST APIs, JWT & auth guards.',
    icon: 'terminal',
  },
  {
    index: '04',
    title: 'Frontend',
    description: 'Connect React views & filters.',
    icon: 'code',
  },
  {
    index: '05',
    title: 'Docker & CI',
    description: 'Containerize & automate push checks.',
    icon: 'verified',
  },
  {
    index: '06',
    title: 'Launch',
    description: 'Deploy with Gunicorn & iterate.',
    icon: 'rocket',
  },
];

export const FAQS: FaqItem[] = [
  {
    index: '01',
    question: 'What roles are you currently looking for?',
    answer:
      'I am actively seeking software engineering internships, junior backend developer roles, and AI application engineering opportunities—both remote and in-person.',
  },
  {
    index: '02',
    question: 'Which backend frameworks do you use most?',
    answer:
      'Python with Flask, Flask-RESTful, and SQLAlchemy, alongside Node.js and Express.js with MongoDB and JWT authentication.',
  },
  {
    index: '03',
    question: 'Do you have experience with Docker and CI/CD?',
    answer:
      'Yes—my Movie & Anime Watchlist Tracker is containerized with Docker and docker-compose (served via Gunicorn), and Campus Marketplace uses GitHub Actions CI on every push.',
  },
  {
    index: '04',
    question: 'Where are you based and can you work remotely?',
    answer:
      'I am based in Hyderabad, Sindh, Pakistan, studying BS Artificial Intelligence at Sindh University, and I am available for remote collaboration worldwide.',
  },
];
