import { useState } from 'react';
import { m } from 'motion/react';
import { Rocket, Code2, ArrowDown, Laptop } from 'lucide-react';

interface HeroSectionProps {
  onExploreWork: () => void;
  onLearnMore: () => void;
}

const HERO_LAPTOP_SRC = '/src/assets/images/hero_crimson_laptop_1796290378329.jpg';

export function HeroSection({ onExploreWork, onLearnMore }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      aria-label="Hero Introduction"
      className="relative min-h-[calc(100vh-20px)] pt-24 pb-12 lg:pt-28 lg:pb-16 flex items-center overflow-hidden bg-[#050505]"
    >
      {/* Atmospheric Dark Tech Environment & Vertical Crimson Beams */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Left-center subtle crimson radial ambient glow */}
        <div className="absolute -left-24 top-1/3 w-[480px] h-[480px] rounded-full bg-[#8B0000]/20 blur-[140px]" />
        {/* Right-side laptop crimson floor reflection glow */}
        <div className="absolute right-[8%] top-1/2 -translate-y-1/2 w-[560px] h-[420px] rounded-full bg-[#E50920]/18 blur-[150px]" />
        {/* Subtle vertical light columns inspired by reference */}
        <div className="hidden md:block absolute left-[48%] top-0 h-full w-24 bg-gradient-to-b from-[#E50920]/12 via-[#E50920]/5 to-transparent blur-2xl" />
        <div className="hidden lg:block absolute right-[18%] top-0 h-full w-16 bg-gradient-to-b from-[#E50920]/15 via-transparent to-[#8B0000]/10 blur-xl" />
        {/* Fine architectural grid floor fade */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
          {/* LEFT COLUMN: Identity, Typography, CTAs */}
          <m.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Glowing Tagline Badge + Diagonal Slash Accents */}
            <div className="flex items-center gap-3">
              <div className="chamfer-sm inline-flex items-center gap-2.5 px-4 py-2 bg-[#16080a]/90 border border-[#E50920]/60 shadow-[0_0_24px_rgba(229,9,32,0.28)]">
                <Rocket className="w-4 h-4 text-[#E50920] shrink-0" />
                <span className="text-xs sm:text-sm font-medium tracking-wide text-zinc-100">
                  Innovating Beyond Limits.
                </span>
              </div>
              <div aria-hidden="true" className="flex items-center gap-1.5">
                <span className="inline-block w-1.5 h-5 bg-[#E50920] -skew-x-[24deg]" />
                <span className="inline-block w-1.5 h-5 bg-[#8B0000] -skew-x-[24deg]" />
              </div>
            </div>

            {/* Main Display Heading */}
            <div className="space-y-1">
              <h1 className="font-display font-bold uppercase tracking-[0.04em] leading-[0.94] select-none">
                <span className="block text-[clamp(3rem,6vw,5.25rem)] italic text-metallic-silver">
                  AZMEER
                </span>
                <span className="relative block text-[clamp(3rem,6vw,5.25rem)] italic text-metallic-crimson">
                  VERTEX
                  {/* Subtle horizontal crimson lens streak matching reference */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-1 left-0 w-3/4 h-[2px] bg-gradient-to-r from-[#E50920] via-[#ff5c6c] to-transparent opacity-80 blur-[0.5px]"
                  />
                </span>
              </h1>
            </div>

            {/* Professional Title Flanked by Tapered Metallic Lines */}
            <div className="flex items-center gap-3 max-w-md pt-1">
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-400/70 to-zinc-200"
              />
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rotate-45 bg-[#E50920] shrink-0"
              />
              <p className="font-display text-sm sm:text-base md:text-lg font-semibold tracking-[0.12em] text-zinc-100 whitespace-nowrap">
                AI &amp; Software Developer
              </p>
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rotate-45 bg-[#E50920] shrink-0"
              />
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-gradient-to-l from-transparent via-zinc-400/70 to-zinc-200"
              />
            </div>

            {/* Description */}
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-zinc-300">
              Building smart solutions, creating powerful experiences and pushing
              the limits of technology.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-[#E50920] to-[#B00618] border border-[#ff4d5e]/60 rounded-md shadow-[0_0_26px_rgba(229,9,32,0.45)] hover:shadow-[0_0_34px_rgba(229,9,32,0.72)] hover:brightness-110 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920]"
              >
                <Code2 className="w-4 h-4" />
                <span>Explore My Work</span>
              </button>

              <button
                type="button"
                onClick={onLearnMore}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm sm:text-base font-medium text-zinc-200 bg-white/[0.04] border border-white/15 rounded-md hover:text-white hover:border-[#E50920]/60 hover:bg-[#E50920]/10 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920]"
              >
                <ArrowDown className="w-4 h-4 text-[#E50920]" />
                <span>Learn More</span>
              </button>
            </div>
          </m.div>

          {/* RIGHT COLUMN: Photorealistic Crimson Laptop + Vertical Slogan */}
          <m.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-[680px]">
              {/* Subtle angular crimson frame corners */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-2xl border border-[#E50920]/20"
              />

              <div className="relative overflow-hidden rounded-xl bg-[#050505]">
                {!imgError ? (
                  <img
                    src={HERO_LAPTOP_SRC}
                    alt="Futuristic matte-black developer laptop illuminated with crimson red neon lighting and an AV monogram on the screen"
                    width={1376}
                    height={768}
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-auto aspect-video object-cover object-center brightness-105 contrast-105"
                  />
                ) : (
                  <div className="aspect-video w-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#140709] via-[#050505] to-[#0a0a0c] border border-[#E50920]/30 p-8 text-center">
                    <Laptop className="w-12 h-12 text-[#E50920]" />
                    <p className="font-display text-lg font-semibold text-white">
                      AZMEER VERTEX Workstation
                    </p>
                    <p className="text-sm text-zinc-400">
                      AI &amp; Software Development Environment
                    </p>
                  </div>
                )}

                {/* Edge blend scrims so the laptop image melts smoothly into #050505 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]/90 opacity-85"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/70 opacity-80"
                />
              </div>

              {/* Minimal Vertical Slogan on Right Edge (Matching Reference) */}
              <div
                aria-label="Code, Create, Innovate"
                className="hidden sm:flex items-center gap-3 absolute right-2 md:-right-2 top-1/2 -translate-y-1/2 z-20"
              >
                <div className="flex flex-col items-end gap-2 font-display text-xs md:text-sm font-semibold tracking-[0.28em] text-zinc-300/90 uppercase select-none">
                  <span>CODE</span>
                  <span>CREATE</span>
                  <span className="text-white">INNOVATE</span>
                </div>
                <div className="w-[3px] h-24 rounded-full bg-gradient-to-b from-[#E50920] via-[#E50920] to-[#8B0000] shadow-[0_0_14px_rgba(229,9,32,0.8)]" />
              </div>
            </div>
          </m.div>
        </div>

        {/* Mobile/XS Vertical Slogan Compact Row */}
        <div className="sm:hidden mt-6 flex items-center justify-center gap-3 text-xs font-display tracking-[0.25em] text-zinc-400 uppercase">
          <span>CODE</span>
          <span className="text-[#E50920]" aria-hidden="true">/</span>
          <span>CREATE</span>
          <span className="text-[#E50920]" aria-hidden="true">/</span>
          <span className="text-white">INNOVATE</span>
        </div>
      </div>

      {/* Bottom Angular Divider Strip matching Reference Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E50920]/45 to-transparent"
      />
    </section>
  );
}
