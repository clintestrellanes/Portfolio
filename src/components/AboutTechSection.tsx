import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { InfiniteSpiral } from './InfiniteSpiral';
import { TECH_ITEMS, LANGUAGE_ITEMS, TechLogo } from './TechLogos';
import { Mail, ArrowUpRight, ArrowDownRight, Copy, Check, Github, Linkedin, Facebook } from 'lucide-react';

import me from '../assets/clint.jpg';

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
    title: 'Creator & Solo Developer',
    org: 'FAINA — AI-Assisted Financial Tracker (Open Source)',
    detail: 'Zero-dependency Python/JS finance harness with 2-way Git sync',
  },
  {
    period: '2026',
    title: 'Faculty Evaluation Platform',
    org: 'Capstone Project (QUAMC)',
    detail: 'Lead & full-stack development (Symfony & React)',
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
    period: '2025 -\n2026',
    title: 'Cyber Defense Competitor',
    org: 'Army CDX TRON (2025) & DICT Hack4Gov (2026)',
    detail: 'Blue-team analysis & CTF challenges',
  },
];

interface SparkleParticle {
  id: number;
  text: string;
  x: number;
  y: number;
  rotate: number;
  scale: number;
}

const SPARKLE_GLYPHS = [
  '⋆˚☆',
  '˖°⋆',
  '｡°✮',
  '✮˖',
  '࣪⊹',
  '⋆.˚',
  '☆˖°',
  '⊹⋆',
  '⋆',
  '☆',
  '✮',
  '⊹',
];

export const AboutTechSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'education' | 'experience' | null>(null);
  const [sparkles, setSparkles] = useState<SparkleParticle[]>([]);
  const sparkleIdRef = useRef(0);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const email = 'clintjayestrellanes17@gmail.com';

  const triggerCoolStuffSparkles = () => {
    const count = 8;
    const batch: SparkleParticle[] = Array.from({ length: count }, (_, i) => {
      const baseAngle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.55;
      const distanceX = 34 + Math.random() * 58;
      const distanceY = 26 + Math.random() * 44;
      return {
        id: ++sparkleIdRef.current,
        text: SPARKLE_GLYPHS[Math.floor(Math.random() * SPARKLE_GLYPHS.length)],
        x: Math.cos(baseAngle) * distanceX,
        y: Math.sin(baseAngle) * distanceY - 12,
        rotate: Math.round((Math.random() - 0.5) * 34),
        scale: 0.85 + Math.random() * 0.45,
      };
    });

    const ids = new Set(batch.map((p) => p.id));
    setSparkles((prev) => [...prev, ...batch]);
    setTimeout(() => {
      setSparkles((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 950);
  };

  React.useEffect(() => {
    const handleResize = () => setIsCompact(window.innerWidth < 640);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(email).catch(() => {});
    }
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
                    className="w-full h-full object-cover object-[center_42%] filter grayscale contrast-125 hover:grayscale-0 hover:contrast-100 transition-[filter] duration-500 ease-out"
                  />
                </div>
              </div>

              <div className="sm:col-span-7 space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-neutral-700">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-950 font-display leading-[1.08] pb-1">
                  Clint Jay Estrellanes
                </h2>
                <p>
                  I transform ideas to reality. I explore, build, and utilize new technology to create systems effectively and efficiently that people use.
                </p>
                <p>
                  I&apos;ve led teams, worked with teams, and also worked alone.
                </p>
                <p>
                  I like to break things or break into things. For testing purposes only, of course.
                </p>
                <p className="leading-[2]">
                  Currently, I&apos;m diving deep with generative AI
                  <span
                    className="inline-flex items-center align-middle mx-2 -space-x-1.5 hover:space-x-0.5 transition-all duration-300"
                    aria-label="Gemini, Claude, DeepSeek, and Grok"
                  >
                    <span
                      title="Gemini"
                      className="relative z-[1] inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-[9px] bg-white text-neutral-950 border border-neutral-200/90 shadow-[0_3px_10px_rgba(0,0,0,0.09)] -rotate-[10deg] transition-transform duration-200 hover:-translate-y-1 hover:scale-110 hover:rotate-0 hover:z-20"
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-[18px] sm:h-[18px]" fill="currentColor" aria-hidden="true">
                        <path d="M12 1.5C12.35 7.45 16.55 11.65 22.5 12C16.55 12.35 12.35 16.55 12 22.5C11.65 16.55 7.45 12.35 1.5 12C7.45 11.65 11.65 7.45 12 1.5Z" />
                      </svg>
                    </span>
                    <span
                      title="Claude"
                      className="relative z-[2] inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-[9px] bg-white text-neutral-950 border border-neutral-200/90 shadow-[0_3px_10px_rgba(0,0,0,0.09)] rotate-[6deg] transition-transform duration-200 hover:-translate-y-1 hover:scale-110 hover:rotate-0 hover:z-20"
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-[18px] sm:h-[18px]" fill="none" stroke="currentColor" aria-hidden="true">
                        <circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none" />
                        <g strokeWidth="1.95" strokeLinecap="round">
                          <line x1="12" y1="2.4" x2="12" y2="8.8" />
                          <line x1="12" y1="15.2" x2="12" y2="21.6" />
                          <line x1="2.4" y1="12" x2="8.8" y2="12" />
                          <line x1="15.2" y1="12" x2="21.6" y2="12" />
                          <line x1="5.2" y1="5.2" x2="9.7" y2="9.7" />
                          <line x1="14.3" y1="14.3" x2="18.8" y2="18.8" />
                          <line x1="18.8" y1="5.2" x2="14.3" y2="9.7" />
                          <line x1="9.7" y1="14.3" x2="5.2" y2="18.8" />
                          <line x1="8.2" y1="3.4" x2="10.4" y2="8.6" />
                          <line x1="13.6" y1="15.4" x2="15.8" y2="20.6" />
                          <line x1="20.6" y1="8.2" x2="15.4" y2="10.4" />
                          <line x1="8.6" y1="13.6" x2="3.4" y2="15.8" />
                        </g>
                      </svg>
                    </span>
                    <span
                      title="DeepSeek"
                      className="relative z-[3] inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-[9px] bg-white text-neutral-950 border border-neutral-200/90 shadow-[0_3px_10px_rgba(0,0,0,0.09)] -rotate-[6deg] transition-transform duration-200 hover:-translate-y-1 hover:scale-110 hover:rotate-0 hover:z-20"
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-[18px] sm:h-[18px]" fill="currentColor" aria-hidden="true">
                        <path d="M19.9 8.1C18.5 8.2 17.3 9.1 16.9 10.4C16.7 10.9 16.3 11.4 15.8 11.7C14.7 8.4 12.1 6.3 8.9 6.3C5.3 6.3 2.5 9.1 2.5 12.8C2.5 16.4 5.4 18.8 9.6 18.8C13.5 18.8 16.5 16.7 17.6 13.7C18.6 13.9 19.7 13.7 20.6 13.1C21.2 12.7 21.5 12.1 21.4 11.5C20.5 11.7 19.6 11.5 19.1 11.1C20.1 10.4 20.7 9.3 20.6 8.3C20.6 8.1 20.2 8.0 19.9 8.1ZM7.4 12.5C6.8 12.5 6.3 12 6.3 11.4C6.3 10.8 6.8 10.3 7.4 10.3C8 10.3 8.5 10.8 8.5 11.4C8.5 12 8 12.5 7.4 12.5Z" />
                      </svg>
                    </span>
                    <span
                      title="Grok"
                      className="relative z-[4] inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-[9px] bg-white text-neutral-950 border border-neutral-200/90 shadow-[0_3px_10px_rgba(0,0,0,0.09)] rotate-[9deg] transition-transform duration-200 hover:-translate-y-1 hover:scale-110 hover:rotate-0 hover:z-20"
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4 sm:w-[18px] sm:h-[18px]" fill="none" stroke="currentColor" aria-hidden="true">
                        <path d="M17.8 8.2A7.3 7.3 0 1 0 19 14.1" strokeWidth="2.3" strokeLinecap="round" />
                        <path d="M4.5 19.5L19.5 4.5" strokeWidth="2.4" strokeLinecap="round" />
                        <path d="M15.4 13.2A3.9 3.9 0 0 1 9.8 15.1" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </span>
                  </span>
                  and building{' '}
                  <span className="relative inline-block mx-0.5 align-baseline">
                    <button
                      type="button"
                      onClick={triggerCoolStuffSparkles}
                      className="relative z-10 inline-block px-3 py-0.5 rounded-full border border-neutral-950 bg-white text-neutral-950 font-semibold leading-snug cursor-pointer transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:scale-[1.04] hover:bg-neutral-950 hover:text-white hover:shadow-[0_8px_18px_-6px_rgba(17,17,17,0.35)] active:translate-y-0 active:scale-[0.96]"
                    >
                      cool stuff
                    </button>
                    <AnimatePresence>
                      {sparkles.map((sparkle) => (
                        <motion.span
                          key={sparkle.id}
                          aria-hidden="true"
                          initial={{ opacity: 0, x: 0, y: 0, scale: 0.4, rotate: 0 }}
                          animate={{
                            opacity: [0, 1, 1, 0],
                            x: sparkle.x,
                            y: sparkle.y,
                            scale: [0.4, sparkle.scale, sparkle.scale * 0.9],
                            rotate: sparkle.rotate,
                          }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                          className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 whitespace-nowrap text-xs sm:text-sm text-neutral-900"
                        >
                          {sparkle.text}
                        </motion.span>
                      ))}
                    </AnimatePresence>
                  </span>{' '}
                  with it.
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
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <h3 className="text-xs sm:text-sm font-bold text-neutral-950 lowercase tracking-tight">
                frameworks &amp; tools
              </h3>
              <span className="text-[10px] font-mono text-neutral-400 tracking-tight select-none">
                drag to spin
              </span>
            </div>

            <div className="w-full relative h-[320px] sm:h-[380px] lg:h-[420px] flex items-center justify-center bg-transparent overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)]">
              <InfiniteSpiral
                items={spiralItems}
                speed={0.45}
                direction="up"
                animationMode="all"
                radius={isCompact ? 115 : 148}
                cardWidth={isCompact ? 56 : 70}
                cardHeight={isCompact ? 56 : 70}
                verticalSpacing={isCompact ? 46 : 56}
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
