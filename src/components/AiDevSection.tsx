import { useState } from 'react';
import { m } from 'motion/react';
import {
  Bot,
  Cpu,
  Globe,
  Workflow,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { AI_DEV_PILLARS } from '../data/portfolioData';

const PILLAR_ICONS: Record<string, typeof Bot> = {
  'ai-apps': Bot,
  'intelligent-software': Cpu,
  'web-development': Globe,
  automation: Workflow,
  'digital-solutions': Sparkles,
};

const AI_VISUAL_SRC = '/src/assets/images/ai_dev_neural_core_1796290380921.jpg';

export function AiDevSection() {
  const [selectedId, setSelectedId] = useState(AI_DEV_PILLARS[0].id);
  const [imgError, setImgError] = useState(false);

  const activePillar =
    AI_DEV_PILLARS.find((item) => item.id === selectedId) ?? AI_DEV_PILLARS[0];

  return (
    <section
      id="ai-dev"
      aria-labelledby="ai-dev-heading"
      className="relative py-20 lg:py-24 bg-[#070709] border-t border-white/5"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Heading */}
        <div className="mb-10">
          <div className="flex items-center gap-4">
            <h2
              id="ai-dev-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
            >
              AI &amp; <span className="text-[#E50920]">Development</span>
            </h2>
            <div aria-hidden="true" className="flex items-center gap-1.5">
              <span className="w-1.5 h-5 bg-[#E50920] -skew-x-[24deg]" />
              <span className="w-1.5 h-5 bg-[#E50920]/70 -skew-x-[24deg]" />
              <span className="w-1.5 h-5 bg-[#8B0000] -skew-x-[24deg]" />
            </div>
          </div>
          <p className="mt-2 text-sm sm:text-base text-zinc-400 max-w-2xl">
            Areas of interest where software craft meets practical artificial
            intelligence, automation, and modern web engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive Focus Areas */}
          <div className="lg:col-span-6 space-y-3">
            {AI_DEV_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] ?? Cpu;
              const isActive = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setSelectedId(pillar.id)}
                  aria-pressed={isActive}
                  className={`w-full text-left p-4 sm:p-5 rounded-lg border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E50920] ${
                    isActive
                      ? 'bg-[#17080b] border-[#E50920] shadow-[0_0_24px_rgba(229,9,32,0.22)]'
                      : 'glass-panel border-white/10 hover:border-[#E50920]/45'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-md flex items-center justify-center shrink-0 border ${
                        isActive
                          ? 'bg-[#E50920]/20 border-[#E50920]/70 text-[#ff4d5e]'
                          : 'bg-white/[0.04] border-white/10 text-zinc-300'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-zinc-400 leading-relaxed">
                        {pillar.summary}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Futuristic Hardware & AI Visual + Active Focus Breakdown */}
          <m.div
            key={activePillar.id}
            initial={{ opacity: 0.7 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-6 chamfer-card glass-panel-crimson overflow-hidden flex flex-col justify-between"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#050505]">
              {!imgError ? (
                <img
                  src={AI_VISUAL_SRC}
                  alt="Futuristic dark computing architecture illuminated by crimson fiber-optic circuit pathways"
                  width={1376}
                  height={768}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#19070a] via-[#070709] to-[#050505] p-8">
                  <Cpu className="w-12 h-12 text-[#E50920]" />
                  <p className="font-display text-lg font-semibold text-white">
                    {activePillar.title}
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0d080a] via-[#0d080a]/30 to-transparent"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-center">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-[#ff5c6c]">
                  Focus Area
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1">
                  {activePillar.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">
                  {activePillar.details}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="text-xs uppercase tracking-wider text-zinc-400 mb-3">
                  Key Themes
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {activePillar.focusPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-xs sm:text-sm text-zinc-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E50920] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
