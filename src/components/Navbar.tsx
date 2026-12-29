import { useState, useEffect } from 'react';
import {
  Home,
  User,
  Code2,
  FolderKanban,
  Cpu,
  Mail,
  Send,
  Menu,
  X,
} from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';
import { AvLogo } from './AvLogo';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_ICONS: Record<string, typeof Home> = {
  home: Home,
  about: User,
  skills: Code2,
  projects: FolderKanban,
  'ai-dev': Cpu,
  contact: Mail,
};

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#050505]/92 backdrop-blur-md border-b border-[#E50920]/30 shadow-[0_8px_32px_rgba(0,0,0,0.75)]'
          : 'bg-[#050505]/70 backdrop-blur-sm border-b border-white/10'
      }`}
    >
      {/* Subtle geometric crimson bottom edge accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-[#E50920]/70 via-white/15 to-[#E50920]/70"
      />

      <div className="mx-auto flex h-16 md:h-[72px] max-w-[1440px] items-center justify-between gap-4 lg:gap-8 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Brand Title */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E50920] rounded"
          aria-label="AZMEER VERTEX Home"
        >
          <AvLogo size="sm" />
          <span className="font-display text-base sm:text-lg font-bold tracking-wider uppercase whitespace-nowrap">
            <span className="text-white">AZMEER</span>{' '}
            <span className="text-[#E50920]">VERTEX</span>
          </span>
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-2 xl:gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = NAV_ICONS[item.id] ?? Home;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex items-center gap-2 px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 rounded-md transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920] ${
                  isActive
                    ? 'text-white bg-[#E50920]/14 border border-[#E50920]/75 shadow-[0_0_16px_rgba(229,9,32,0.28)]'
                    : 'text-zinc-300 border border-transparent hover:text-white hover:border-white/15 hover:bg-white/[0.04]'
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 transition-colors ${
                    isActive
                      ? 'text-[#E50920]'
                      : 'text-zinc-400 group-hover:text-[#E50920]'
                  }`}
                />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-medium text-white bg-[#12080a]/90 border border-[#E50920]/70 rounded-full hover:bg-[#E50920] hover:border-[#E50920] hover:shadow-[0_0_20px_rgba(229,9,32,0.5)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920]"
          >
            <Send className="w-3.5 h-3.5 text-[#E50920] group-hover:text-white" />
            <span>Let&apos;s Connect</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center w-11 h-11 rounded-md border border-white/15 bg-white/[0.04] text-zinc-200 hover:text-white hover:border-[#E50920]/60 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E50920]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-[#E50920]/30 bg-[#08080a]/98 backdrop-blur-xl px-4 py-4 space-y-1.5"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = NAV_ICONS[item.id] ?? Home;
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`flex items-center gap-3 px-3.5 py-3 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-[#E50920]/15 text-white border border-[#E50920]/60'
                      : 'text-zinc-300 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-[#E50920]' : 'text-zinc-400'
                    }`}
                  />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#E50920] rounded-md hover:bg-[#c8071b] transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Let&apos;s Connect</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
