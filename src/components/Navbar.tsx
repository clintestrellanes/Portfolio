import React, { useState, useEffect } from 'react';

interface NavbarProps {
  activeSection: 'hero' | 'about' | 'projects' | 'contact';
}

const NAV_ITEMS: Array<{ id: 'hero' | 'about' | 'projects' | 'contact'; label: string }> = [
  { id: 'hero', label: 'Intro' },
  { id: 'about', label: 'About & Tech' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact Me' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const isDarkMode = activeSection === 'contact';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: 'hero' | 'about' | 'projects' | 'contact') => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isDarkMode
          ? 'bg-[#111111]/85 backdrop-blur-md border-b border-neutral-800/80 py-2.5 sm:py-3.5'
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
    </header>
  );
};

export default Navbar;
