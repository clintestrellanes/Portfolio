import quamcPreview from '../assets/images/quamc-preview.png';
import interNorsuPreview from '../assets/images/internorsu-preview.png';
import smsPreview from '../assets/images/sms-norsu-preview.png';
import norsuSurfersPoster from '../assets/images/norsu-surfers-poster.png';
import fainaPreview from '../assets/images/faina-preview.png';
import nielPreview from '../assets/images/niel-preview.png';
import toothaliePreview from '../assets/images/toothalie-preview.png';
import taskbuddyPoster from '../assets/images/TaskBuddy Pitch Deck.png';
import smsVideo from '../assets/videos/SMS.mp4';
import norsuSurfersVideo from '../assets/videos/NorsuSurfers.mp4';
import fainaVideo from '../assets/videos/FAINA.mp4';
import nielVideo from '../assets/videos/NIEL.mp4';
import toothalieVideo from '../assets/videos/Toothalie.mp4';

export interface ProjectTheme {
  bg: string;
  glow: string;
  isDark: boolean;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'Web App' | 'Solo Project' | 'AI / Data';
  role: string;
  isSolo?: boolean;
  year: string;
  shortDescription: string;
  fullDescription: string;
  liveUrl?: string;
  embeddable?: boolean;
  fallbackImage?: string;
  videoUrl?: string;
  githubUrl?: string;
  tags: string[];
  highlights: string[];
  metrics?: string;
  theme: ProjectTheme;
}

export const PROJECTS_DATA: Project[] = [
  {
    id: 'quamc-evaluation',
    title: 'QUAMC — Faculty Evaluation Platform',
    subtitle: 'University-wide anonymous faculty evaluation & reporting platform for NORSU',
    category: 'Web App',
    role: 'Lead & Full Stack Developer',
    year: '2026',
    shortDescription:
      'University-wide faculty evaluation platform built for NORSU, integrating with the existing student portal so students evaluate their instructors before viewing grades. Features strictly anonymous submission storage, Google OAuth sign-in, role-based dashboards, time-locked faculty analytics, and automated printable reports.',
    fullDescription:
      'Lead proponent and full-stack developer for NORSU\'s Student Management System Enabled Evaluation of Teaching Effectiveness (QUAMC SET Subsystem). Engineered with React 19, TypeScript, Tailwind CSS v4, TanStack Query, and a Symfony 8.1 / PHP 8.4 Doctrine API. Implements an in-memory grade gatekeeper middleware via a zero-touch SMS gateway, schema-level zero-traceability student anonymity with UUID v4 blind tokens, offline manual intake and officer reconciliation workflows, @norsu.edu.ph Google OAuth 2.0 SSO, statutory CMO No. 19 weighted scoring, time-locked faculty portals, and purpose-driven print-ready Annex C (IFER) reports.',
    liveUrl: 'https://quamc.norsu.online/login',
    embeddable: false,
    fallbackImage: quamcPreview,
    tags: ['React', 'TypeScript', 'Symfony', 'TanStack Query', 'Tailwind CSS', 'MySQL'],
    highlights: [
      'Zero-touch SMS API gateway with in-memory grade gatekeeping and schema-level anonymous evaluation storage.',
      'Multi-role web portal with @norsu.edu.ph Google OAuth SSO, offline intake reconciliation, and time-locked faculty views.',
      'Statutory CHED CMO No. 19 weighted scoring engine with print-ready Annex C (IFER) report generation.',
    ],
    metrics: 'Live University Evaluation Platform • CHED CMO No. 19, s. 2025',
    theme: {
      bg: '#E8F0FC',
      glow: 'rgba(194, 145, 44, 0.22)',
      isDark: false,
    },
  },
  {
    id: 'internorsu',
    title: 'interNORSU — Internship & OJT Tracker',
    subtitle: 'Multi-role QR attendance tracking & OJT lifecycle management for NORSU',
    category: 'Web App',
    role: 'Full Stack Developer',
    year: '2026',
    shortDescription:
      'Decoupled digital internship attendance and logbook platform for Negros Oriental State University featuring QR time-in/out scanning, DTR PDF/DOCX exports, bulk log imports, and multi-role workflows for students, companies, advisors, and admins.',
    fullDescription:
      'Contributed full-stack engineering across the decoupled React 19 + TypeScript SPA frontend and Laravel 12 REST API backend for NORSU\'s university-wide OJT tracking platform. Built student Daily Time Record (DTR) PDF/DOCX export pipelines with live preview, bulk missing-log attendance import with hour recalculation and schedule conflict handling, cross-database active assignment sorting, standalone admin onboarding flows, and multi-role dashboards serving interns, host companies, college advisors, and administrators.',
    liveUrl: 'https://intern.norsu.online/',
    embeddable: false,
    fallbackImage: interNorsuPreview,
    tags: ['React', 'TypeScript', 'Laravel', 'TanStack Query', 'Tailwind CSS', 'QR Attendance'],
    highlights: [
      'QR time-in/out scanning and multi-role workflows serving interns, host companies, advisors, and admins.',
      'Student DTR PDF/DOCX export pipelines with live preview and bulk missing-log attendance imports.',
      'Decoupled React 19 + TypeScript SPA frontend paired with a Laravel 12 REST API and schedule conflict handling.',
    ],
    metrics: 'Live University OJT Platform • Multi-Role QR Attendance',
    theme: {
      bg: '#063737',
      glow: 'rgba(20, 184, 166, 0.28)',
      isDark: true,
    },
  },
  {
    id: 'sms-norsu',
    title: 'Student Management System (SMS) NORSU',
    subtitle: 'Enterprise university student portal, enrollment & evaluation platform',
    category: 'Web App',
    role: 'Frontend Developer',
    year: '2026',
    shortDescription:
      'Engineered modular SMS NORSU web pipelines using React, TypeScript, and TanStack Query, featuring multi-step student registration funnels, dynamic loadslip viewers, and automated client-side PDF export.',
    fullDescription:
      'Served as Frontend Developer at the NORSU Management Information System (MIS) & Electronic Data Processing (EDP) Unit. Engineered modular client-side architectures including multi-step student registration funnels, dynamic loadslip viewers, resilient API proxy integrations, and automated client-side PDF/image export pipelines powered by TanStack Query caching.',
    liveUrl: 'https://sms.norsu.online/',
    embeddable: false,
    fallbackImage: smsPreview,
    videoUrl: smsVideo,
    tags: ['React', 'TypeScript', 'TanStack Query', 'Tailwind CSS', 'Docker', 'REST API'],
    highlights: [
      'Modular multi-step student registration funnels engineered for the NORSU MIS & EDP Unit.',
      'Dynamic loadslip viewers with automated client-side PDF and image export pipelines.',
      'Resilient API proxy integrations backed by TypeScript and TanStack Query client caching.',
    ],
    metrics: 'Live University-Wide Student Portal',
    theme: {
      bg: '#0D2E6B',
      glow: 'rgba(59, 130, 246, 0.30)',
      isDark: true,
    },
  },
  {
    id: 'norsu-surfers',
    title: 'NORSU Surfers — Retro Arcade Web Game',
    subtitle: 'Open-source retro arcade runner exhibited at CASICAS 2024',
    category: 'Solo Project',
    role: 'Solo Developer & Creator',
    isSolo: true,
    year: '2024',
    shortDescription:
      'Open-source browser arcade game built and exhibited for the CASICAS Game Showcase, featuring CRT scanline aesthetics, multi-lane obstacle dodging, active power-ups, and campus phrase-collection gameplay.',
    fullDescription:
      'Developed as Solo Developer in 2024 upon invitation to exhibit at the university showcase "CASICAS". Built with pure vanilla JavaScript (ES6+) and custom CSS CRT scanline effects, featuring multi-velocity obstacle spawning with lane warning indicators, real-time AABB collision detection, Speed & Immunity power-ups, HTML5 audio, and a collectible campus phrase mechanic ("I LOVE NEGROS ORIENTAL STATE UNIVERSITY").',
    liveUrl: 'https://clintestrellanes.github.io/Norsu_Surfers/',
    embeddable: true,
    fallbackImage: norsuSurfersPoster,
    videoUrl: norsuSurfersVideo,
    githubUrl: 'https://github.com/clintestrellanes/Norsu_Surfers',
    tags: ['JavaScript (ES6+)', 'Game Loop', 'CSS3 CRT Shaders', 'AABB Collision', 'HTML5 Audio'],
    highlights: [
      'Pure vanilla ES6+ game loop with multi-velocity obstacle spawning and real-time AABB collision detection.',
      'Retro CSS3 CRT scanline aesthetics, lane warning indicators, HTML5 audio, and Speed & Immunity power-ups.',
      'Open-source solo project exhibited by invitation at CASICAS 2024 with a collectible campus phrase mechanic.',
    ],
    metrics: 'Open Source • Invited Exhibitor @ CASICAS 2024',
    theme: {
      bg: '#0D2B1B',
      glow: 'rgba(52, 211, 153, 0.28)',
      isDark: true,
    },
  },
  {
    id: 'faina-financial-tracker',
    title: 'FAINA — AI-Assisted Financial Tracker',
    subtitle: 'Zero-dependency, local-first personal finance harness with 2-way Git sync',
    category: 'AI / Data',
    role: 'Solo Developer & Creator',
    isSolo: true,
    year: '2026',
    shortDescription:
      'Zero-dependency, local-first personal financial tracker and AI-agent harness built with pure Python 3 stdlib and a dark editorial web + terminal UI. Separates open-source app code from a private Git data vault with Quick List AI digestion and conflict-free 2-way semantic sync across PC and Android Termux.',
    fullDescription:
      'Created FAINA as a zero-dependency, local-first financial right hand and AI-agent harness engineered with pure Python 3 standard library and a responsive vanilla HTML/CSS/JS dark editorial dashboard plus colored ANSI terminal UI. Implements a decoupled Public App + Private Git data vault architecture with pre-commit leak guards, a Quick Expense List with pinned AI context for LLM agent digestion, an immutable NDJSON CRDT audit trail with 1-click restore, Google Sheets–compatible 7-column CSV import/export, and a conflict-free 3-way semantic JSON sync engine across desktop Linux/macOS and Android Termux.',
    fallbackImage: fainaPreview,
    videoUrl: fainaVideo,
    githubUrl: 'https://github.com/clintestrellanes/faina',
    tags: ['Python 3 Stdlib', 'Vanilla JS', 'AI Agent Harness', '2-Way Git Sync', 'Local-First', 'CLI / Termux'],
    highlights: [
      'Zero external dependencies or build steps: pure Python 3 stdlib backend, responsive dark editorial web dashboard, and adaptive ANSI terminal UI.',
      'Decoupled Public App + Private Git data vault with UUID 3-way semantic JSON merge, soft-delete tombstones, and immutable CRDT audit logging.',
      'AI-ready Quick Expense List with pinned context so coding agents (Antigravity, Claude Code) digest raw phone notes directly into the 7-column ledger.',
    ],
    metrics: 'Open Source • Zero Dependencies • PC & Android Termux',
    theme: {
      bg: '#0B0C10',
      glow: 'rgba(132, 125, 255, 0.34)',
      isDark: true,
    },
  },
  {
    id: 'niel-agentic-rag',
    title: 'NIEL — Agentic AI University Assistant',
    subtitle: 'Stateful multi-agent RAG & campus navigation system for NORSU',
    category: 'AI / Data',
    role: 'Lead Developer & Full Stack Developer',
    year: '2026',
    shortDescription:
      'Domain-specific agentic RAG university assistant for Negros Oriental State University built with LangGraph workflows, FAISS semantic search, and NetworkX campus pathfinding.',
    fullDescription:
      'Served as Lead Developer and Full Stack Developer, steering system architecture from research to implementation. Built around a stateful graph execution model using LangGraph and FastAPI, integrating unified intent routing, hallucination-evaluating critic loops, NetworkX Dijkstra campus navigation, academic schedule synthesis, and privacy-guarded MySQL telemetry.',
    fallbackImage: nielPreview,
    videoUrl: nielVideo,
    tags: ['LangGraph', 'FastAPI', 'FAISS', 'Python', 'React', 'NetworkX'],
    highlights: [
      'Stateful multi-agent LangGraph execution with unified intent routing and hallucination-evaluating critic loops.',
      'Domain-specific FAISS semantic retrieval paired with NetworkX Dijkstra shortest-path campus navigation.',
      'Full-stack FastAPI and React platform with academic schedule synthesis and privacy-guarded MySQL telemetry.',
    ],
    metrics: 'Multi-Agent RAG • FAISS Semantic Search',
    theme: {
      bg: '#E5E3DC',
      glow: 'rgba(148, 178, 206, 0.42)',
      isDark: false,
    },
  },
  {
    id: 'toothalie-clinic-suite',
    title: 'Toothalie Dental Clinic System',
    subtitle: 'Full-cycle clinic management with live queueing & push sync',
    category: 'Solo Project',
    role: 'Solo Full Stack Developer',
    isSolo: true,
    year: '2025',
    shortDescription:
      'End-to-end dental clinic management system featuring real-time appointment booking, doctor queues, digital dental charting, and cross-platform push notifications via WebSockets and Firebase.',
    fullDescription:
      'Sole developer architecting cross-platform clinic operations with a React web management suite and React Native mobile clients, backed by a Symfony REST API, real-time doctor queue streaming via WebSockets, Firebase Cloud Messaging notifications, and automated SMS appointment reminders.',
    fallbackImage: toothaliePreview,
    videoUrl: toothalieVideo,
    tags: ['React', 'React Native', 'Symfony', 'WebSockets', 'Firebase', 'MySQL'],
    highlights: [
      'Cross-platform clinic operations spanning a React web management suite and React Native mobile clients.',
      'Real-time appointment booking, live doctor queue streaming over WebSockets, and digital dental charting.',
      'Symfony REST API backend integrated with Firebase Cloud Messaging push alerts and automated SMS reminders.',
    ],
    metrics: 'Cross-Platform Web & Mobile • Real-time Sync',
    theme: {
      bg: '#E1ECFF',
      glow: 'rgba(59, 130, 246, 0.22)',
      isDark: false,
    },
  },
  {
    id: 'taskbuddy-marketplace',
    title: 'TaskBuddy — Micro-Tasking Platform',
    subtitle: 'DICT PSC 9 Regional Finalist • Campus gig marketplace (On Hold)',
    category: 'Web App',
    role: 'CEO & Lead Developer',
    year: '2025',
    shortDescription:
      'Spearheaded TaskBuddy to eliminate student gig scams and payment ghosting through milestone escrow protection. Selected as Top 25 Regional Finalist out of 146 entries in DICT PSC 9 (Region VII).',
    fullDescription:
      'Served as CEO and Lead Developer, conceiving the product vision, technical architecture, and business execution to address payment ghosting and informal gig fraud affecting university students. Led full-stack engineering with Python/FastAPI and React, establishing a protected campus micro-economy with milestone escrow holds, role-based access control (RBAC), and verified student profiles. Selected into the Top 25 Regional Finalists out of 146 competing entries from 23 universities at the DICT Philippine Startup Challenge 9 (Central Visayas) and 2025 Visayas Startup Awards Finalist.',
    fallbackImage: taskbuddyPoster,
    tags: ['FastAPI', 'React', 'Tailwind CSS', 'MySQL', 'JWT Auth', 'On Hold'],
    highlights: [
      'Built to eliminate student gig scams and payment ghosting through milestone escrow protection.',
      'Full-stack Python/FastAPI and React architecture with RBAC, JWT auth, and verified student profiles.',
      'Top 25 Regional Finalist out of 146 entries (23 universities) at DICT PSC 9 and 2025 Visayas Startup Awards Finalist.',
    ],
    metrics: 'Top 25 of 146 in DICT PSC 9 (Region VII)',
    theme: {
      bg: '#12245C',
      glow: 'rgba(20, 184, 166, 0.30)',
      isDark: true,
    },
  },
];
