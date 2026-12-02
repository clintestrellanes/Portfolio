import React, { useState } from 'react';
import { ArrowUp, Check, Copy, Facebook, Github, Linkedin, Mail, MapPin } from 'lucide-react';

const EMAIL = 'clintjayestrellanes17@gmail.com';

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
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <footer className="w-full bg-[#111111] text-white px-4 sm:px-8 md:px-12 lg:px-16 py-14 sm:py-16 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-neutral-800/90">
          {/* Identity & Bio */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-display">
              Clint Jay C. Estrellanes
            </h3>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-md">
              Full Stack Web Developer
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-neutral-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
                <span>Dumaguete City, Philippines</span>
              </span>
            </div>
          </div>

          {/* Section Navigation */}
          <div className="md:col-span-3 space-y-3">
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

          {/* Contact & Social Profiles */}
          <div className="md:col-span-4 space-y-4">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-neutral-500">
              Contact &amp; Profiles
            </span>

            <div className="flex items-center gap-2">
              <a
                href={`mailto:${EMAIL}`}
                className="flex-1 min-w-0 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-200 text-xs font-mono hover:text-white hover:border-neutral-600 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 shrink-0 text-neutral-400" />
                <span className="truncate">{EMAIL}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                title={copiedEmail ? 'Copied email' : 'Copy email address'}
                aria-label={copiedEmail ? 'Copied email' : 'Copy email address'}
                className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-600 transition-colors cursor-pointer shrink-0"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {SOCIAL_LINKS.map(({ label, url, icon: Icon }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 hover:text-white hover:border-neutral-600 transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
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
