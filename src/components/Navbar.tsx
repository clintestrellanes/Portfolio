import React, { useState, useEffect } from 'react';

interface NavbarProps {
  activeSection: 'hero' | 'about' | 'projects' | 'contact';
  isDarkSurface?: boolean;
}

const NAV_ITEMS: Array<{ id: 'hero' | 'about' | 'projects' | 'contact'; label: string }> = [
  { id: 'hero', label: 'Intro' },
  { id: 'about', label: 'About & Tech' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact Me' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, isDarkSurface = false }) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const isDarkMode = activeSection === 'contact' || isDarkSurface;

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollToSection = (id: 'hero' | 'about' | 'projects' | 'contact') => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        isDarkMode
          ? 'bg-[#111111]/80 backdrop-blur-md border-b border-white/10 py-2.5 sm:py-3.5'
          : scrolled
            ? 'bg-white/90 backdrop-blur-md border-b border-neutral-200/80 shadow-xs py-2.5 sm:py-3.5'
            : 'bg-transparent py-3 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-8 md:px-12 flex items-center justify-center">
        {/* Section Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className={`flex flex-wrap items-center justify-center gap-1 sm:gap-2 text-[11px] sm:text-xs font-medium transition-colors duration-300 ${
            isDarkMode ? 'text-neutral-400' : 'text-neutral-600'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? 'location' : undefined}
                onClick={() => scrollToSection(item.id)}
                className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                  isDarkMode
                    ? isActive
                      ? 'bg-white text-neutral-950 font-bold'
                      : 'hover:text-white hover:bg-white/10'
                    : isActive
                      ? 'bg-neutral-100 text-neutral-950 font-bold'
                      : 'hover:text-neutral-950 hover:bg-neutral-100/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Subtle Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] transition-opacity duration-300 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          style={{ transform: `scaleX(${scrollProgress})`, transformOrigin: 'left center' }}
          className={`h-full w-full transition-colors duration-500 ${
            isDarkMode ? 'bg-white/65' : 'bg-neutral-950/70'
          }`}
        />
      </div>
    </header>
  );
};

export default Navbar;
