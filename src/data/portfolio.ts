import heroImage from '../assets/images/hero_editorial_atelier_1798179937723.jpg';
import gogadiidImage from '../assets/images/project_gogadiid_1798179938468.jpg';
import gaabsheImage from '../assets/images/project_gaabshe_1798179937910.jpg';

export interface ExpertiseItem {
  id: string;
  title: string;
  description: string;
  skills: string[];
  icon: 'web' | 'server' | 'database' | 'design' | 'api' | 'layers';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  featured: boolean;
  summary: string;
  keyFocus: string;
  contribution: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: 'center' | 'top' | 'middle';
  imageFocus?: string;
  imageFit?: 'cover' | 'contain' | 'full';
  imageBgClass?: string;
  capabilities: string[];
  architectureNote: string;
  metaLine: string;
  liveUrl?: string;
  liveLabel?: string;
  technologies?: string[];
  illustrativePreview?: boolean;
  focusTags?: string[];
  challenge?: string;
  approach?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  duration: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year?: string;
}

export interface TrainingItem {
  id: string;
  title: string;
  provider: string;
}

export const CV_INFO = {
  url: '/assets/aistudio/Khalid_Abdirizak_Adam_CV_599a7ccd.pdf',
  downloadName: 'Khalid_Abdirizak_Adam_CV.pdf',
};

export const HERO_MEDIA = {
  src: heroImage,
  alt: 'Editorial workspace combining architectural stone, dark laptop, and champagne accents',
};

export const CONTACT_INFO = {
  email: 'khalidandmaxamed@gmail.com',
  whatsappDisplay: '+252 63 3051980',
  whatsappDigits: '252633051980',
  location: 'Hargeisa, Somaliland',
  githubUrl: 'https://github.com/khaalid090',
};

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description:
      'Interactive, responsive interfaces engineered for speed, clarity, and cross-device consistency.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React'],
    icon: 'web',
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description:
      'Maintainable server-side logic, business rules, authentication, and operational workflows.',
    skills: ['Node.js', 'Express.js', 'PHP', 'Python'],
    icon: 'server',
  },
  {
    id: 'database',
    title: 'Database Architecture',
    description:
      'Relational schema design, data integrity, and reliable query patterns for bookings, inventory, and records.',
    skills: ['PostgreSQL', 'Supabase', 'Database Design'],
    icon: 'database',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Implementation',
    description:
      'Translating brand aesthetics into clean typography, intuitive navigation, and mobile-friendly layouts.',
    skills: ['Responsive Web Design', 'Design Systems', 'Mobile-First UI'],
    icon: 'design',
  },
  {
    id: 'api',
    title: 'API & Authentication',
    description:
      'Structured REST endpoints, request validation, secure authentication, and third-party service integrations.',
    skills: ['REST APIs', 'Authentication', 'Integrations'],
    icon: 'api',
  },
  {
    id: 'ai-fullstack',
    title: 'Engineering & Delivery',
    description:
      'Connecting frontend, backend, database, debugging, and practical AI-assisted workflows into deployable apps.',
    skills: ['Debugging', 'Git', 'GitHub', 'AI Integration'],
    icon: 'layers',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'software-dev',
    role: 'Software Developer',
    duration: 'Approximately 2 years',
    highlights: [
      'Develop web applications and custom software solutions.',
      'Implement frontend interfaces, backend functionality, and database integrations.',
      'Troubleshoot application issues and improve existing features.',
    ],
  },
  {
    id: 'freelance-dev',
    role: 'Freelance Software Developer',
    duration: 'Approximately 1 year',
    highlights: [
      'Build websites and tailored software systems based on client requirements.',
      'Deliver responsive interfaces and integrate practical application features.',
      'Contribute end-to-end across planning, implementation, and debugging.',
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'bsc-cs',
    degree: 'BSc in Computer Science and Software Engineering',
    institution: 'Gollis University',
    year: '2025',
  },
  {
    id: 'diploma-it',
    degree: 'Diploma in Information Technology',
    institution: 'Tisqaad',
  },
];

export const TRAINING_ITEMS: TrainingItem[] = [
  {
    id: 'cybersecurity',
    title: 'Cybersecurity Fundamentals',
    provider: 'Abaarso',
  },
  {
    id: 'web-dev',
    title: 'Web Development Training',
    provider: 'Arday Kaab',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'gogadiid',
    title: 'GoGadiid',
    category: 'Transport & Vehicle Platform',
    featured: false,
    illustrativePreview: true,
    summary:
      'A transportation and vehicle services platform designed to organize vehicle listings, service access, and customer coordination in one clear digital experience.',
    keyFocus: 'Service discovery, structured vehicle workflows, and user-friendly navigation.',
    contribution: 'End-to-end software design and platform implementation.',
    image: gogadiidImage,
    imageAlt: 'GoGadiid transportation and vehicle services platform mockup',
    capabilities: [
      'Structured vehicle listing and availability catalog',
      'Streamlined customer booking and route coordination flows',
      'Responsive browsing experience built for desktop and mobile users',
      'Clean administrative organization for service providers',
    ],
    architectureNote:
      'Designed around clear data modeling for vehicles, routes, and inquiries so customers can locate services quickly while teams maintain organized records.',
    metaLine: 'Walkthrough available on request',
  },
  {
    id: 'gaabshe',
    title: 'Gaabshe',
    category: 'Business Management System',
    featured: false,
    illustrativePreview: true,
    summary:
      'A business management system built to centralize daily operations, structured record-keeping, and administrative visibility for growing teams.',
    keyFocus: 'Operational clarity, structured data management, and reliable workflows.',
    contribution: 'System architecture, interface implementation, and workflow logic.',
    image: gaabsheImage,
    imageAlt: 'Gaabshe business management system mockup',
    capabilities: [
      'Centralized overview dashboard for daily operational status',
      'Structured record management and searchable client data',
      'Role-conscious workflow organization across core business tasks',
      'Clean tabular reporting interfaces for fast administrative review',
    ],
    architectureNote:
      'Architected to replace scattered spreadsheets and manual messages with a unified interface backed by consistent relational data patterns.',
    metaLine: 'Walkthrough available on request',
  },
  {
    id: 'ibiye-pos',
    focusTags: ['Point of sale', 'Inventory', 'Dual currency'],
    challenge: 'Shopkeepers need to handle sales, stock, expenses, and customer credit while tracking amounts in USD and Sl.Sh.',
    approach: 'The mobile dashboard brings sales, inventory, clients, and Dayn into quick actions, with financial summaries and low-stock alerts visible alongside them.',
    title: 'Ibiye POS',
    category: 'Mobile Retail & Point of Sale',
    featured: true,
    summary:
      'Mobile-first point-of-sale app managing sales transactions, dual-currency income and expense totals (USD & Sl.Sh), low stock alerts, inventory, clients, and customer debt tracking (Dayn).',
    keyFocus: 'Fast mobile checkout, low-stock restock alerts, dual-currency tracking, and Dayn (debt) management.',
    contribution: 'Mobile UI/UX design, POS sales workflows, inventory alerts, and income/expense ledger logic.',
    image: '/assets/aistudio/image_0f68790d.png',
    imageAlt: 'Ibiye POS mobile app dashboard showing income, expenses, low stock alerts, New Sale, Inventory, Clients, and Dayn',
    imageFit: 'full',
    imagePosition: 'middle',
    capabilities: [
      'One-tap New Sale (POS), Inventory, Clients, and Dayn (customer debts) workflows',
      'Dual-currency financial summaries tracking Total Income & Expenses in USD and Sl.Sh',
      'Real-time low-stock alert banners prompting timely restocking',
      'Quick actions for recording Dakhliga (income), Kharash (expenses), and daily activity',
    ],
    architectureNote:
      'Designed as a clean mobile-first retail companion so shopkeepers can check balances, handle sales, monitor stock, and track customer credit from one thumb-friendly dashboard.',
    metaLine: 'Sales · Inventory · USD / Sl.Sh · Dayn · Alerts',
    liveUrl: 'https://play.google.com/store/search?q=iBiye%20POS&c=apps',
    liveLabel: 'Search Google Play',
  },
  {
    id: 'hospital-management',
    title: 'Beergeel Obstetrics & Gynecology Clinic',
    category: 'Customized Clinic Management System',
    featured: false,
    summary:
      'Customized hospital and clinic management system built for Beergeel Obstetrics and Gynecology Clinic (Takhasusuka sare ee xanuunada dumarka), featuring role-based staff access, clinic notices, patient scheduling, medical records, and billing.',
    keyFocus: 'Role-based reception & staff login, internal clinic notices, and daily gynecology clinic workflows.',
    contribution: 'Customized clinic portal, role-based authentication flow, operational modules, and staff-facing UI.',
    image: '/assets/aistudio/image_63f20856.png',
    imageAlt: 'Beergeel Obstetrics and Gynecology Clinic customized system login and notices portal',
    imagePosition: 'top',
    imageBgClass: 'bg-[#2a4576]',
    capabilities: [
      'Role-based system login via phone number ID (Reception & clinic staff roles)',
      'Dedicated Clinic Notices board for internal staff announcements and updates',
      'Patient intake profiles, appointments, and gynecology record management',
      'Billing tracking and coordinated daily operations tailored to clinic workflows',
    ],
    architectureNote:
      'Customized specifically for Beergeel Obstetrics and Gynecology Clinic (located at Xero awr kasoo horjeedka Ayuub Restaurant, near Masjid Nuur), linking staff roles, patients, appointments, clinic notices, and billing.',
    metaLine: 'Role Login · Clinic Notices · Patients · Billing',
    liveUrl: 'https://beergeelclinic.com',
    liveLabel: 'Visit Website',
  },
  {
    id: 'tokenizer',
    focusTags: ['Prompt compression', 'Word diff', 'Developer tools'],
    challenge: 'Long prompts can increase token usage, while aggressive compression can remove important instructions.',
    approach: 'The workspace offers four compression modes, editable output, token counts, and a word-diff view so users can inspect changes before copying the result.',
    title: 'Tokenizer',
    category: 'AI Prompt Optimization Tool',
    featured: false,
    summary:
      'Prompt compression and token optimization platform built to deliver the same meaning with fewer tokens, featuring four compression modes, side-by-side editable editors, word diff inspection, and a 5-stage optimization pipeline.',
    keyFocus: 'Token efficiency, lossless-to-lossy compression controls, editable output, and cost savings visibility.',
    contribution: 'Full-stack product design, compression pipeline workflow, diff/dashboard views, and desktop distribution.',
    image: '/assets/aistudio/image_fb556500.png',
    imageAlt: 'Tokenizer workspace showing compression modes, Original and Optimized prompt editors, optimization pipeline, and token efficiency metrics',
    imagePosition: 'top',
    imageBgClass: 'bg-[#0c0e1c]',
    capabilities: [
      'Four compression modes: Lossless, Balanced, Aggressive, and Lossy',
      'Dual-pane Original & editable Optimized Prompt editors with live token counts and one-click copy',
      '5-stage optimization pipeline with Word Diff, History, and efficiency Dashboard views',
      'Tracks estimated savings, protected prompt segments, compression ratio, and Windows desktop download',
    ],
    architectureNote:
      'Built to help developers and teams cut LLM token usage without losing prompt intent, preserving critical instructions and code constraints through structured optimization stages.',
    metaLine: 'AI Tooling · Compression Modes · Word Diff · Token Savings',
    liveUrl: 'https://tokenizer-five.vercel.app/',
    liveLabel: 'Open Live App',
  },
  {
    id: 'hooyocare',
    focusTags: ['Maternal health', 'Cycle tracking', 'Multilingual'],
    challenge: 'Women need a clear way to follow cycle or pregnancy information, find relevant daily guidance, and reach a midwife in their preferred language.',
    approach: 'HooyoCare brings tracking, daily wellness guidance, and midwife messaging together in a calm mobile interface with Somali, English, and Arabic navigation.',
    title: 'HooyoCare',
    category: 'Maternal & Women’s Health App',
    featured: true,
    summary:
      'Pregnancy and motherhood companion mobile app (Somali, English & Arabic) supporting women with cycle and pregnancy tracking (Safarkaaga), daily phase-specific wellness tips (Fayo-qabka Maanta), and direct midwife chat care.',
    keyFocus: 'Pregnancy & cycle tracking, personalized daily wellness advice, and accessible midwife chat.',
    contribution: 'Mobile app design, multi-language UX (Somali, English & Arabic), tracking widgets, and chat navigation.',
    image: '/assets/aistudio/image_5822f2ea.png',
    imageAlt: 'HooyoCare mobile app dashboard showing midwife chat welcome card, Safarkaaga cycle day ring, and daily wellness guidance',
    imageFit: 'full',
    imageFocus: 'object-[center_42%]',
    capabilities: [
      'Interactive cycle and pregnancy tracking ring (Safarkaaga) with countdown reminders',
      'Direct midwife messaging hub (Wada-sheekaysi) for timely care and guidance',
      'Phase-aware daily wellness recommendations (Fayo-qabka Maanta) in clear language',
      'Multi-language support in Somali, English, and Arabic across Home, Tracking, Chat, and Profile',
    ],
    architectureNote:
      'Designed specifically for women and mothers with calm, reassuring visual hierarchy, Somali/English/Arabic localization, and direct pathways between tracking data and midwife support.',
    metaLine: 'Maternal Health · Cycle Tracking · Midwife Chat · SO / EN / AR',
    liveUrl: 'https://play.google.com/store/search?q=HooyoCare&c=apps',
    liveLabel: 'Search Google Play',
  },
  {
    id: 'ilaali',
    technologies: ['TypeScript'],
    title: 'Ilaali',
    category: 'Software Project',
    featured: false,
    summary:
      'Dedicated software project focused on dependable digital tooling, clean user flows, and structured system design.',
    keyFocus: 'Reliable everyday usability, maintainable code structure, and clean UI.',
    contribution: 'Product design, frontend interface engineering, and core workflow setup.',
    capabilities: [
      'Focused single-purpose workflows with minimal friction',
      'Responsive component layout tailored across mobile and desktop',
      'Maintainable TypeScript and modular component organization',
      'Prepared for iterative expansion as business needs grow',
    ],
    architectureNote:
      'Structured with clean separation between interface state and domain logic so future features can be added reliably.',
    metaLine: 'Details & live walkthrough available on request',
  },
];
