import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutTechSection } from './components/AboutTechSection';
import { ProjectsSection } from './components/ProjectsSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<'hero' | 'about' | 'projects' | 'contact'>('hero');
  const [isProjectsDarkTheme, setIsProjectsDarkTheme] = useState(false);

  // Scrollspy to update active section in navbar
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      const aboutElement = document.getElementById('about');
      const projectsElement = document.getElementById('projects');
      const contactElement = document.getElementById('contact');

      const aboutTop = aboutElement ? aboutElement.offsetTop - windowHeight * 0.4 : 600;
      const projectsTop = projectsElement ? projectsElement.offsetTop - windowHeight * 0.4 : 1400;
      const contactTop = contactElement ? contactElement.offsetTop - windowHeight * 0.45 : Infinity;
      const atBottom = scrollY + windowHeight >= document.documentElement.scrollHeight - 40;

      if (scrollY >= contactTop || atBottom) {
        setActiveSection('contact');
      } else if (scrollY >= projectsTop) {
        setActiveSection('projects');
      } else if (scrollY >= aboutTop) {
        setActiveSection('about');
      } else {
        setActiveSection('hero');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToAbout = () => {
    const aboutElement = document.getElementById('about');
    if (aboutElement) {
      aboutElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111] flex flex-col font-sans selection:bg-neutral-900 selection:text-white">
      <Navbar
        activeSection={activeSection}
        isDarkSurface={activeSection === 'projects' && isProjectsDarkTheme}
      />

      <main className="flex-1 w-full">
        <HeroSection onScrollToNext={handleScrollToAbout} />

        <AboutTechSection />

        <ProjectsSection onThemeDarkChange={setIsProjectsDarkTheme} />
      </main>

      <Footer />
    </div>
  );
}
