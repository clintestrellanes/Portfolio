import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { InfiniteSpiral } from './InfiniteSpiral';
import { TECH_ITEMS, LANGUAGE_ITEMS, TechLogo } from './TechLogos';
import { Mail, ArrowUpRight, ArrowDownRight, Copy, Check, Github, Linkedin, Facebook } from 'lucide-react';

import me from '../assets/me.jpg';

interface TimelineEntry {
  period: string;
  title: string;
  org: string;
  detail: string;
}

const EDUCATION_ITEMS: TimelineEntry[] = [
  {
    period: '2023 -\nPRESENT',
    title: 'B.S. Information Technology',
    org: 'Negros Oriental State University (NORSU)',
    detail: 'DOST-SEI Scholar • 4th Year Senior',
  },
  {
    period: '2026',
    title: 'Big Data & AI Training',
    org: 'Silliman University - Hannam University / KOICA',
    detail: '120-hour specialized program',
  },
];

const EXPERIENCE_ITEMS: TimelineEntry[] = [
  {
    period: '2026 -\nTODAY',
    title: 'Frontend Developer',
    org: 'NORSU MIS & EDP Unit (SMS Enrollment System)',
    detail: 'Registration funnels, loadslip PDF pipelines (React, TS)',
  },
  {
    period: '2026',
    title: 'Lead Developer & Full Stack',
    org: 'NIEL — Agentic AI University Assistant',
    detail: 'LangGraph multi-agent RAG, FAISS search, Dijkstra map',
  },
  {
    period: '2024 -\nTODAY',
    title: 'CEO & Lead Developer',
    org: 'TaskBuddy (DICT PSC 9 Regional Finalist)',
    detail: 'Escrow micro-economy, student gig platform (FastAPI & React)',
  },
  {
    period: '2026',
    title: 'Faculty Evaluation Platform',
    org: 'Capstone Project (QUAMC)',
    detail: 'Full-stack development (Symfony & React)',
  },
  {
    period: '2025 -\n2026',
    title: 'Cyber Defense Competitor',
    org: 'Army CDX TRON (2025) & DICT Hack4Gov (2026)',
    detail: 'Blue-team analysis & CTF challenges',
  },
];

export const AboutTechSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'education' | 'experience' | null>(null);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const email = 'clintjayestrellanes17@gmail.com';

  React.useEffect(() => {
    const handleResize = () => setIsCompact(window.innerWidth < 640);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const toggleDropdown = (tab: 'education' | 'experience') => {
    setOpenDropdown((prev) => (prev === tab ? null : tab));
  };

  const spiralItems = useMemo(() => {
    return TECH_ITEMS.map((tech) => ({
      id: tech.id,
      name: tech.name,
      label: tech.name,
      category: tech.category,
      alt: `${tech.name} logo`,
      icon: (
        <span title={tech.name} className="inline-flex items-center justify-center">
          <TechLogo id={tech.id} size={isCompact ? 38 : 46} />
        </span>
      ),
    }));
  }, [isCompact]);

  const dropdownTabs: Array<{
    id: 'education' | 'experience';
    index: string;
    title: string;
    items: TimelineEntry[];
  }> = [
    { id: 'education', index: '01', title: 'education', items: EDUCATION_ITEMS },
    { id: 'experience', index: '02', title: 'experience', items: EXPERIENCE_ITEMS },
  ];

  return (
    <section
      id="about"
      className="relative w-full bg-white text-[#111111] px-4 sm:px-8 md:px-12 lg:px-16 py-16 sm:py-24 border-t border-neutral-200/80 select-text"
    >
      <div className="max-w-7xl mx-auto">
        {/* ROW 1: Photo, Bio & Contact/Profiles (Left) | Enlarged 3D Tech Stack (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Portrait + Bio, with Contact & Profiles directly below */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center">
              {/* Photo */}
              <div className="sm:col-span-5 max-w-[280px] sm:max-w-none mx-auto sm:mx-0 w-full">
                <div className="relative aspect-[4/5] rounded-xl sm:rounded-none overflow-hidden bg-neutral-950">
                  <img
                    src={me}
                    alt="Clint Jay Estrellanes"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter grayscale contrast-125 hover:grayscale-0 hover:contrast-100 transition-[filter] duration-500 ease-out"
                  />
                </div>
              </div>

              {/* Bio Paragraphs */}
              <div className="sm:col-span-7 space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-neutral-700">
                <p>
                  I&apos;m <strong className="font-bold text-neutral-950">Clint Jay Estrellanes</strong>, a Developer and a Tech Enthusiast. I transform ideas to reality. I explore, build, and utilize new technology to create systems effectively and efficiently.
                </p>
                <p>
                  I&apos;ve led teams, worked with teams, and also worked alone.
                </p>
                <p>
                  I like to break things or break into things. For testing purposes only, of course.
                </p>
                <p>
                  I love AI (supervised)
                </p>
              </div>
            </div>

            {/* Contact & Social Profiles (Below Picture & Body) */}
            <div className="mt-8 pt-6 border-t border-neutral-200/80 max-w-md space-y-3">
              <span className="block text-xs font-bold text-neutral-950 lowercase tracking-tight">
                contact &amp; profiles
              </span>

              {/* Email Address */}
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-neutral-900 shrink-0" />
                <a
                  href={`mailto:${email}`}
                  className="text-xs text-neutral-800 hover:text-black hover:underline underline-offset-2 break-all"
                >
                  {email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  title="Copy email"
                  className="p-1 text-neutral-400 hover:text-neutral-900 transition-colors cursor-pointer"
                >
                  {copiedEmail ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>

              {/* Social Profiles */}
              <div className="pt-1.5 flex flex-col gap-2">
                <a
                  href="https://github.com/clintestrellanes"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between text-xs text-neutral-700 hover:text-neutral-950 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Github className="w-3.5 h-3.5 text-neutral-900 shrink-0" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-400 group-hover:text-neutral-950 transition-colors" />
                </a>

                <a
                  href="https://www.linkedin.com/in/clint-jay-estrellanes-564957282/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between text-xs text-neutral-700 hover:text-neutral-950 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="w-3.5 h-3.5 text-neutral-900 shrink-0" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-400 group-hover:text-neutral-950 transition-colors" />
                </a>

                <a
                  href="https://www.facebook.com/clintjay.estrellanes.7/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-between text-xs text-neutral-700 hover:text-neutral-950 transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Facebook className="w-3.5 h-3.5 text-neutral-900 shrink-0" />
                    <span>Facebook</span>
                  </span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-400 group-hover:text-neutral-950 transition-colors" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Frameworks & Tools Spiral + Separated Languages Below */}
          <div className="lg:col-span-5 lg:pl-4 flex flex-col">
            <div className="mb-4">
              <h3 className="text-xs sm:text-sm font-bold text-neutral-950 lowercase tracking-tight">
                frameworks &amp; tools
              </h3>
            </div>

            <div className="w-full relative h-[320px] sm:h-[380px] lg:h-[420px] flex items-center justify-center bg-transparent overflow-hidden">
              <InfiniteSpiral
                items={spiralItems}
                speed={0.45}
                direction="up"
                animationMode="all"
                radius={isCompact ? 130 : 168}
                cardWidth={isCompact ? 60 : 74}
                cardHeight={isCompact ? 60 : 74}
                verticalSpacing={isCompact ? 48 : 58}
                cardsPerTurn={7}
                perspective={1000}
                pauseOnHover={true}
                className="h-full w-full"
              />
            </div>

            {/* Languages (Separated Below the Frameworks & Tools Stack) */}
            <div className="mt-6 pt-5 border-t border-neutral-200/80">
              <h3 className="text-xs sm:text-sm font-bold text-neutral-950 lowercase tracking-tight mb-3">
                languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {LANGUAGE_ITEMS.map((lang) => (
                  <span
                    key={lang.id}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-[#F4F3EF] text-neutral-800 select-none"
                  >
                    <TechLogo id={lang.id} size={15} className="shrink-0" />
                    <span>{lang.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ROW 2: Education & Experience Pressable Dropdown Tabs */}
        <div className="mt-14 sm:mt-20 border-t border-neutral-300">
          {dropdownTabs.map((tab) => {
            const isOpen = openDropdown === tab.id;
            return (
              <div key={tab.id} className="border-b border-neutral-300">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`about-tab-${tab.id}`}
                  onClick={() => toggleDropdown(tab.id)}
                  className="w-full py-6 sm:py-7 flex items-start justify-between gap-4 text-left cursor-pointer group"
                >
                  <div className="flex items-start">
                    <span className="text-[11px] font-mono text-neutral-300 pt-1.5 sm:pt-2 w-8 sm:w-10 shrink-0 select-none">
                      {tab.index}
                    </span>
                    <span className="text-2xl sm:text-3xl md:text-[34px] font-normal tracking-tight text-neutral-950 font-display leading-tight lowercase group-hover:text-neutral-600 transition-colors">
                      {tab.title}
                    </span>
                  </div>

                  <span
                    className="mt-1.5 text-neutral-900 group-hover:text-neutral-600 transition-colors shrink-0"
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.5]" />
                    ) : (
                      <ArrowDownRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.5]" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`about-tab-${tab.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pl-8 sm:pl-10 pb-7 sm:pb-9 pr-2 sm:pr-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                          {tab.items.map((item) => (
                            <div
                              key={`${tab.id}-${item.title}`}
                              className="grid grid-cols-[84px_1fr] sm:grid-cols-[100px_1fr] gap-x-4 items-start text-xs"
                            >
                              <span className="text-[10px] font-mono uppercase text-neutral-500 leading-tight pt-0.5 whitespace-pre-line">
                                {item.period}
                              </span>
                              <div className="space-y-0.5">
                                <h4 className="font-bold text-neutral-950 text-xs sm:text-[13px] leading-snug">
                                  {item.title}
                                </h4>
                                <p className="text-neutral-600 text-[11px] sm:text-xs">{item.org}</p>
                                <p className="text-neutral-500 text-[11px] sm:text-xs">{item.detail}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutTechSection;
