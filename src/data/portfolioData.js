export const PERSONAL = {
  name: 'P AKASH',
  monogram: 'AK.',
  roles: [
    'Software Developer',
    'Python Developer',
    'Computer Science Engineering Student',
  ],
  shortRole: 'Software Developer · Python · CSE ’28',
  availability: 'Open to Opportunities',
  tagline: 'Software Developer crafting intelligent solutions through code, creativity, and technology.',
  closingStatement: 'Turning ideas into meaningful digital experiences.',
  githubUsername: 'thenameisakashp',
  githubUrl: 'https://github.com/thenameisakashp',
  linkedinUrl: 'https://www.linkedin.com/in/akash-p-9415b0343',
  email: 'myownworld1428@gmail.com',
  location: 'Hassan, Karnataka, India',
  education: {
    degree: 'Bachelor of Engineering — Computer Science and Engineering',
    shortDegree: 'B.E. Computer Science and Engineering',
    institution: 'Government Engineering College, Hassan',
    university: 'Visvesvaraya Technological University',
    graduation: '2028',
    cgpa: '7.7',
  },
  interests: [
    'Backend Development',
    'Full-Stack Development',
    'Artificial Intelligence',
    'Open Source Contributions',
    'Software Engineering',
    'Problem Solving',
  ],
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_STATS = [
  {
    value: '7.7',
    suffix: 'CGPA',
    label: 'Academic Standing',
    detail: 'B.E. CSE · VTU',
  },
  {
    value: '2028',
    suffix: '',
    label: 'Expected Graduation',
    detail: 'GEC Hassan',
  },
  {
    value: '04',
    suffix: '',
    label: 'Featured Projects',
    detail: 'AI, Vision & Full-Stack',
  },
  {
    value: 'Hack',
    suffix: 'athon',
    label: 'Team Experience',
    detail: 'BharatVani Civic AI',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'all',
    label: 'All Ecosystem',
    description: 'Complete stack spanning systems, backend APIs, web interfaces, data layers, and tooling.',
  },
  {
    id: 'programming',
    label: 'Programming',
    description: 'Core languages for algorithmic problem solving, systems thinking, and backend architecture.',
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'RESTful APIs, real-time sockets, authentication pipelines, and intelligent service orchestration.',
  },
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Responsive, high-contrast web interfaces built with modern component architecture.',
  },
  {
    id: 'database',
    label: 'Database',
    description: 'Relational and document storage chosen for data integrity, speed, and flexible schemas.',
  },
  {
    id: 'tools',
    label: 'Tools',
    description: 'Version control, containerization, and disciplined daily development workflows.',
  },
];

export const SKILLS = [
  // Programming
  { name: 'Python', category: 'programming', iconKey: 'python', note: 'Primary focus · AI & Backend' },
  { name: 'Java', category: 'programming', iconKey: 'java', note: 'OOP & Core Engineering' },
  { name: 'C', category: 'programming', iconKey: 'c', note: 'Systems & Fundamentals' },
  // Frontend
  { name: 'HTML', category: 'frontend', iconKey: 'html', note: 'Semantic Structure' },
  { name: 'CSS', category: 'frontend', iconKey: 'css', note: 'Modern Layouts & Motion' },
  { name: 'JavaScript', category: 'frontend', iconKey: 'javascript', note: 'ESNext & Interactivity' },
  { name: 'React', category: 'frontend', iconKey: 'react', note: 'Component Interfaces' },
  { name: 'Bootstrap', category: 'frontend', iconKey: 'bootstrap', note: 'Rapid Responsive Grids' },
  // Backend
  { name: 'Flask', category: 'backend', iconKey: 'flask', note: 'Lightweight Python Web APIs' },
  { name: 'FastAPI', category: 'backend', iconKey: 'fastapi', note: 'Async High-Speed Services' },
  { name: 'Django', category: 'backend', iconKey: 'django', note: 'Full-Featured Web Systems' },
  { name: 'Node.js', category: 'backend', iconKey: 'nodejs', note: 'Event-Driven Runtime' },
  { name: 'Express.js', category: 'backend', iconKey: 'express', note: 'Structured REST Routing' },
  { name: 'Socket.IO', category: 'backend', iconKey: 'socketio', note: 'Real-Time Bidirectional Comms' },
  // Database
  { name: 'MySQL', category: 'database', iconKey: 'mysql', note: 'Relational Data Modeling' },
  { name: 'SQLite', category: 'database', iconKey: 'sqlite', note: 'Embedded Local Persistence' },
  { name: 'MongoDB', category: 'database', iconKey: 'mongodb', note: 'Flexible Document Store' },
  // Tools
  { name: 'Git', category: 'tools', iconKey: 'git', note: 'Branching & Version Control' },
  { name: 'GitHub', category: 'tools', iconKey: 'github', note: 'Collaboration & Open Source' },
  { name: 'VS Code', category: 'tools', iconKey: 'vscode', note: 'Primary Dev Environment' },
  { name: 'Docker', category: 'tools', iconKey: 'docker', note: 'Containerized Deployments' },
];

export const PROJECTS = [
  {
    id: 'smart-attendance',
    number: '01',
    title: 'Smart Attendance System',
    category: 'Computer Vision · Python Backend',
    description:
      'An intelligent attendance management platform leveraging real-time face recognition technology to automate classroom tracking with structured administrative control.',
    visualType: 'attendance',
    tech: ['Python', 'OpenCV', 'YuNet', 'SFace', 'Flask', 'Tkinter', 'SQLite'],
    features: [
      'Real-time face detection and recognition using YuNet & SFace',
      'Automated attendance recording with duplicate prevention',
      'Complete student record management interface',
      'Timetable-based session scheduling logic',
      'Centralized admin dashboard for records & monitoring',
      'Both scheduled and manual attendance capture modes',
    ],
    githubUrl: 'https://github.com/thenameisakashp',
    repoMatchKeywords: ['attendance', 'face', 'smart-attendance'],
    liveUrl: null,
    highlight: 'Computer Vision Flagship',
    accent: 'from-[#4F8BFF]/20 to-[#38BDF8]/10',
  },
  {
    id: 'bharatvani',
    number: '02',
    title: 'BharatVani',
    category: 'AI · Multilingual Civic Platform',
    description:
      'An AI-powered multilingual voice-first civic complaint management platform designed to bridge accessibility gaps across India by turning spoken reports into actionable tickets.',
    visualType: 'bharatvani',
    tech: ['React', 'FastAPI', 'Python', 'Docker'],
    features: [
      'Multilingual voice assistant for frictionless intake',
      'Guided civic complaint registration flow',
      'Geolocation capture for accurate issue mapping',
      'Supporting image uploads for field verification',
      'End-to-end complaint status tracking',
      'Administrative dashboard for triage & resolution',
    ],
    languages: ['Kannada', 'Hindi', 'English', 'Tamil', 'Telugu'],
    githubUrl: 'https://github.com/thenameisakashp',
    repoMatchKeywords: ['bharatvani', 'civic', 'voice'],
    liveUrl: null,
    highlight: 'Hackathon Project',
    accent: 'from-[#8B5CF6]/20 to-[#4F8BFF]/10',
  },
  {
    id: 'campus-navigator',
    number: '03',
    title: 'Campus Navigator',
    category: 'Utility · Student Experience',
    description:
      'A digital navigation solution designed to help students effortlessly locate and navigate campus facilities, departments, and essential academic spaces.',
    visualType: 'campus',
    tech: ['Web Technologies', 'Problem Solving', 'UX Design'],
    features: [
      'Clear directory of campus facilities and spaces',
      'Designed around real student navigation needs',
      'Streamlined interface for quick lookup on mobile & desktop',
    ],
    githubUrl: 'https://github.com/thenameisakashp',
    repoMatchKeywords: ['campus', 'navigator', 'map'],
    liveUrl: null,
    highlight: 'Campus Utility',
    accent: 'from-[#4F8BFF]/18 to-[#6366F1]/12',
  },
  {
    id: 'personal-portfolio',
    number: '04',
    title: 'Personal Portfolio',
    category: 'Creative Engineering · Web',
    description:
      'This personal digital space showcasing my technical journey, software engineering projects, architecture preferences, and ongoing growth as a Computer Science student.',
    visualType: 'portfolio',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Lenis'],
    features: [
      'Cinematic dark-mode editorial interface',
      'Smooth Lenis scrolling & GSAP parallax choreography',
      'Interactive skill ecosystem & expandable project case studies',
      'Live public GitHub profile integration',
      'Instant PDF resume generation & validated contact workflow',
    ],
    githubUrl: 'https://github.com/thenameisakashp',
    repoMatchKeywords: ['portfolio', 'personal'],
    liveUrl: '#home',
    liveLabel: 'Current Site',
    highlight: 'Interactive Showcase',
    accent: 'from-[#8B5CF6]/18 to-[#4F8BFF]/14',
  },
];

export const JOURNEY_TIMELINE = [
  {
    id: 'cse-foundation',
    phase: 'Academic Foundation',
    title: 'B.E. Computer Science & Engineering Journey',
    period: '2024 — 2028',
    status: 'ongoing',
    statusLabel: 'Ongoing',
    description:
      'Pursuing Computer Science and Engineering at Government Engineering College, Hassan under Visvesvaraya Technological University with a current 7.7 CGPA, grounding theory in practical software engineering.',
    tags: ['CSE', 'VTU', 'GEC Hassan'],
  },
  {
    id: 'smart-attendance-build',
    phase: 'Applied Engineering',
    title: 'Development of Smart Attendance System',
    period: 'Completed Milestone',
    status: 'completed',
    statusLabel: 'Completed',
    description:
      'Engineered an end-to-end face-recognition attendance platform combining OpenCV (YuNet & SFace), Flask, Tkinter, and SQLite with automated scheduling, student management, and an administrative dashboard.',
    tags: ['Python', 'OpenCV', 'Flask', 'SQLite'],
  },
  {
    id: 'bharatvani-hackathon',
    phase: 'Hackathon Experience',
    title: 'BharatVani Civic AI Platform',
    period: 'Hackathon Milestone',
    status: 'completed',
    statusLabel: 'Completed',
    description:
      'Built BharatVani during hackathon collaboration — a multilingual voice-first civic complaint management platform supporting Kannada, Hindi, English, Tamil, and Telugu with React, FastAPI, Python, and Docker.',
    tags: ['Hackathon', 'React', 'FastAPI', 'Docker'],
  },
  {
    id: 'hands-on-dev',
    phase: 'Full-Stack Practice',
    title: 'Hands-On Software Development',
    period: 'Continuous',
    status: 'ongoing',
    statusLabel: 'Ongoing',
    description:
      'Building real-world web and backend applications including Campus Navigator — strengthening system design, REST API craftsmanship, database modeling, and responsive frontend engineering.',
    tags: ['Backend APIs', 'Full-Stack', 'UI Engineering'],
  },
  {
    id: 'ai-backend-exploration',
    phase: 'Technical Depth',
    title: 'Exploring AI & Scalable Backend Technologies',
    period: 'Active Focus',
    status: 'ongoing',
    statusLabel: 'Ongoing',
    description:
      'Deepening expertise across Python ecosystems (FastAPI, Flask, Django), containerized services with Docker, real-time communication with Socket.IO, and practical AI-assisted application workflows.',
    tags: ['AI Applications', 'FastAPI', 'Docker'],
  },
  {
    id: 'open-source-future',
    phase: 'Next Horizon',
    title: 'Open-Source Contributions & Engineering Readiness',
    period: 'Upcoming Goal',
    status: 'future',
    statusLabel: 'Future Goal',
    description:
      'Preparing to contribute meaningfully to open-source repositories, collaborate with global engineering communities, and step into impactful software engineering internships and roles ahead of 2028 graduation.',
    tags: ['Open Source', 'Collaboration', 'Career 2028'],
  },
];

export const EDUCATION_MILESTONES = [
  {
    label: 'Degree Program',
    value: 'Bachelor of Engineering (B.E.)',
    sub: 'Computer Science and Engineering',
  },
  {
    label: 'Institution',
    value: 'Government Engineering College, Hassan',
    sub: 'Hassan, Karnataka',
  },
  {
    label: 'Affiliated University',
    value: 'Visvesvaraya Technological University',
    sub: 'VTU, Belagavi',
  },
  {
    label: 'Timeline & Standing',
    value: 'Expected Graduation: 2028',
    sub: 'Current CGPA: 7.7',
  },
];
