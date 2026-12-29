import { Instagram, ExternalLink } from 'lucide-react';
import { INSTAGRAM_PROFILE } from '../data/portfolioData';

export function SocialSection() {
  return (
    <section
      id="social"
      aria-labelledby="social-heading"
      className="relative py-20 lg:py-24 bg-[#050505] border-t border-white/5"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="mb-10">
          <div className="flex items-center gap-4">
            <h2
              id="social-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
            >
              Connect &amp; <span className="text-[#E50920]">Socials</span>
            </h2>
            <div aria-hidden="true" className="flex items-center gap-1.5">
              <span className="w-1.5 h-5 bg-[#E50920] -skew-x-[24deg]" />
              <span className="w-1.5 h-5 bg-[#E50920]/70 -skew-x-[24deg]" />
              <span className="w-1.5 h-5 bg-[#8B0000] -skew-x-[24deg]" />
            </div>
          </div>
          <p className="mt-2 text-sm sm:text-base text-zinc-400 max-w-2xl">
            Follow my journey, coding updates, and latest projects on Instagram.
          </p>
        </div>

        {/* Featured Actual Instagram Card */}
        <div className="max-w-2xl chamfer-card glass-panel-crimson p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-[0_0_40px_rgba(229,9,32,0.16)]">
          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#E50920] to-[#8B0000] flex items-center justify-center shrink-0 shadow-[0_0_24px_rgba(229,9,32,0.45)]">
              <Instagram className="w-7 h-7 text-white" />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-display text-2xl font-bold text-white">
                  Instagram
                </h3>
                <span aria-hidden="true" className="text-zinc-600">
                  ·
                </span>
                <span className="text-xs font-mono text-[#ff5c6c]">
                  Verified Profile
                </span>
              </div>
              <p className="mt-1 font-mono text-base text-zinc-200">
                {INSTAGRAM_PROFILE.username}
              </p>
              <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed max-w-md">
                Follow updates, coding progress, and behind-the-scenes work on
                Instagram.
              </p>
            </div>
          </div>

          <a
            href={INSTAGRAM_PROFILE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#E50920] to-[#B00618] rounded-md shadow-[0_0_22px_rgba(229,9,32,0.4)] hover:brightness-110 transition-all duration-200 whitespace-nowrap shrink-0"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow Me</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
