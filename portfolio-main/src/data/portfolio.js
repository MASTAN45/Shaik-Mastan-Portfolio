// ════════════════════════════════════════════════════════════════════════════
//  All portfolio content lives here. Edit this file to update the site.
// ════════════════════════════════════════════════════════════════════════════

// ─── PERSONAL ───────────────────────────────────────────────────────────────
export const personal = {
  name:      'Mastan Shaik',
  fullName:  'Shaik Mastan Vali',
  firstName: 'Mastan',
  lastName:  'Shaik',
  role:      'Software Engineer',
  tagline:   'Software Engineer · Java Developer · Java Full Stack Developer',
  taglineParts: ['SOFTWARE ENGINEER', 'JAVA DEVELOPER', 'JAVA FULL STACK DEVELOPER'],
  email:     'shaikmastanvali0823@gmail.com',
  phone:     '+91 7670925466',
  location:  'Hyderabad, India',
  hometown:  'Darsi, Andhra Pradesh',
  photo:     '/images/profile/profile.jpg',
  aboutPhoto:'/images/profile/about.jpg',
  speakingPhoto: '/images/profile/speaking.jpg',
  resume:    'https://drive.google.com/drive/folders/1ZINoQ1Nz-JIY74pJMv_5pZ8ZNGOTdonC?usp=drive_link',
  formspree: 'https://formspree.io/f/xvgbynzz',
  available: true,
  roles: ['Software Engineer', 'Java Developer', 'Java Full Stack Developer'],
  summary:
    'Java Full Stack Developer focused on building reliable, secure and scalable web applications. ' +
    'I design RESTful services with Spring Boot, protect them with JWT and role-based access control, ' +
    'model data in MySQL and deliver responsive interfaces in React. My work is tested, containerised ' +
    'with Docker and deployed to production, written to be clean, maintainable and easy for teams to extend.',
};

export const socials = [
  { id: 'github',    label: 'GitHub',    handle: '@MASTAN45',               url: 'https://github.com/MASTAN45' },
  { id: 'linkedin',  label: 'LinkedIn',  handle: '/in/mastanshaik1',        url: 'https://www.linkedin.com/in/mastanshaik1/' },
  { id: 'instagram', label: 'Instagram', handle: '@the_name_is_shaik_mastan', url: 'https://www.instagram.com/the_name_is_shaik_mastan/' },
  { id: 'x',         label: 'X',         handle: '@Shaik_Mastan_23',        url: 'https://x.com/Shaik_Mastan_23' },
  { id: 'youtube',   label: 'YouTube',   handle: '@JourneyWithMastan',      url: 'https://www.youtube.com/@JourneyWithMastan' },
  { id: 'facebook',  label: 'Facebook',  handle: 'sk.mastan.7528610',       url: 'https://m.facebook.com/sk.mastan.7528610/' },
];
export const social = Object.fromEntries(socials.map(s => [s.id, s]));

// ─── STATS (hero counters) ───────────────────────────────────────────────────
export const stats = [
  { value: 8.4, decimals: 1, suffix: '',  label: 'CGPA',              note: 'B.Tech CSE · 2026'   },
  { value: 1,   decimals: 0, suffix: '',  label: 'IEEE Publication',  note: 'IECCT 2026'          },
  { value: 7,   decimals: 0, suffix: '',  label: 'Awards & Honours',  note: 'incl. 1st place win' },
  { value: 40,  decimals: 0, suffix: '%', label: 'Engagement Growth', note: 'GFG KARE chapter'    },
];

// ─── EXPERIENCE ──────────────────────────────────────────────────────────────
export const experience = [
  {
    role:    'Software Engineer Trainee',
    company: 'Matrimony.com Limited',
    product: 'Student Program · Remote',
    period:  'Aug 2025 – Dec 2025',
    type:    'Internship',
    color:   '#ea580c',
    summary:
      'Completed Matrimony.com’s structured software engineering training, working through programming, ' +
      'data structures and full-stack development alongside mentors and peers, and applying each module ' +
      'in hands-on assignments built with industry-standard tools and team workflows.',
    stack: ['Java', 'DSA', 'TypeScript', 'Angular', 'Node.js', 'Express.js', 'MySQL', 'Linux', 'Git'],
    highlights: [
      {
        icon:  'brain',
        title: 'Engineering Fundamentals',
        desc:  'Strengthened programming fundamentals through structured training in programming, Data Structures & Algorithms and problem-solving.',
        tags:  ['DSA', 'Problem Solving'],
      },
      {
        icon:  'git',
        title: 'Industry Development Workflows',
        desc:  'Practised collaborative development on Linux with Git and version control, following the workflows engineering teams use day to day.',
        tags:  ['Linux', 'Git'],
      },
      {
        icon:  'layers',
        title: 'Full-Stack Engineering',
        desc:  'Built frontend skills in HTML, CSS, JavaScript, TypeScript and Angular, and backend skills with Node.js, Express.js and databases, through technical assignments that sharpened debugging, implementation and presentation.',
        tags:  ['Angular', 'TypeScript', 'Node.js'],
      },
    ],
  },
  {
    role:    'Software Engineering Virtual Intern',
    company: 'JPMorgan Chase & Co.',
    product: 'Forage — Virtual Experience Program',
    period:  'Mar 2024 – Apr 2024',
    type:    'Virtual Internship',
    color:   '#2563eb',
    summary:
      'Worked through JPMorgan Chase’s software engineering program on Forage, building a real-time ' +
      'stock data visualization tool for trader dashboards — from setting up the full local development ' +
      'environment to shipping live, interactive graphs.',
    stack: ['Perspective', 'React', 'TypeScript', 'Python', 'Data Visualization', 'Git'],
    highlights: [
      {
        icon:  'chart',
        title: 'Real-time Stock Visualization',
        desc:  'Configured a full local development setup and integrated JPMorgan Chase’s Perspective library to render live market data as dynamic stock graphs.',
        tags:  ['Perspective', 'Real-time'],
      },
      {
        icon:  'bolt',
        title: 'Frontend Debugging & Performance',
        desc:  'Debugged the frontend codebase to improve UI performance and responsiveness, helping traders read dashboards and make decisions faster.',
        tags:  ['React', 'Debugging'],
      },
      {
        icon:  'layers',
        title: 'Market Scenario Simulation',
        desc:  'Simulated market scenarios for portfolio tracking and insights, building a solid grasp of financial data structures and real-time system design.',
        tags:  ['Data Structures', 'System Design'],
      },
    ],
  },
  {
    role:    'Core Team Member — Social Media Head',
    company: 'GeeksforGeeks KARE Student Chapter',
    product: 'Kalasalingam University',
    period:  'Aug 2024 – Sep 2025',
    type:    'Leadership',
    color:   '#059669',
    summary:
      'Led the chapter’s presence across LinkedIn, Instagram, WhatsApp, YouTube and X — planning content, ' +
      'designing campaigns and working with the technical and design teams to grow one of the most active ' +
      'tech communities on campus.',
    stack: ['Content Strategy', 'Canva', 'LinkedIn', 'Instagram', 'YouTube', 'Branding'],
    highlights: [
      {
        icon:  'trend',
        title: '40% Engagement Growth',
        desc:  'Spearheaded multi-platform campaigns with data-driven content planning, growing engagement by 40% across every channel.',
        tags:  ['Analytics', 'Strategy'],
      },
      {
        icon:  'megaphone',
        title: '10+ Contests & Workshops Promoted',
        desc:  'Designed and ran promotional campaigns in Canva that boosted participation across 10+ coding contests and workshops and expanded the follower base.',
        tags:  ['Canva', 'Campaigns'],
      },
      {
        icon:  'users',
        title: 'Unified Chapter Identity',
        desc:  'Partnered with technical and design teams to align branding across all platforms, building stronger recognition within the campus community.',
        tags:  ['Branding', 'Collaboration'],
      },
    ],
  },
];

// ─── EDUCATION ───────────────────────────────────────────────────────────────
export const education = [
  {
    institution: 'Kalasalingam Academy of Research and Education',
    short:       'Kalasalingam University',
    degree:      'B.Tech — Computer Science & Engineering',
    scoreLabel:  'CGPA',
    score:       '8.4',
    period:      'Sep 2022 – Apr 2026',
    location:    'Krishnankoil, Tamil Nadu',
    icon:        'cap',
    color:       '#2563eb',
  },
  {
    institution: 'SGP Junior College',
    short:       'SGP Junior College',
    degree:      'Higher Secondary Certificate (HSC)',
    scoreLabel:  'CGPA',
    score:       '8.0',
    period:      '2020 – 2022',
    location:    'Darsi, Andhra Pradesh',
    icon:        'book',
    color:       '#7c3aed',
  },
  {
    institution: 'Sri Vivekananda High School',
    short:       'Sri Vivekananda High School',
    degree:      'Secondary School Certificate (SSC)',
    scoreLabel:  'CGPA',
    score:       '9.8',
    period:      '2019 – 2020',
    location:    'Darsi, Andhra Pradesh',
    icon:        'school',
    color:       '#059669',
  },
];

// ─── SKILLS ──────────────────────────────────────────────────────────────────
export const skillGroups = [
  { label: 'Languages',           icon: 'code',      color: '#2563eb', tags: ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL'] },
  { label: 'Java Development',    icon: 'briefcase', color: '#db2777', tags: ['Core Java', 'Collections & Streams', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'JUnit', 'Maven'] },
  { label: 'Backend',             icon: 'layers',    color: '#0891b2', tags: ['REST APIs', 'Microservices', 'Node.js', 'Express.js', 'JSON', 'MVC Architecture', 'JWT Authentication', 'Role-Based Access Control', 'WebSockets'] },
  { label: 'Frontend',            icon: 'palette',   color: '#7c3aed', tags: ['HTML', 'CSS', 'React.js', 'Angular', 'Vite', 'Tailwind CSS', 'MapLibre GL'] },
  { label: 'Databases',           icon: 'database',  color: '#059669', tags: ['MySQL', 'PostgreSQL', 'MongoDB', 'Flyway Migrations', 'Schema Design', 'Query Optimization'] },
  { label: 'Tools & DevOps',      icon: 'tool',      color: '#0f766e', tags: ['Git', 'GitHub', 'GitHub Actions', 'Docker', 'Linux', 'Swagger / OpenAPI', 'Vercel', 'Render'] },
  { label: 'Core CS',             icon: 'brain',     color: '#dc2626', tags: ['Data Structures & Algorithms (DSA)', 'Object-Oriented Programming (OOP)', 'Database Management Systems (DBMS)', 'Computer Networks (CN)', 'Operating Systems (OS)'] },
  { label: 'Design',              icon: 'pen',       color: '#d97706', tags: ['Figma', 'Canva', 'Adobe Lightroom'] },
];

export const proficiency = [
  { skill: 'Java',                    pct: 95, note: 'Primary language — OOP, Collections, Streams and exception handling' },
  { skill: 'Spring Boot & REST APIs', pct: 88, note: 'Layered MVC services, Spring Security, JWT and role-based access' },
  { skill: 'MySQL',                   pct: 86, note: 'Schema design, joins, indexing and Flyway-versioned migrations' },
  { skill: 'Git & GitHub',            pct: 90, note: 'Branching, pull requests, code review and CI with GitHub Actions' },
  { skill: 'React',                   pct: 82, note: 'Hooks, routing and component architecture for production UIs' },
  { skill: 'HTML & CSS',              pct: 90, note: 'Semantic markup, Flexbox/Grid and fully responsive layouts' },
  { skill: 'JavaScript',              pct: 84, note: 'ES6+, async patterns and API integration' },
  { skill: 'Docker',                  pct: 72, note: 'Containerised Spring Boot services deployed on Render' },
  { skill: 'Node.js',                 pct: 72, note: 'Server-side JavaScript and REST endpoints' },
  { skill: 'MongoDB',                 pct: 72, note: 'Document modelling and CRUD operations' },
  { skill: 'PostgreSQL',              pct: 68, note: 'Relational modelling and SQL queries' },
  { skill: 'Python',                  pct: 70, note: 'Scripting, automation and data handling' },
];

export const learning = [
  { icon: 'git',    label: 'CI/CD Pipelines', note: 'Automated build → test → deploy with GitHub Actions and quality gates on every push' },
  { icon: 'layers', label: 'Kubernetes',      note: 'Orchestrating containerised Spring Boot services — deployments, scaling and health checks' },
  { icon: 'cloud',  label: 'AWS',             note: 'Running Java apps in the cloud with EC2, S3 and RDS, designed for reliability and scale' },
];

// ─── PROJECTS ────────────────────────────────────────────────────────────────
//  category: 'fullstack' | 'java'   ·   featured projects appear on Home
export const projectCategories = [
  { id: 'all',       label: 'All' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'java',      label: 'Core Java' },
];

export const projects = [
  {
    id:       'goldenhour',
    num:      '01',
    name:     'GoldenHour — Blood Donor Matching',
    tagline:  'Full-stack platform connecting hospitals with nearby blood donors',
    type:     'Java Full-Stack Platform',
    category: 'fullstack',
    featured: true,
    status:   'Live',
    color:    '#dc2626',
    image:    '/images/projects/goldenhour.svg',
    github:   'https://github.com/MASTAN45/goldenhour-blood-donor-matching-System',
    live:     'https://goldenhour-blood-donor-matching-sys.vercel.app/login',
    stack:    ['Java', 'Spring Boot', 'React', 'Vite', 'MySQL', 'TiDB', 'MapLibre', 'Google Gemini', 'Docker'],
    overview:
      'GoldenHour is a production-grade blood donor matching platform built for Ongola, Andhra Pradesh. ' +
      'When a verified hospital raises an urgent blood request, eligible donors nearby are alerted automatically ' +
      'through wave-based location matching. The system includes donor and hospital dashboards, admin console ' +
      'with 2FA, 3D map visualization, and an AI assistant named Jaanu.',
    problem:
      'When hospitals urgently need blood, the process relies on phone calls and forwarded messages. Nobody knows ' +
      'who is nearby, eligible and available. Donor privacy is an afterthought, and the delay can be life-threatening ' +
      'during the critical golden hour when every minute counts.',
    solution:
      'An automated matching system where hospitals create blood requests, and the platform finds eligible donors ' +
      '(by blood group, availability, donation cooldown, age and weight) and alerts them in widening waves around ' +
      'the hospital. Donors accept or decline in one tap, and contact details are shared only after acceptance. ' +
      'The system is fully deployed on Render (backend), Vercel (frontend) and TiDB Cloud (database).',
    impact: [
      { metric: 'Wave-based', label: 'Smart alerts',      note: 'Distance-aware donor matching'          },
      { metric: '3D Map',     label: 'Visualization',     note: 'MapLibre with hospital markers'         },
      { metric: 'AI',         label: 'Jaanu assistant',   note: 'FAQ-first with Gemini fallback'        },
      { metric: 'Production', label: 'Live deployment',   note: 'Docker + Render + Vercel + TiDB Cloud' },
      { metric: 'Secure',     label: 'JWT + 2FA',         note: 'Admin TOTP, role-based access'         },
      { metric: 'Privacy',    label: 'Donor protection',  note: 'Contact shared only after acceptance'  },
    ],
    features: [
      'Wave-based alerts that start close to hospital and widen step by step',
      'Donor eligibility rules: age (18-65), weight, blood group, 90/120-day cooldown',
      'Hospital dashboard: create requests, track responses, confirm donations',
      'Admin console with 2FA (TOTP), hospital verification, audit logs',
      '3D map with verified hospital markers, donor position and alert radius',
      'Jaanu AI assistant: FAQ-first chatbot with Google Gemini fallback',
      'Donor privacy: contact details released only after acceptance',
      'Email notifications via Brevo with outbox and daily budget tracking',
      'Full-stack production: Spring Boot backend, React frontend, MySQL/TiDB',
      'Security: JWT with refresh tokens, BCrypt passwords, CORS, CSP headers',
      'Data rights: donors can export or delete their data',
    ],
    architecture: [
      { layer: 'Frontend',   tech: 'React + Vite',        desc: 'Modern UI with MapLibre 3D map, responsive design' },
      { layer: 'Backend',    tech: 'Java Spring Boot',    desc: 'REST API, Spring Security, JWT auth, role-based access' },
      { layer: 'Database',   tech: 'TiDB Cloud (MySQL)',  desc: 'Versioned Flyway migrations, production-ready schema' },
      { layer: 'Maps',       tech: 'MapLibre + MapTiler', desc: '3D buildings, hospital markers, donor alert radius' },
      { layer: 'AI',         tech: 'Google Gemini',       desc: 'Jaanu assistant with FAQ-first design' },
      { layer: 'Email',      tech: 'Brevo',               desc: 'Transactional emails with outbox pattern' },
      { layer: 'Deployment', tech: 'Docker + Render + Vercel', desc: 'Containerized backend, static frontend' },
      { layer: 'Testing',    tech: 'JUnit + Vitest',      desc: '331 backend tests, 190 frontend tests' },
    ],
  },
  {
    id:       'mastry-ai',
    num:      '02',
    name:     'Mastry AI — Career Coach',
    tagline:  'Career-prep platform for resumes, cover letters and interview practice',
    type:     'Full-Stack Web App',
    category: 'fullstack',
    featured: true,
    status:   'Open Source',
    color:    '#7c3aed',
    image:    '/images/projects/mastry-ai.svg',
    github:   'https://github.com/MASTAN45/Mastry-AI-Project',
    live:     'https://mastry-ai-project.vercel.app/',
    stack:    ['Next.js', 'React', 'Tailwind CSS', 'Clerk', 'Generative AI'],
    overview:
      'Mastry AI is a career-coaching platform that helps students and job seekers prepare for the job ' +
      'market in one place. It uses generative AI to draft resumes and cover letters and to run interview ' +
      'practice, wrapped in a fast, modern Next.js interface with secure authentication.',
    problem:
      'Job seekers juggle separate tools for resumes, cover letters and interview practice — and most of ' +
      'them give generic output that is not tailored to the role or to the person.',
    solution:
      'A single Next.js app where signed-in users get AI-generated, role-specific resume content, cover ' +
      'letters and interview questions. Clerk handles authentication so each user’s data stays private, and ' +
      'Tailwind CSS keeps the interface consistent and responsive.',
    impact: [
      { metric: '3-in-1',  label: 'Career toolkit',  note: 'Resume · cover letter · interview prep' },
      { metric: 'AI',      label: 'Generative core', note: 'Tailored, role-specific output'          },
      { metric: 'Clerk',   label: 'Secure auth',     note: 'Per-user private workspace'              },
      { metric: 'Next.js', label: 'Modern stack',    note: 'React + Tailwind CSS'                    },
    ],
    features: [
      'AI resume builder that generates role-specific content',
      'One-click cover letter generation from job details',
      'Interview preparation with AI-generated questions',
      'Secure sign-up / sign-in with Clerk authentication',
      'Personal dashboard for each user’s documents',
      'Responsive UI built with Tailwind CSS',
    ],
    architecture: [
      { layer: 'Frontend', tech: 'Next.js + React', desc: 'App routes, pages and reusable UI components' },
      { layer: 'Styling',  tech: 'Tailwind CSS',    desc: 'Utility-first, consistent and responsive design' },
      { layer: 'Auth',     tech: 'Clerk',           desc: 'User sign-up, sessions and protected routes' },
      { layer: 'AI',       tech: 'Generative AI',   desc: 'Content generation for resumes, letters and interviews' },
    ],
  },
  {
    id:       'automedix',
    num:      '03',
    name:     'AutoMedix — Hospital Management System',
    tagline:  'Core Java system that automates hospital front-desk operations',
    type:     'Core Java Application',
    category: 'java',
    featured: true,
    status:   'Open Source',
    color:    '#0891b2',
    image:    '/images/projects/automedix.svg',
    github:   'https://github.com/MASTAN45/HOSPITAL-MANAGEMENT-SYSTEM',
    live:     null,
    stack:    ['Java', 'OOP', 'Collections Framework', 'Console UI'],
    overview:
      'AutoMedix is a Core Java application that streamlines day-to-day hospital operations — secure ' +
      'staff login, a structured doctor directory, smart appointment scheduling and a facility overview ' +
      'of wards, cabins and ICU rooms — built on clean object-oriented design.',
    problem:
      'Many small hospitals and clinics still run their front desk on paper registers: finding the right ' +
      'specialist is guesswork, appointments clash, and nobody has a quick view of which rooms are where.',
    solution:
      'A menu-driven Java system with an authentication gate, a doctor directory with specialisations and ' +
      'operating hours, and a recommendation engine that matches a patient’s health issue to the right ' +
      'specialist before confirming the appointment. Each concern lives in its own class, keeping the logic ' +
      'easy to extend and test.',
    impact: [
      { metric: 'Smart',  label: 'Doctor matching', note: 'Issue → right specialist'           },
      { metric: 'Secure', label: 'Login gate',      note: 'Access control for staff features' },
      { metric: '4',      label: 'Core modules',    note: 'Auth · Doctors · Appointments · Rooms' },
      { metric: 'OOP',    label: 'Clean design',    note: 'Encapsulation & separation of concerns' },
    ],
    features: [
      'Secure login that controls access to administrative and patient features',
      'Doctor directory with specialisations and operating hours in a structured table',
      'Smart scheduling that recommends doctors based on the patient’s health issue',
      'Appointment confirmation with a clear summary for the patient',
      'Facility overview of discharge wards, doctor cabins and ICU rooms',
      'Input validation and a clean, menu-driven console interface',
    ],
    architecture: [
      { layer: 'Interface', tech: 'Console menu',          desc: 'Routes authenticated users to each module' },
      { layer: 'Service',   tech: 'Java classes',          desc: 'Authentication, doctor matching and scheduling rules' },
      { layer: 'Model',     tech: 'POJOs',                 desc: 'Doctor, Patient, Appointment and Room entities' },
      { layer: 'Storage',   tech: 'Collections Framework', desc: 'In-memory lists and maps for fast lookups' },
    ],
  },
];

// ─── ACHIEVEMENTS ────────────────────────────────────────────────────────────
export const achievements = [
  {
    title:  'IEEE Publication — Oral Cancer Detection Using Swin Transformers',
    issuer: 'IEEE · IECCT 2026, MVJ College of Engineering, Bengaluru · Jun 2, 2026',
    desc:   'Co-authored and presented, as Lead Presenter, “A Deep Learning Approach to Oral Cancer Detection Using Swin Transformers” at the 2026 International Conference on Recent Advancement in Electrical, Computer and Communication Technologies. Applied hierarchical self-attention to clinical images and evaluated the model on accuracy, precision, recall and F1-score.',
    image:  '/images/achievements/ieee-publication.svg',
    icon:   'file',
    badge:  'Publication',
    color:  '#00629b',
    link:   'https://doi.org/10.1109/IECCT68664.2026.11541847',
    linkLabel: 'View on IEEE Xplore',
  },
  {
    title:  'Gate Quest 2K24 — 1st Place',
    issuer: 'Dept. of CSE & ScoreCraft, Kalasalingam University',
    desc:   'Won first place for excellence in problem-solving, analytical thinking and core computer-science fundamentals.',
    image:  '/images/achievements/gate-quest.svg',
    badge:  '1st Place',
    color:  '#d97706',
    link:   'https://www.linkedin.com/in/mastanshaik1/details/honors/',
  },
  {
    title:  'NPTEL Topper — Soft Skill Development',
    issuer: 'NPTEL',
    desc:   'Topped the NPTEL Soft Skill Development course, recognised for collaboration, leadership and adaptability.',
    image:  '/images/achievements/nptel-topper.svg',
    badge:  'Topper',
    color:  '#2563eb',
    link:   'https://www.linkedin.com/posts/mastanshaik1_nptel-activity-7203419085206872064-WWzm',
  },
  {
    title:  'Google Generative AI Study Jams',
    issuer: 'Google Developer Groups — KARE',
    desc:   'First to complete the Google Generative AI Study Jams on campus, earning all badges and a special swag pack.',
    image:  '/images/achievements/genai-study-jams.svg',
    badge:  'First to finish',
    color:  '#059669',
    link:   'https://www.linkedin.com/posts/mastanshaik1_gdgkare-accomplishments-milestone-activity-7299985743186182145-mJya',
  },
  {
    title:  'HigherEd IQ Quest — 2nd Prize',
    issuer: 'HigherEd IQ Quest Competition',
    desc:   'Won second prize, a certificate of appreciation and a cash prize in the HigherEd IQ Quest competition.',
    image:  '/images/achievements/highered-iq-quest.svg',
    badge:  '2nd Prize',
    color:  '#7c3aed',
    link:   null,
  },
  {
    title:  '12-Month LinkedIn Premium Award',
    issuer: 'Microsoft Learn Student Ambassadors',
    desc:   'Awarded a 12-month LinkedIn Premium voucher for active participation and contributions to the program.',
    image:  '/images/achievements/premium-award.svg',
    badge:  'Recognition',
    color:  '#0891b2',
    link:   'https://www.linkedin.com/posts/mastanshaik1_gratitudepost-linkedinpremium-microsoftlearn-activity-7175786842129100802-Qw7C',
  },
  {
    title:  'Student Ambassador Swag Pack',
    issuer: 'Student Ambassador Program',
    desc:   'Received a swag pack — T-shirt, badge, stickers, notebook and certificate — for mentorship and community engagement.',
    image:  '/images/achievements/ambassador-swag.svg',
    badge:  'Ambassador',
    color:  '#db2777',
    link:   'https://www.linkedin.com/posts/mastanshaik1_opportunity-skills-network-activity-7234460949313695745-H5Yt',
  },
];

// ─── LEADERSHIP ──────────────────────────────────────────────────────────────
export const leadership = [
  {
    role: 'Social Media Head', org: 'GeeksforGeeks KARE Student Chapter', institution: 'Kalasalingam University',
    icon: 'megaphone',
    bullets: [
      'Grew chapter engagement by 40% across five platforms',
      'Promoted 10+ coding contests and workshops with Canva campaigns',
    ],
  },
  {
    role: 'Student Ambassador', org: 'Microsoft Learn & Skills Network programs', institution: 'Kalasalingam University',
    icon: 'users',
    bullets: [
      'Mentored peers and helped them get started with new technologies',
      'Recognised with a LinkedIn Premium award and an ambassador swag pack',
    ],
  },
];

// ─── SERVICES ────────────────────────────────────────────────────────────────
export const services = [
  { icon: 'layers',   color: '#2563eb', title: 'Full-Stack Application Development', desc: 'End-to-end delivery of web applications, from requirements and architecture to a responsive React interface and a production release.', tags: ['Java', 'Spring Boot', 'React', 'MySQL'] },
  { icon: 'code',     color: '#db2777', title: 'Backend & API Engineering', desc: 'Secure Spring Boot services with well-designed REST APIs, JWT authentication, role-based access control and clear OpenAPI documentation.', tags: ['Spring Boot', 'Spring Security', 'REST', 'Swagger'] },
  { icon: 'database', color: '#059669', title: 'Database Design & Performance', desc: 'Normalised schemas, versioned migrations and indexed, optimised queries that keep applications fast as data grows.', tags: ['MySQL', 'PostgreSQL', 'MongoDB', 'Flyway'] },
  { icon: 'cloud',    color: '#7c3aed', title: 'Deployment & CI/CD Setup', desc: 'Containerised builds and automated pipelines that test and ship every change to the cloud reliably and repeatably.', tags: ['Docker', 'GitHub Actions', 'Render', 'Vercel'] },
  { icon: 'cap',      color: '#d97706', title: 'Technical Mentoring', desc: 'Structured guidance in Java, OOP and data structures, plus hands-on support for hackathons, capstone projects and interview preparation.', tags: ['Java', 'DSA', 'OOP', 'Hackathons'] },
  { icon: 'linkedin', color: '#0a66c2', title: 'Technical Content & Community', desc: 'Clear, practical LinkedIn content on software engineering and project lessons, drawing on experience leading the GFG KARE chapter’s social media, where engagement grew by 40%.', tags: ['LinkedIn', 'Community'] },
];

// ─── VALUE PROPS ─────────────────────────────────────────────────────────────
export const valueProps = [
  {
    icon: 'code', color: '#2563eb',
    title: 'Production-grade Java backends',
    desc:  'I build layered Spring Boot services and REST APIs with Spring Security, JPA and versioned migrations. GoldenHour, my live platform, runs on this foundation with JWT, role-based access, 2FA and automated tests.',
  },
  {
    icon: 'layers', color: '#7c3aed',
    title: 'Full-stack delivery, end to end',
    desc:  'From database schema and APIs to React interfaces, Docker builds and cloud deployment, I deliver complete, working features and stay accountable for them after release.',
  },
  {
    icon: 'briefcase', color: '#ea580c',
    title: 'Industry-trained practices',
    desc:  'Trained as a Software Engineer Trainee at Matrimony.com and through JPMorgan Chase’s engineering program, I work with team workflows: Git-based collaboration, structured debugging and readable, maintainable code.',
  },
  {
    icon: 'trend', color: '#059669',
    title: 'Adaptable, always learning',
    desc:  'I pick up new technologies quickly, from Angular and TypeScript in training to Kubernetes and AWS today, and I communicate clearly as an IEEE co-author and lead presenter.',
  },
];
