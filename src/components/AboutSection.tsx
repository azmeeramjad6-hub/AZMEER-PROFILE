import { m } from 'motion/react';
import { ArrowRight, Compass, Layers, Sparkles } from 'lucide-react';
import { AvLogo } from './AvLogo';

interface AboutSectionProps {
  onExploreSkills: () => void;
}

const CORE_FOCUS = [
  {
    icon: Sparkles,
    title: 'Applied AI Curiosity',
    detail: 'Studying how intelligent models elevate everyday software tools.',
  },
  {
    icon: Layers,
    title: 'Clean Foundations',
    detail: 'Practicing readable, modular code across web and backend systems.',
  },
  {
    icon: Compass,
    title: 'Continuous Growth',
    detail: 'Building step by step through hands-on experimentation and iteration.',
  },
];

export function AboutSection({ onExploreSkills }: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 lg:py-24 bg-[#050505] border-t border-white/5"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Chamfered AV Brand Emblem Showcase (matching reference bottom-left) */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[340px] aspect-square chamfer-card glass-panel-crimson flex items-center justify-center p-8 shadow-[0_0_50px_rgba(139,0,0,0.22)]">
              {/* Subtle geometric circuit corner accents */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-[#E50920]/20 chamfer-sm"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-40 h-40 rounded-full bg-[#E50920]/20 blur-[55px]"
              />

              <div className="relative z-10 flex flex-col items-center gap-4">
                <AvLogo size="lg" />
                <div className="text-center">
                  <p className="font-display text-xs tracking-[0.28em] uppercase text-zinc-400">
                    Identity Emblem
                  </p>
                  <p className="font-display text-sm font-semibold tracking-[0.18em] uppercase text-white mt-0.5">
                    AZMEER <span className="text-[#E50920]">VERTEX</span>
                  </p>
                </div>
              </div>
            </div>
          </m.div>

          {/* RIGHT: About Me Narrative */}
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 space-y-6"
          >
            <div className="flex items-center gap-4">
              <h2
                id="about-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              >
                About <span className="text-[#E50920]">Me</span>
              </h2>
              <div aria-hidden="true" className="flex items-center gap-1.5">
                <span className="w-1.5 h-5 bg-[#E50920] -skew-x-[24deg]" />
                <span className="w-1.5 h-5 bg-[#E50920]/70 -skew-x-[24deg]" />
                <span className="w-1.5 h-5 bg-[#8B0000] -skew-x-[24deg]" />
              </div>
            </div>

            <p className="text-lg sm:text-xl leading-relaxed text-zinc-200 max-w-3xl">
              I am Azmeer, an aspiring AI &amp; Software Developer passionate
              about technology, programming and building innovative digital
              solutions.
            </p>
            <p className="text-sm sm:text-base text-zinc-400 max-w-3xl">
              Publishing projects and technical work online as{' '}
              <span className="text-zinc-200 font-medium">Azmeer Vertex</span>{' '}
              and <span className="text-zinc-200 font-medium">Azmeer AI</span>{' '}
              (<span className="font-mono text-[#ff5c6c]">#AzmeerAI</span>).
            </p>

            {/* Honest Engineering Pillars — zero fabricated credentials */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {CORE_FOCUS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="glass-panel rounded-lg p-5 border border-white/10 hover:border-[#E50920]/45 transition-colors duration-200"
                  >
                    <Icon className="w-5 h-5 text-[#E50920] mb-3" />
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onExploreSkills}
                className="inline-flex items-center gap-2.5 px-5 py-2.5 text-sm font-semibold text-white bg-[#14090b] border border-[#E50920]/65 rounded-md hover:bg-[#E50920] hover:shadow-[0_0_22px_rgba(229,9,32,0.45)] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920]"
              >
                <span>Know More</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
