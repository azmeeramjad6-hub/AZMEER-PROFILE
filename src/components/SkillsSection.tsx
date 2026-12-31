import { useState, useEffect } from 'react';
import { m } from 'motion/react';
import {
  Terminal,
  Braces,
  LayoutTemplate,
  BrainCircuit,
  Globe,
  Code2,
  Database,
  Pencil,
  Check,
  RotateCcw,
} from 'lucide-react';
import {
  INITIAL_SKILLS,
  type LearningStage,
  type SkillItem,
} from '../data/portfolioData';
import { inspectInputPayload } from '../utils/securityFirewall';

const STORAGE_KEY = 'azmeer_vertex_skills_v1';

const SKILL_ICONS: Record<string, typeof Terminal> = {
  python: Terminal,
  javascript: Braces,
  'html-css': LayoutTemplate,
  'artificial-intelligence': BrainCircuit,
  'web-development': Globe,
  'software-development': Code2,
  'database-development': Database,
};

const LEARNING_STAGES: LearningStage[] = [
  'Exploring',
  'Practicing',
  'Building Projects',
];

function sanitizeSkillField(value: unknown, fallback: string, maxLen: number): string {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.replace(/[\u0000-\u001F\u007F]/g, '').trim();
  return cleaned ? cleaned.slice(0, maxLen) : fallback;
}

function sanitizeStoredSkills(raw: unknown): SkillItem[] {
  if (!Array.isArray(raw) || raw.length !== INITIAL_SKILLS.length) {
    return INITIAL_SKILLS;
  }

  return INITIAL_SKILLS.map((template, idx) => {
    const candidate = raw[idx] as Partial<SkillItem> | null;
    if (!candidate || typeof candidate !== 'object' || candidate.id !== template.id) {
      return template;
    }

    const stage = LEARNING_STAGES.includes(candidate.stage as LearningStage)
      ? (candidate.stage as LearningStage)
      : template.stage;

    return {
      ...template,
      stage,
      focus: sanitizeSkillField(candidate.focus, template.focus, 180),
      notes: sanitizeSkillField(candidate.notes, template.notes, 500),
    };
  });
}

export function SkillsSection() {
  const [skills, setSkills] = useState<SkillItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return sanitizeStoredSkills(JSON.parse(saved));
      }
    } catch {
      // Fallback to initial skills
    }
    return INITIAL_SKILLS;
  });

  const [selectedId, setSelectedId] = useState<string>(INITIAL_SKILLS[0].id);
  const [isEditing, setIsEditing] = useState(false);
  const [editError, setEditError] = useState('');
  const [draftStage, setDraftStage] = useState<LearningStage>(INITIAL_SKILLS[0].stage);
  const [draftFocus, setDraftFocus] = useState(INITIAL_SKILLS[0].focus);
  const [draftNotes, setDraftNotes] = useState(INITIAL_SKILLS[0].notes);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(skills));
    } catch {
      // Ignore storage quota errors
    }
  }, [skills]);

  const selectedSkill =
    skills.find((item) => item.id === selectedId) ?? skills[0];

  const handleSelectSkill = (skill: SkillItem) => {
    setSelectedId(skill.id);
    setDraftStage(skill.stage);
    setDraftFocus(skill.focus);
    setDraftNotes(skill.notes);
    setEditError('');
    setIsEditing(false);
  };

  const handleSaveEdit = () => {
    const safeStage = LEARNING_STAGES.includes(draftStage)
      ? draftStage
      : selectedSkill.stage;

    const focusCheck = inspectInputPayload(draftFocus);
    const notesCheck = inspectInputPayload(draftNotes);
    if (!focusCheck.allowed || !notesCheck.allowed) {
      setEditError(
        focusCheck.reason ??
          notesCheck.reason ??
          'Unsafe characters are not allowed.'
      );
      return;
    }

    setSkills((prev) =>
      prev.map((item) =>
        item.id === selectedSkill.id
          ? {
              ...item,
              stage: safeStage,
              focus: sanitizeSkillField(draftFocus, item.focus, 180),
              notes: sanitizeSkillField(draftNotes, item.notes, 500),
            }
          : item
      )
    );
    setEditError('');
    setIsEditing(false);
  };

  const handleResetDefaults = () => {
    setSkills(INITIAL_SKILLS);
    const matched =
      INITIAL_SKILLS.find((item) => item.id === selectedId) ?? INITIAL_SKILLS[0];
    setDraftStage(matched.stage);
    setDraftFocus(matched.focus);
    setDraftNotes(matched.notes);
    setEditError('');
    setIsEditing(false);
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-20 lg:py-24 bg-[#070709] border-t border-white/5"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-4">
              <h2
                id="skills-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              >
                My <span className="text-[#E50920]">Skills</span>
              </h2>
              <div aria-hidden="true" className="flex items-center gap-1.5">
                <span className="w-1.5 h-5 bg-[#E50920] -skew-x-[24deg]" />
                <span className="w-1.5 h-5 bg-[#E50920]/70 -skew-x-[24deg]" />
                <span className="w-1.5 h-5 bg-[#8B0000] -skew-x-[24deg]" />
              </div>
            </div>
            <p className="mt-2 text-sm sm:text-base text-zinc-400 max-w-2xl">
              Core technologies and disciplines I am actively learning and
              applying. Select any skill card to view or update learning notes as
              my experience grows.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetDefaults}
            className="self-start md:self-auto inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-zinc-300 bg-white/[0.04] border border-white/10 rounded-md hover:text-white hover:border-[#E50920]/50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#E50920]" />
            <span>Reset Notes</span>
          </button>
        </div>

        {/* Interactive Skills Grid + Focus Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 7 Interactive Skill Cards */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
            {skills.map((skill, index) => {
              const Icon = SKILL_ICONS[skill.id] ?? Code2;
              const isSelected = skill.id === selectedSkill.id;

              return (
                <m.button
                  key={skill.id}
                  type="button"
                  onClick={() => handleSelectSkill(skill)}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  aria-pressed={isSelected}
                  className={`group chamfer-sm text-left p-5 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E50920] ${
                    isSelected
                      ? 'bg-[#19090c] border border-[#E50920] shadow-[0_0_24px_rgba(229,9,32,0.28)]'
                      : 'glass-panel border border-white/10 hover:border-[#E50920]/55 hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex flex-col items-center text-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center border transition-colors ${
                        isSelected
                          ? 'bg-[#E50920]/20 border-[#E50920]/70 text-[#ff4d5e]'
                          : 'bg-white/[0.04] border-white/10 text-zinc-200 group-hover:text-[#E50920] group-hover:border-[#E50920]/40'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-sm sm:text-base font-semibold text-white">
                        {skill.name}
                      </h3>
                      <p className="text-xs text-zinc-400">{skill.stage}</p>
                    </div>
                  </div>
                </m.button>
              );
            })}
          </div>

          {/* Selected Skill Details & Editable Progress Panel */}
          <div className="lg:col-span-4 chamfer-card glass-panel-crimson p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-zinc-400">
                  {selectedSkill.category}
                  <span aria-hidden="true" className="mx-1.5">
                    ·
                  </span>
                  <span className="text-[#ff5c6c]">{selectedSkill.stage}</span>
                </p>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  {selectedSkill.name}
                </h3>
              </div>

              {!isEditing ? (
                <button
                  type="button"
                  onClick={() => {
                    setDraftStage(selectedSkill.stage);
                    setDraftFocus(selectedSkill.focus);
                    setDraftNotes(selectedSkill.notes);
                    setEditError('');
                    setIsEditing(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-white/[0.06] border border-white/15 rounded-md hover:border-[#E50920]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5 text-[#E50920]" />
                  <span>Edit Skill</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSaveEdit}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#E50920] rounded-md hover:bg-[#c8071b] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Save</span>
                </button>
              )}
            </div>

            {!isEditing ? (
              <div className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-400">
                    Current Focus
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-100 leading-relaxed">
                    {selectedSkill.focus}
                  </p>
                </div>
                <div className="pt-3 border-t border-white/10">
                  <p className="text-xs uppercase tracking-wider text-zinc-400">
                    Learning Notes
                  </p>
                  <p className="mt-1 text-sm text-zinc-300 leading-relaxed">
                    {selectedSkill.notes}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-2">
                    Learning Stage
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {LEARNING_STAGES.map((stage) => (
                      <button
                        key={stage}
                        type="button"
                        onClick={() => setDraftStage(stage)}
                        className={`px-2 py-2 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                          draftStage === stage
                            ? 'bg-[#E50920]/20 border-[#E50920] text-white'
                            : 'bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white'
                        }`}
                      >
                        {stage}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="skill-focus-input"
                    className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5"
                  >
                    Current Focus
                  </label>
                  <input
                    id="skill-focus-input"
                    type="text"
                    maxLength={180}
                    value={draftFocus}
                    onChange={(e) => {
                      setEditError('');
                      setDraftFocus(e.target.value);
                    }}
                    className="w-full px-3 py-2 text-sm text-white bg-[#050505] border border-white/15 rounded-md focus:border-[#E50920] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="skill-notes-input"
                    className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5"
                  >
                    Learning Notes
                  </label>
                  <textarea
                    id="skill-notes-input"
                    rows={3}
                    maxLength={500}
                    value={draftNotes}
                    onChange={(e) => {
                      setEditError('');
                      setDraftNotes(e.target.value);
                    }}
                    className="w-full px-3 py-2 text-sm text-white bg-[#050505] border border-white/15 rounded-md focus:border-[#E50920] focus:outline-none resize-none"
                  />
                </div>

                {editError && (
                  <p role="alert" className="text-xs text-[#ff5c6c]">
                    {editError}
                  </p>
                )}

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditError('');
                      setIsEditing(false);
                    }}
                    className="px-3 py-1.5 text-xs text-zinc-300 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveEdit}
                    className="px-4 py-1.5 text-xs font-semibold text-white bg-[#E50920] rounded-md hover:bg-[#c8071b] cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
