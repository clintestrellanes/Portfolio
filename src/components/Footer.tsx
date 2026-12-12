import React, { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Facebook, Github, Linkedin, Mail, MapPin } from 'lucide-react';

const EMAIL = 'clintjayestrellanes17@gmail.com';

const FEATURED_LINKS = [
  { label: 'QUAMC', url: 'https://quamc.norsu.online/login' },
  { label: 'interNORSU', url: 'https://intern.norsu.online/' },
  { label: 'NORSU SMS', url: 'https://sms.norsu.online/' },
  { label: 'FAINA (GitHub)', url: 'https://github.com/clintestrellanes/faina' },
];

const SOCIAL_LINKS = [
  { label: 'GitHub', url: 'https://github.com/clintestrellanes', icon: Github },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/clint-jay-estrellanes-564957282/', icon: Linkedin },
  { label: 'Facebook', url: 'https://www.facebook.com/clintjay.estrellanes.7/', icon: Facebook },
];

export const Footer: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(EMAIL).catch(() => {});
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <footer
      id="contact"
      className="relative w-full min-h-[100dvh] bg-[#111111] text-white px-4 sm:px-8 md:px-12 lg:px-16 pt-24 sm:pt-28 pb-10 sm:pb-12 border-t border-neutral-800 flex flex-col justify-between"
    >
      <div className="w-full max-w-7xl mx-auto flex-1 flex flex-col justify-between">
        {/* Main Full-Page Contact Hero */}
        <div className="my-auto py-8 sm:py-12">
          <span className="block text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500">
            Contact Me
          </span>

          <h2 className="mt-4 text-4xl xs:text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white font-display leading-[1.05] max-w-4xl text-balance">
            Let&apos;s build something great together.
          </h2>

          {/* Prominent Direct Email & Copy Control */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex items-center gap-2.5 text-base sm:text-xl md:text-2xl font-medium text-neutral-200 hover:text-white border-b border-neutral-700 hover:border-white pb-1.5 transition-colors break-all"
            >
              <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-400 group-hover:text-white transition-colors shrink-0" />
              <span>{EMAIL}</span>
              <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              title={copiedEmail ? 'Copied email' : 'Copy email address'}
              aria-label={copiedEmail ? 'Copied email' : 'Copy email address'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-neutral-900 border border-neutral-800 text-xs font-mono text-neutral-300 hover:text-white hover:border-neutral-600 transition-colors cursor-pointer shrink-0"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Structured Info Columns */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mt-14 sm:mt-16 pt-10 border-t border-neutral-800/90">
            {/* Identity, Location & Availability */}
            <div className="md:col-span-4 space-y-3">
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-display">
                Clint Jay C. Estrellanes
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
                Full Stack Web Developer &amp; AI Systems Builder
              </p>
              <div className="flex flex-col gap-2 pt-1 text-xs text-neutral-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                  <span>Dumaguete City, Philippines</span>
                </span>
                <span className="inline-flex items-center gap-2 text-neutral-300">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                  </span>
                  <span>Open to opportunities &amp; collaborations</span>
                </span>
              </div>
            </div>

            {/* Section Navigation */}
            <div className="md:col-span-2 space-y-3">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                Navigation
              </span>
              <ul className="space-y-2 text-sm text-neutral-300">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('hero')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Intro
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('about')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    About &amp; Tech
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('projects')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Projects
                  </button>
                </li>
              </ul>
            </div>

            {/* Featured Projects */}
            <div className="md:col-span-3 space-y-3">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                Featured Work
              </span>
              <ul className="space-y-2 text-sm text-neutral-300">
                {FEATURED_LINKS.map((item) => (
                  <li key={item.url}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 hover:text-white transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Profiles */}
            <div className="md:col-span-3 space-y-3">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500">
                Profiles
              </span>
              <div className="flex flex-col gap-2.5 max-w-xs">
                {SOCIAL_LINKS.map(({ label, url, icon: Icon }) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-2 border-b border-neutral-800/80 text-sm text-neutral-300 hover:text-white hover:border-neutral-600 transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-neutral-400 group-hover:text-white transition-colors" />
                      <span>{label}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-6 sm:pt-8 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="font-mono text-center sm:text-left">
            © 2026 Clint Jay C. Estrellanes. All rights reserved.
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-neutral-950 text-xs font-semibold hover:bg-neutral-200 transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
