import { Instagram } from 'lucide-react';
import { NAV_ITEMS, INSTAGRAM_PROFILE } from '../data/portfolioData';
import { AvLogo } from './AvLogo';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-[#E50920]/30">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand & Tagline */}
          <div className="space-y-2">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-[#E50920] rounded"
            >
              <AvLogo size="sm" />
              <span className="font-display text-lg font-bold tracking-wider uppercase text-white">
                AZMEER <span className="text-[#E50920]">VERTEX</span>
              </span>
            </a>
            <p className="font-display text-xs tracking-[0.22em] uppercase text-zinc-400">
              &ldquo;INNOVATING BEYOND LIMITS.&rdquo;
            </p>
          </div>

          {/* Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className="text-sm text-zinc-400 hover:text-white transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Instagram Link */}
          <a
            href={INSTAGRAM_PROFILE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-white/[0.04] border border-[#E50920]/50 rounded-md hover:bg-[#E50920] transition-colors whitespace-nowrap"
          >
            <Instagram className="w-4 h-4" />
            <span>{INSTAGRAM_PROFILE.username}</span>
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>
            &copy; {currentYear} AZMEER VERTEX. All rights reserved.
          </p>
          <p>Azmeer AI · AI &amp; Software Developer Portfolio</p>
        </div>
      </div>
    </footer>
  );
}
