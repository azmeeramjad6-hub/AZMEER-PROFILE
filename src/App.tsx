import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { NAV_ITEMS } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';

const AboutSection = lazy(() =>
  import('./components/AboutSection').then((mod) => ({ default: mod.AboutSection }))
);
const SkillsSection = lazy(() =>
  import('./components/SkillsSection').then((mod) => ({ default: mod.SkillsSection }))
);
const ProjectsSection = lazy(() =>
  import('./components/ProjectsSection').then((mod) => ({ default: mod.ProjectsSection }))
);
const AiDevSection = lazy(() =>
  import('./components/AiDevSection').then((mod) => ({ default: mod.AiDevSection }))
);
const SocialSection = lazy(() =>
  import('./components/SocialSection').then((mod) => ({ default: mod.SocialSection }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((mod) => ({ default: mod.ContactSection }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((mod) => ({ default: mod.Footer }))
);
const BackToTop = lazy(() =>
  import('./components/BackToTop').then((mod) => ({ default: mod.BackToTop }))
);

function SectionFallback() {
  return (
    <div
      aria-hidden="true"
      className="min-h-[280px] bg-[#050505] border-t border-white/5"
    />
  );
}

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
    <LazyMotion features={domAnimation} strict>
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
            <Suspense fallback={<SectionFallback />}>
              <AboutSection onExploreSkills={() => scrollToSection('skills')} />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <SkillsSection />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <ProjectsSection />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <AiDevSection />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <SocialSection />
            </Suspense>
            <Suspense fallback={<SectionFallback />}>
              <ContactSection />
            </Suspense>
          </main>

          <Suspense fallback={null}>
            <Footer onNavigate={scrollToSection} />
            <BackToTop />
          </Suspense>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}
