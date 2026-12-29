import { useState, useEffect, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { NAV_ITEMS } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AiDevSection } from './components/AiDevSection';
import { SocialSection } from './components/SocialSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
    }
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 140;
      let current = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050505] text-white flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#E50920] focus:text-white focus:rounded-md"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

        <main id="main-content" className="flex-1">
          <HeroSection
            onExploreWork={() => scrollToSection('projects')}
            onLearnMore={() => scrollToSection('about')}
          />
          <AboutSection onExploreSkills={() => scrollToSection('skills')} />
          <SkillsSection />
          <ProjectsSection />
          <AiDevSection />
          <SocialSection />
          <ContactSection />
        </main>

        <Footer onNavigate={scrollToSection} />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
