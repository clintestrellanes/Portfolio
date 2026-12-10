import React from 'react';

export type FrameworkTechId =
  | 'react'
  | 'reactnative'
  | 'vite'
  | 'nodejs'
  | 'fastapi'
  | 'symfony'
  | 'httpie'
  | 'huggingface'
  | 'googlecloud'
  | 'railway'
  | 'render'
  | 'hostinger'
  | 'android'
  | 'linux'
  | 'windows'
  | 'mysql'
  | 'firebase'
  | 'docker'
  | 'git'
  | 'github';

export type LanguageTechId =
  | 'javascript'
  | 'typescript'
  | 'cpp'
  | 'java'
  | 'python'
  | 'csharp'
  | 'html'
  | 'css'
  | 'php'
  | 'sql';

export type TechId = FrameworkTechId | LanguageTechId;

export interface TechItem {
  id: TechId;
  name: string;
  category: string;
  color: string;
  bgLight: string;
  description: string;
  level: string;
}

/** Frameworks, platforms, databases, and developer tools shown in the 3D spiral */
export const TECH_ITEMS: TechItem[] = [
  {
    id: 'react',
    name: 'React',
    category: 'Web Frontend',
    color: '#087EA4',
    bgLight: 'bg-sky-50 text-sky-900 border-sky-200',
    description: 'Component lifecycles, custom hooks, and declarative state handling',
    level: 'Advanced Specialist',
  },
  {
    id: 'reactnative',
    name: 'React Native',
    category: 'Mobile Development',
    color: '#61DAFB',
    bgLight: 'bg-cyan-50 text-cyan-900 border-cyan-200',
    description: 'Cross-platform mobile apps, native device APIs, and responsive layouts',
    level: 'Production Ready',
  },
  {
    id: 'vite',
    name: 'Vite',
    category: 'Build Tool',
    color: '#646CFF',
    bgLight: 'bg-indigo-50 text-indigo-900 border-indigo-200',
    description: 'Fast ES module dev server and optimized production frontend bundling',
    level: 'Daily Driver',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'JavaScript Runtime',
    color: '#339933',
    bgLight: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    description: 'Server-side JavaScript runtime, build tooling, and backend services',
    level: 'Production Ready',
  },
  {
    id: 'symfony',
    name: 'Symfony',
    category: 'Backend Framework',
    color: '#000000',
    bgLight: 'bg-neutral-100 text-neutral-900 border-neutral-300',
    description: 'Enterprise PHP architecture, Doctrine ORM, and RESTful service layers',
    level: 'Proficient',
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    category: 'Backend Framework',
    color: '#009688',
    bgLight: 'bg-teal-50 text-teal-900 border-teal-200',
    description: 'High-performance ASGI endpoints, Pydantic validation, and OpenAPI specs',
    level: 'Production Ready',
  },
  {
    id: 'httpie',
    name: 'HTTPie',
    category: 'API Testing Client',
    color: '#73DC8C',
    bgLight: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    description: 'Modern HTTP API debugging, request inspection, and endpoint verification',
    level: 'Daily Driver',
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    category: 'AI & ML Ecosystem',
    color: '#FFD21E',
    bgLight: 'bg-yellow-50 text-yellow-900 border-yellow-200',
    description: 'Open-source embedding models, transformers, and RAG inference pipelines',
    level: 'Production Ready',
  },
  {
    id: 'googlecloud',
    name: 'Google Cloud',
    category: 'Cloud Platform',
    color: '#4285F4',
    bgLight: 'bg-blue-50 text-blue-900 border-blue-200',
    description: 'OAuth 2.0, cloud APIs, identity services, and scalable infrastructure',
    level: 'Production Ready',
  },
  {
    id: 'android',
    name: 'Android',
    category: 'Mobile Platform',
    color: '#3DDC84',
    bgLight: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    description: 'Android app builds, mobile testing, and native platform integration',
    level: 'Proficient',
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'Operating System',
    color: '#FCC624',
    bgLight: 'bg-amber-50 text-amber-900 border-amber-200',
    description: 'Daily development workstation, shell automation, and server administration',
    level: 'Daily Driver',
  },
  {
    id: 'windows',
    name: 'Windows',
    category: 'Operating System',
    color: '#00A4EF',
    bgLight: 'bg-sky-50 text-sky-900 border-sky-200',
    description: 'Cross-platform testing, enterprise deployment compatibility, and tooling',
    level: 'Proficient',
  },
  {
    id: 'railway',
    name: 'Railway',
    category: 'Cloud Deployment',
    color: '#0B0D0E',
    bgLight: 'bg-neutral-100 text-neutral-900 border-neutral-300',
    description: 'Containerized cloud deployments, managed services, and environment orchestration',
    level: 'Production Ready',
  },
  {
    id: 'render',
    name: 'Render',
    category: 'Cloud Hosting',
    color: '#000000',
    bgLight: 'bg-neutral-100 text-neutral-900 border-neutral-300',
    description: 'Managed web services, background workers, and continuous cloud deployments',
    level: 'Production Ready',
  },
  {
    id: 'hostinger',
    name: 'Hostinger',
    category: 'Web Hosting',
    color: '#673DE6',
    bgLight: 'bg-violet-50 text-violet-900 border-violet-200',
    description: 'Production PHP/SPA hosting, domain routing, SSL, and automated FTPS pipelines',
    level: 'Production Ready',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Relational Database',
    color: '#00758F',
    bgLight: 'bg-cyan-50 text-cyan-900 border-cyan-200',
    description: 'Relational schema design, transactions, indexing, and query optimization',
    level: 'Proficient',
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Cloud Services',
    color: '#FFCA28',
    bgLight: 'bg-yellow-50 text-yellow-900 border-yellow-200',
    description: 'FCM push notifications, real-time sync, and authentication services',
    level: 'Production Ready',
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'DevOps & Containers',
    color: '#2496ED',
    bgLight: 'bg-blue-50 text-blue-900 border-blue-200',
    description: 'Containerized environments, multi-stage builds, and compose orchestration',
    level: 'Production Ready',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Version Control',
    color: '#F05032',
    bgLight: 'bg-orange-50 text-orange-900 border-orange-200',
    description: 'Branch management, rebasing workflows, and version integrity',
    level: 'Expert',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'CI/CD & Collaboration',
    color: '#181717',
    bgLight: 'bg-neutral-100 text-neutral-900 border-neutral-300',
    description: 'PR workflows, GitHub Actions pipelines, and repository management',
    level: 'Daily Driver',
  },
];

/** Programming & markup languages displayed cleanly below the frameworks spiral */
export const LANGUAGE_ITEMS: TechItem[] = [
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Language',
    color: '#F7DF1E',
    bgLight: 'bg-yellow-50 text-yellow-900 border-yellow-200',
    description: 'Modern ES6+ client and server-side web engineering',
    level: 'Advanced',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Language',
    color: '#3178C6',
    bgLight: 'bg-blue-50 text-blue-900 border-blue-200',
    description: 'Static type checking, interfaces, and scalable application architecture',
    level: 'Advanced',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Language',
    color: '#00599C',
    bgLight: 'bg-blue-50 text-blue-900 border-blue-200',
    description: 'Systems fundamentals, data structures, and performance-critical algorithms',
    level: 'Proficient',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Language',
    color: '#EA2D2E',
    bgLight: 'bg-red-50 text-red-900 border-red-200',
    description: 'Object-oriented architecture and cross-platform software development',
    level: 'Proficient',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Language',
    color: '#3776AB',
    bgLight: 'bg-amber-50 text-amber-900 border-amber-200',
    description: 'Async API design, AI/RAG pipelines, data processing, and automation',
    level: 'Advanced',
  },
  {
    id: 'csharp',
    name: 'C#',
    category: 'Language',
    color: '#68217A',
    bgLight: 'bg-purple-50 text-purple-900 border-purple-200',
    description: 'Strongly typed object-oriented application and desktop/web development',
    level: 'Proficient',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Language',
    color: '#E34F26',
    bgLight: 'bg-orange-50 text-orange-900 border-orange-200',
    description: 'Semantic, accessible web markup and document structure',
    level: 'Advanced',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Language',
    color: '#1572B6',
    bgLight: 'bg-blue-50 text-blue-900 border-blue-200',
    description: 'Responsive layouts, custom animations, and modern design systems',
    level: 'Advanced',
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'Language',
    color: '#777BB4',
    bgLight: 'bg-indigo-50 text-indigo-900 border-indigo-200',
    description: 'Modern PHP 8.4+ backend APIs with Symfony and Laravel',
    level: 'Advanced',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Language',
    color: '#336791',
    bgLight: 'bg-sky-50 text-sky-900 border-sky-200',
    description: 'Relational querying, schema modeling, indexing, and data integrity',
    level: 'Advanced',
  },
];

interface TechLogoProps {
  id: TechId;
  size?: number;
  className?: string;
}

export const TechLogo: React.FC<TechLogoProps> = ({ id, size = 32, className = '' }) => {
  switch (id) {
    case 'javascript':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="24" height="24" rx="3" fill="#F7DF1E" />
          <path
            d="M11.7 16.95C11.7 18.88 10.57 19.76 8.92 19.76C7.43 19.76 6.57 18.99 6.13 18.06L7.64 17.15C7.93 17.67 8.2 18.11 8.84 18.11C9.45 18.11 9.84 17.87 9.84 16.93V10.6H11.7V16.95ZM16.46 19.76C14.74 19.76 13.63 18.94 13.09 17.87L14.6 17C15 17.65 15.52 18.13 16.43 18.13C17.2 18.13 17.69 17.75 17.69 17.22C17.69 16.59 17.19 16.36 16.35 15.99L15.89 15.79C14.56 15.22 13.68 14.51 13.68 13.01C13.68 11.63 14.73 10.58 16.38 10.58C17.55 10.58 18.39 10.99 19 12.06L17.57 12.98C17.26 12.42 16.92 12.2 16.38 12.2C15.84 12.2 15.5 12.54 15.5 12.98C15.5 13.53 15.84 13.75 16.63 14.09L17.09 14.29C18.66 14.96 19.55 15.65 19.55 17.19C19.55 18.85 18.24 19.76 16.46 19.76Z"
            fill="#111111"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect width="24" height="24" rx="3" fill="#3178C6" />
          <path
            d="M12.5 12.875V11.25H4.5V12.875H7.375V19.5H9.625V12.875H12.5ZM13.875 17.5C14.375 18.25 15.25 18.75 16.375 18.75C17.625 18.75 18.5 18.125 18.5 17.125C18.5 14.75 14.125 15.25 14.125 12.375C14.125 10.75 15.375 9.75 17.125 9.75C18.25 9.75 19.125 10.125 19.75 10.875L18.375 12.125C18 11.625 17.5 11.375 16.875 11.375C16 11.375 15.5 11.75 15.5 12.375C15.5 14.625 19.875 14.125 19.875 17C19.875 18.875 18.375 20.375 16.25 20.375C14.875 20.375 13.625 19.625 13 18.625L13.875 17.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'cpp':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" fill="#00599C" />
          <path d="M12 2L20.66 7V17L12 12V2Z" fill="#004482" opacity="0.5" />
          <path
            d="M12.2 15.1C11.4 15.7 10.4 16 9.3 16C6.9 16 5.2 14.3 5.2 12C5.2 9.7 6.9 8 9.3 8C10.4 8 11.4 8.3 12.2 8.9L11.1 10.3C10.6 9.9 10 9.7 9.4 9.7C8 9.7 7.1 10.7 7.1 12C7.1 13.3 8 14.3 9.4 14.3C10 14.3 10.6 14.1 11.1 13.7L12.2 15.1Z"
            fill="#FFFFFF"
          />
          <path d="M14.3 10.6H15.2V11.6H16.2V12.4H15.2V13.4H14.3V12.4H13.3V11.6H14.3V10.6Z" fill="#FFFFFF" />
          <path d="M17.8 10.6H18.7V11.6H19.7V12.4H18.7V13.4H17.8V12.4H16.8V11.6H17.8V10.6Z" fill="#FFFFFF" />
        </svg>
      );

    case 'java':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <path d="M9.5 4.2C9.5 4.2 11.4 5.5 9.6 7.4C8.2 8.8 9.2 9.9 9.2 9.9" stroke="#EA2D2E" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M13 3C13 3 15 4.6 13.2 6.8C11.7 8.5 12.8 9.8 12.8 9.8" stroke="#EA2D2E" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M6.5 11.5H15.5V14.8C15.5 16.9 13.8 18.5 11.7 18.5H10.3C8.2 18.5 6.5 16.9 6.5 14.8V11.5Z" fill="#5382A1" />
          <path d="M15.5 12.4H17.2C18.3 12.4 19 13.1 19 14.1C19 15.1 18.3 15.8 17.2 15.8H15.5" stroke="#5382A1" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M5.5 20.5C8.5 21.4 14 21.4 17 20.5" stroke="#EA2D2E" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <path
            d="M11.91 2C8.38 2 8.6 3.53 8.6 3.53V5.13H12.03V5.64H5.16S2 5.28 2 8.81C2 12.35 4.76 12.18 4.76 12.18H6.41V9.82C6.41 7.23 8.55 7.28 8.55 7.28H11.95S15.19 7.35 15.19 4.12C15.2 2 11.91 2 11.91 2ZM9.95 3.12C10.42 3.12 10.8 3.5 10.8 3.97C10.8 4.44 10.42 4.82 9.95 4.82C9.48 4.82 9.1 4.44 9.1 3.97C9.1 3.5 9.48 3.12 9.95 3.12Z"
            fill="#3776AB"
          />
          <path
            d="M12.09 22C15.62 22 15.4 20.47 15.4 20.47V18.87H11.97V18.36H18.84S22 18.72 22 15.19C22 11.65 19.24 11.82 19.24 11.82H17.59V14.18C17.59 16.77 15.45 16.72 15.45 16.72H12.05S8.81 16.65 8.81 19.88C8.8 22 12.09 22 12.09 22ZM14.05 20.88C13.58 20.88 13.2 20.5 13.2 20.03C13.2 19.56 13.58 19.18 14.05 19.18C14.52 19.18 14.9 19.56 14.9 20.03C14.9 20.5 14.52 20.88 14.05 20.88Z"
            fill="#FFD438"
          />
        </svg>
      );

    case 'csharp':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" fill="#68217A" />
          <path
            d="M12.3 15.1C11.5 15.7 10.5 16 9.4 16C7 16 5.3 14.3 5.3 12C5.3 9.7 7 8 9.4 8C10.5 8 11.5 8.3 12.3 8.9L11.2 10.3C10.7 9.9 10.1 9.7 9.5 9.7C8.1 9.7 7.2 10.7 7.2 12C7.2 13.3 8.1 14.3 9.5 14.3C10.1 14.3 10.7 14.1 11.2 13.7L12.3 15.1Z"
            fill="#FFFFFF"
          />
          <path d="M15.1 9.8L14.5 14.2M17.4 9.8L16.8 14.2M13.6 11.2H18.4M13.3 12.9H18.1" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'html':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <path d="M4 3L5.5 19.2L12 21L18.5 19.2L20 3H4Z" fill="#E34F26" />
          <path d="M12 4.5V19.6L17.2 18.2L18.4 4.5H12Z" fill="#EF652A" />
          <path
            d="M12 10.5H8.9L8.7 8.4H12V6.4H6.5L7.1 12.5H12V10.5ZM12 15.8L9.6 15.2L9.4 13.5H7.4L7.7 16.8L12 18V15.8ZM12 10.5V12.5H14.9L14.6 15.2L12 15.8V18L16.3 16.8L16.9 10.5H12ZM12 6.4V8.4H17.1L17.3 6.4H12Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <path d="M4 3L5.5 19.2L12 21L18.5 19.2L20 3H4Z" fill="#1572B6" />
          <path d="M12 4.5V19.6L17.2 18.2L18.4 4.5H12Z" fill="#33A9DC" />
          <path
            d="M12 10.5H8.6L8.8 12.5H12V10.5ZM12 6.4H6.7L6.9 8.4H12V6.4ZM12 15.8L9.6 15.2L9.4 13.5H7.4L7.7 16.8L12 18V15.8ZM16.9 6.4H12V8.4H14.9L14.7 10.5H12V12.5H14.5L14.3 15.2L12 15.8V18L16.3 16.8L16.9 6.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'php':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <ellipse cx="12" cy="12" rx="10.5" ry="6.5" fill="#777BB4" />
          <text
            x="12"
            y="14.6"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.4"
            fontWeight="800"
            fontStyle="italic"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            php
          </text>
        </svg>
      );

    case 'sql':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" fill="#336791" />
          <path d="M4.5 5.5V10.5C4.5 12.05 7.86 13.3 12 13.3C16.14 13.3 19.5 12.05 19.5 10.5V5.5C19.5 7.05 16.14 8.3 12 8.3C7.86 8.3 4.5 7.05 4.5 5.5Z" fill="#25547A" />
          <path d="M4.5 11.5V17.5C4.5 19.05 7.86 20.3 12 20.3C16.14 20.3 19.5 19.05 19.5 17.5V11.5C19.5 13.05 16.14 14.3 12 14.3C7.86 14.3 4.5 13.05 4.5 11.5Z" fill="#1D4463" />
          <text
            x="12"
            y="18.1"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="5.6"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            SQL
          </text>
        </svg>
      );

    case 'vite':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <path d="M21.2 4.8L12.55 20.4C12.31 20.84 11.69 20.84 11.45 20.4L2.8 4.8C2.53 4.32 2.94 3.74 3.48 3.84L11.88 5.34C11.96 5.35 12.04 5.35 12.12 5.34L20.52 3.84C21.06 3.74 21.47 4.32 21.2 4.8Z" fill="#646CFF" />
          <path d="M16.6 2.6L10.3 3.85C10.11 3.89 9.97 4.05 9.95 4.24L9.55 10.62C9.53 10.9 9.79 11.11 10.06 11.05L11.82 10.64C12.11 10.57 12.37 10.82 12.31 11.11L11.79 13.66C11.73 13.96 12.01 14.21 12.3 14.11L13.38 13.78C13.67 13.69 13.95 13.94 13.89 14.24L13.06 18.23C13.01 18.48 13.35 18.61 13.49 18.4L13.61 18.22L18.18 9.1C18.31 8.84 18.09 8.55 17.8 8.6L15.99 8.95C15.69 9.01 15.44 8.73 15.53 8.44L17.07 3.1C17.16 2.81 16.9 2.54 16.6 2.6Z" fill="#FFD62E" />
        </svg>
      );

    case 'nodejs':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <path d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z" fill="#339933" />
          <path d="M12 4.2L18.75 8.1V15.9L12 19.8L5.25 15.9V8.1L12 4.2Z" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.28" />
          <text
            x="12"
            y="14.6"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.4"
            fontWeight="800"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case 'googlecloud':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <path d="M15.1 9.15L17.6 6.65C16.15 5.35 14.22 4.55 12.1 4.55C8.55 4.55 5.55 6.85 4.48 10.05L7.65 12.5C8.2 10.25 10.0 8.55 12.1 8.55C13.25 8.55 14.3 8.78 15.1 9.15Z" fill="#EA4335" />
          <path d="M19.55 10.1C19.15 8.78 18.45 7.6 17.55 6.65L15.05 9.15C16.1 9.98 16.75 11.25 16.75 12.7V13.2H18.1C19.55 13.2 20.75 14.35 20.75 15.8C20.75 17.25 19.55 18.4 18.1 18.4H12.1V21.5H18.1C21.3 21.5 23.85 18.95 23.85 15.8C23.85 13.05 21.95 10.7 19.55 10.1Z" fill="#4285F4" />
          <path d="M7.65 18.4H12.1V21.5H7.65C5.9 21.5 4.35 20.72 3.3 19.5L5.8 17.0C6.25 17.85 6.9 18.4 7.65 18.4Z" fill="#34A853" />
          <path d="M7.65 12.5C6.15 12.5 4.95 13.7 4.95 15.2C4.95 15.9 5.25 16.52 5.8 17.0L3.3 19.5C2.0 18.3 1.2 16.65 1.2 14.8C1.2 11.95 3.25 9.6 6.0 9.15L7.65 12.5Z" fill="#FBBC05" />
        </svg>
      );

    case 'linux':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          {/* Tux penguin body */}
          <path d="M12 2.5C9.4 2.5 8 4.4 8 7.2C8 8.7 8.2 9.8 7.4 11.4C6.4 13.4 5.5 15.2 6.2 17.6C6.8 19.6 9.1 20.8 12 20.8C14.9 20.8 17.2 19.6 17.8 17.6C18.5 15.2 17.6 13.4 16.6 11.4C15.8 9.8 16 8.7 16 7.2C16 4.4 14.6 2.5 12 2.5Z" fill="#18181B" />
          {/* White belly */}
          <ellipse cx="12" cy="14.7" rx="3.9" ry="4.7" fill="#FFFFFF" />
          {/* Eyes */}
          <ellipse cx="10.4" cy="6.6" rx="1.15" ry="1.45" fill="#FFFFFF" />
          <ellipse cx="13.6" cy="6.6" rx="1.15" ry="1.45" fill="#FFFFFF" />
          <circle cx="10.7" cy="6.8" r="0.55" fill="#18181B" />
          <circle cx="13.3" cy="6.8" r="0.55" fill="#18181B" />
          {/* Yellow beak */}
          <path d="M10.2 8.7C11.1 8.1 12.9 8.1 13.8 8.7C13.3 9.7 12.6 10.2 12 10.2C11.4 10.2 10.7 9.7 10.2 8.7Z" fill="#FCC624" />
          {/* Yellow feet */}
          <ellipse cx="8.4" cy="20.4" rx="2.4" ry="1.2" fill="#FCC624" />
          <ellipse cx="15.6" cy="20.4" rx="2.4" ry="1.2" fill="#FCC624" />
        </svg>
      );

    case 'windows':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect x="3" y="3" width="8.3" height="8.3" rx="0.8" fill="#00A4EF" />
          <rect x="12.7" y="3" width="8.3" height="8.3" rx="0.8" fill="#00A4EF" />
          <rect x="3" y="12.7" width="8.3" height="8.3" rx="0.8" fill="#00A4EF" />
          <rect x="12.7" y="12.7" width="8.3" height="8.3" rx="0.8" fill="#00A4EF" />
        </svg>
      );

    case 'fastapi':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <circle cx="12" cy="12" r="10" fill="#009688" />
          <path d="M12.8 5L7 13.5H12L11.2 19L17 10.5H12L12.8 5Z" fill="#FFFFFF" />
        </svg>
      );

    case 'react':
      return (
        <svg width={size} height={size} viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <circle cx="0" cy="0" r="2.05" fill="#087EA4" />
          <g stroke="#087EA4" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );

    case 'reactnative':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect x="4.5" y="1.5" width="15" height="21" rx="3" fill="#0F172A" stroke="#61DAFB" strokeWidth="1.5" />
          <line x1="10" y1="3.8" x2="14" y2="3.8" stroke="#61DAFB" strokeWidth="1" strokeLinecap="round" opacity="0.85" />
          <circle cx="12" cy="11.8" r="1.15" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="0.85" fill="none">
            <ellipse cx="12" cy="11.8" rx="4.5" ry="1.7" />
            <ellipse cx="12" cy="11.8" rx="4.5" ry="1.7" transform="rotate(60 12 11.8)" />
            <ellipse cx="12" cy="11.8" rx="4.5" ry="1.7" transform="rotate(120 12 11.8)" />
          </g>
          <line x1="9.5" y1="19.8" x2="14.5" y2="19.8" stroke="#61DAFB" strokeWidth="1.2" strokeLinecap="round" opacity="0.85" />
        </svg>
      );

    case 'symfony':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <circle cx="12" cy="12" r="10" fill="#000000" />
          <path
            d="M14.6 8.5C13.8 7.8 12.5 7.6 11.3 7.9C9.4 8.4 8.2 10 8.4 11.7C8.6 13.3 9.9 14.3 11.5 14.6L12.3 14.8C13.4 15 14 15.6 13.9 16.4C13.8 17.3 12.8 17.8 11.6 17.6C10.5 17.4 9.7 16.7 9.4 15.9L7.8 16.6C8.3 18.2 9.7 19.3 11.4 19.5C13.6 19.8 15.3 18.6 15.5 16.6C15.7 14.7 14.5 13.7 12.8 13.4L12 13.2C11.1 13 10.3 12.6 10.2 11.8C10.1 11.1 10.7 10.4 11.7 10.2C12.6 10 13.3 10.3 13.8 10.8L14.6 8.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'httpie':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect x="2" y="2" width="20" height="20" rx="6" fill="#1C1E21" />
          <rect x="5.8" y="6.8" width="4.2" height="10.4" rx="2.1" fill="#73DC8C" />
          <rect x="14" y="6.8" width="4.2" height="10.4" rx="2.1" fill="#73DC8C" />
          <rect x="8.5" y="10.2" width="7" height="3.6" rx="1.8" fill="#73DC8C" />
        </svg>
      );

    case 'huggingface':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <circle cx="12" cy="11.5" r="8.5" fill="#FFD21E" />
          {/* Rosy cheeks */}
          <circle cx="7.4" cy="12.2" r="1.3" fill="#FF9D00" opacity="0.65" />
          <circle cx="16.6" cy="12.2" r="1.3" fill="#FF9D00" opacity="0.65" />
          {/* Eyes */}
          <circle cx="9.2" cy="10.2" r="1.1" fill="#1F2937" />
          <circle cx="14.8" cy="10.2" r="1.1" fill="#1F2937" />
          {/* Smile */}
          <path d="M8.8 13.3C9.6 14.9 10.7 15.6 12 15.6C13.3 15.6 14.4 14.9 15.2 13.3" stroke="#1F2937" strokeWidth="1.4" strokeLinecap="round" />
          {/* Iconic hugging hands */}
          <path
            d="M4.3 14.5C3.6 14.7 3.3 15.5 3.7 16.2L5.2 18.6C5.8 19.5 7 19.7 7.9 19.2L9.2 18.4C9.7 18.1 9.8 17.4 9.4 17L7.3 14.8C6.6 14.1 5.3 14.2 4.3 14.5Z"
            fill="#FFD21E"
            stroke="#D97706"
            strokeWidth="0.9"
          />
          <path
            d="M19.7 14.5C20.4 14.7 20.7 15.5 20.3 16.2L18.8 18.6C18.2 19.5 17 19.7 16.1 19.2L14.8 18.4C14.3 18.1 14.2 17.4 14.6 17L16.7 14.8C17.4 14.1 18.7 14.2 19.7 14.5Z"
            fill="#FFD21E"
            stroke="#D97706"
            strokeWidth="0.9"
          />
        </svg>
      );

    case 'railway':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <circle cx="12" cy="12" r="10" fill="#0B0D0E" />
          {/* Stylized Railway bullet train & twin rails */}
          <path
            d="M5.5 12.2H17.8C17.8 9.2 15.1 7.2 11.7 7.2C8.4 7.2 6.2 9.1 5.5 12.2Z"
            fill="#FFFFFF"
          />
          <path d="M9.8 9.2H14.5C15.1 9.2 15.5 9.6 15.5 10.1H9.8V9.2Z" fill="#0B0D0E" />
          <line x1="5.2" y1="14.3" x2="18.6" y2="14.3" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="6.6" y1="16.4" x2="17.4" y2="16.4" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'render':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#000000" />
          {/* Official Render geometric mark */}
          <path
            d="M15.8 6.5C13.7 6.5 12 8.2 12 10.3C12 12.4 10.3 14.1 8.2 14.1H6.5V17.5H12V14.1H15.8C17.1 14.1 18.2 13 18.2 11.7V8.9C18.2 7.6 17.1 6.5 15.8 6.5Z"
            fill="#FFFFFF"
          />
          <circle cx="8.8" cy="8.8" r="2.3" fill="#46E3B7" />
        </svg>
      );

    case 'hostinger':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          {/* Iconic Hostinger purple ribbon H */}
          <path
            d="M5 3.5V13.2L15.4 18.4V20.5L19 18.7V10.5L8.6 5.3V3.5H5Z"
            fill="#673DE6"
          />
          <path
            d="M15.4 3.5V10.2L19 12V5.3L15.4 3.5Z"
            fill="#673DE6"
          />
          <path
            d="M5 13.8V18.7L8.6 20.5V15.6L5 13.8Z"
            fill="#673DE6"
          />
        </svg>
      );

    case 'android':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          {/* Android antennae */}
          <line x1="8.3" y1="8.8" x2="6.4" y2="5.7" stroke="#3DDC84" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="15.7" y1="8.8" x2="17.6" y2="5.7" stroke="#3DDC84" strokeWidth="1.5" strokeLinecap="round" />
          {/* Android dome head */}
          <path d="M4.5 16.5C4.5 11.6 7.8 8.3 12 8.3C16.2 8.3 19.5 11.6 19.5 16.5H4.5Z" fill="#3DDC84" />
          {/* White eyes */}
          <circle cx="9.1" cy="13.2" r="1.05" fill="#FFFFFF" />
          <circle cx="14.9" cy="13.2" r="1.05" fill="#FFFFFF" />
        </svg>
      );

    case 'mysql':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <path d="M19.5 4.5C19.5 3.12 16.14 2 12 2C7.86 2 4.5 3.12 4.5 4.5V7C4.5 8.38 7.86 9.5 12 9.5C16.14 9.5 19.5 8.38 19.5 7V4.5Z" fill="#00758F" />
          <path d="M19.5 9.5C19.5 10.88 16.14 12 12 12C7.86 12 4.5 10.88 4.5 9.5V12C4.5 13.38 7.86 14.5 12 14.5C16.14 14.5 19.5 13.38 19.5 12V9.5Z" fill="#005A6F" />
          <path d="M19.5 14.5C19.5 15.88 16.14 17 12 17C7.86 17 4.5 15.88 4.5 14.5V17C4.5 18.38 7.86 19.5 12 19.5C16.14 19.5 19.5 18.38 19.5 17V14.5Z" fill="#F29111" />
        </svg>
      );

    case 'firebase':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <path d="M4.6 15.2L7.2 2.8C7.3 2.3 7.9 2.1 8.2 2.5L11.2 8.1L4.6 15.2Z" fill="#FFA000" />
          <path d="M13.2 8.9L11.9 6.2C11.7 5.8 11.1 5.8 10.9 6.2L4.6 15.2L13.2 8.9Z" fill="#F57C00" />
          <path d="M16.1 4.5C16.4 4.0 17.1 4.1 17.2 4.6L19.4 15.2L4.6 15.2L16.1 4.5Z" fill="#FFCA28" />
          <path d="M4.6 15.2L11.3 21.6C11.7 22.0 12.3 22.0 12.7 21.6L19.4 15.2H4.6Z" fill="#FFA000" />
        </svg>
      );

    case 'docker':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <path d="M2.5 13.5C2.5 17.5 5.5 20.5 11.5 20.5C18.5 20.5 21.5 16 21.5 12.5C20.5 12.5 19.5 13 18.5 13C17 13 16 11.8 16 11.8C16 11.8 14.5 13.5 12 13.5C8 13.5 6.5 13 2.5 13.5Z" fill="#2496ED" />
          <rect x="5.5" y="10.5" width="2" height="2" rx="0.3" fill="#2496ED" />
          <rect x="8" y="10.5" width="2" height="2" rx="0.3" fill="#2496ED" />
          <rect x="10.5" y="10.5" width="2" height="2" rx="0.3" fill="#2496ED" />
          <rect x="8" y="8" width="2" height="2" rx="0.3" fill="#2496ED" />
          <rect x="10.5" y="8" width="2" height="2" rx="0.3" fill="#2496ED" />
          <rect x="13" y="10.5" width="2" height="2" rx="0.3" fill="#2496ED" />
        </svg>
      );

    case 'git':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <path
            d="M21.62 10.95L13.05 2.38C12.55 1.88 11.73 1.88 11.23 2.38L9.42 4.19L11.72 6.49C12.24 6.32 12.85 6.44 13.26 6.85C13.88 7.47 13.88 8.47 13.27 9.09C12.86 9.5 12.27 9.63 11.75 9.47L9.48 11.74V16.03C9.79 16.19 10.06 16.44 10.24 16.76C10.74 17.63 10.44 18.75 9.57 19.25C8.7 19.75 7.58 19.45 7.08 18.58C6.58 17.71 6.88 16.59 7.75 16.09C8.08 15.9 8.46 15.82 8.84 15.87V11.66C8.46 11.71 8.08 11.63 7.75 11.44C6.88 10.94 6.58 9.82 7.08 8.95C7.38 8.43 7.88 8.1 8.42 8.02L6.14 5.74L2.38 9.5C1.88 10 1.88 10.82 2.38 11.32L10.95 19.89C11.45 20.39 12.27 20.39 12.77 19.89L21.62 11.04C22.12 10.54 22.12 9.72 21.62 9.22"
            fill="#F05032"
          />
        </svg>
      );

    case 'github':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017C2 16.446 4.843 20.198 8.805 21.52C9.305 21.611 9.487 21.303 9.487 21.036C9.487 20.797 9.479 20.165 9.474 19.324C6.692 19.932 6.105 17.973 6.105 17.973C5.651 16.815 5.001 16.505 5.001 16.505C4.094 15.88 5.07 15.892 5.07 15.892C6.074 15.962 6.602 16.93 6.602 16.93C7.493 18.47 8.938 18.026 9.508 17.768C9.6 17.118 9.858 16.674 10.144 16.422C7.923 16.168 5.589 15.304 5.589 11.451C5.589 10.354 5.978 9.456 6.619 8.751C6.516 8.497 6.175 7.472 6.717 6.091C6.717 6.091 7.556 5.82 9.467 7.124C10.264 6.901 11.115 6.789 11.961 6.785C12.806 6.789 13.658 6.901 14.457 7.124C16.366 5.82 17.203 6.091 17.203 6.091C17.747 7.472 17.406 8.497 17.303 8.751C17.947 9.456 18.332 10.354 18.332 11.451C18.332 15.315 15.993 16.165 13.766 16.414C14.124 16.724 14.444 17.336 14.444 18.272C14.444 19.617 14.432 20.702 14.432 21.036C14.432 21.306 14.611 21.618 15.12 21.517C19.08 20.194 21.92 16.444 21.92 12.017C21.92 6.484 17.442 2 12 2Z"
            fill="currentColor"
          />
        </svg>
      );

    default:
      return null;
  }
};
