import { useState, useEffect } from 'react';
import { m } from 'motion/react';
import {
  ExternalLink,
  Code2,
  Pencil,
  X,
  FolderGit2,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import { INITIAL_PROJECTS, type ProjectItem } from '../data/portfolioData';
import {
  inspectInputPayload,
  isValidHttpUrl,
} from '../utils/securityFirewall';

const STORAGE_KEY = 'azmeer_vertex_projects_v5';
const CATEGORIES: Array<'All' | 'AI' | 'Web' | 'Database'> = [
  'All',
  'AI',
  'Web',
  'Database',
];

function sanitizePlainText(value: unknown, fallback: string, maxLen: number): string {
  if (typeof value !== 'string') return fallback;
  const cleaned = value.replace(/[\u0000-\u001F\u007F]/g, '').trim();
  return cleaned ? cleaned.slice(0, maxLen) : fallback;
}

function sanitizeStoredProjects(raw: unknown): ProjectItem[] {
  if (!Array.isArray(raw) || raw.length !== INITIAL_PROJECTS.length) {
    return INITIAL_PROJECTS;
  }

  return INITIAL_PROJECTS.map((template, idx) => {
    const candidate = raw[idx] as Partial<ProjectItem> | null;
    if (!candidate || typeof candidate !== 'object' || candidate.id !== template.id) {
      return template;
    }

    const techList = Array.isArray(candidate.technologies)
      ? candidate.technologies
          .filter((item): item is string => typeof item === 'string')
          .map((item) => sanitizePlainText(item, '', 40))
          .filter(Boolean)
          .slice(0, 8)
      : template.technologies;

    const safeLiveUrl =
      typeof candidate.liveDemoUrl === 'string' && isValidHttpUrl(candidate.liveDemoUrl)
        ? candidate.liveDemoUrl.trim().slice(0, 300)
        : '';

    const safeSourceUrl =
      typeof candidate.sourceCodeUrl === 'string' && isValidHttpUrl(candidate.sourceCodeUrl)
        ? candidate.sourceCodeUrl.trim().slice(0, 300)
        : '';

    return {
      ...template,
      title: sanitizePlainText(candidate.title, template.title, 100),
      description: sanitizePlainText(candidate.description, template.description, 600),
      technologies: techList.length > 0 ? techList : template.technologies,
      liveDemoUrl: safeLiveUrl,
      sourceCodeUrl: safeSourceUrl,
      isPlaceholder:
        typeof candidate.isPlaceholder === 'boolean'
          ? candidate.isPlaceholder
          : template.isPlaceholder,
    };
  });
}

export function ProjectsSection() {
  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return sanitizeStoredProjects(JSON.parse(saved));
      }
    } catch {
      // Fallback to initial placeholders
    }
    return INITIAL_PROJECTS;
  });

  const [filter, setFilter] = useState<'All' | 'AI' | 'Web' | 'Database'>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [editingProject, setEditingProject] = useState<ProjectItem | null>(null);
  const [modalNotice, setModalNotice] = useState<string>('');
  const [urlError, setUrlError] = useState<string>('');
  const [formState, setFormState] = useState({
    title: '',
    description: '',
    technologies: '',
    liveDemoUrl: '',
    sourceCodeUrl: '',
    isPlaceholder: true,
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage quota errors
    }
  }, [projects]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setEditingProject(null);
      }
    };
    if (editingProject) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [editingProject]);

  const filteredProjects =
    filter === 'All'
      ? projects
      : projects.filter((project) => project.category === filter);

  const openEditor = (project: ProjectItem, notice = '') => {
    setEditingProject(project);
    setModalNotice(notice);
    setUrlError('');
    setFormState({
      title: project.title,
      description: project.description,
      technologies: project.technologies.join(', '),
      liveDemoUrl: project.liveDemoUrl,
      sourceCodeUrl: project.sourceCodeUrl,
      isPlaceholder: project.isPlaceholder,
    });
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;

    const trimmedLiveUrl = formState.liveDemoUrl.trim();
    const trimmedSourceUrl = formState.sourceCodeUrl.trim();

    if (trimmedLiveUrl && !isValidHttpUrl(trimmedLiveUrl)) {
      setUrlError('Live Demo URL must start with https:// or http://.');
      return;
    }
    if (trimmedSourceUrl && !isValidHttpUrl(trimmedSourceUrl)) {
      setUrlError('Source Code URL must start with https:// or http://.');
      return;
    }

    const titleCheck = inspectInputPayload(formState.title);
    const descCheck = inspectInputPayload(formState.description);
    if (!titleCheck.allowed || !descCheck.allowed) {
      setUrlError(
        titleCheck.reason ??
          descCheck.reason ??
          'Unsafe characters are not allowed.'
      );
      return;
    }

    const techList = formState.technologies
      .split(',')
      .map((t) => sanitizePlainText(t, '', 40))
      .filter(Boolean)
      .slice(0, 8);

    setProjects((prev) =>
      prev.map((item) =>
        item.id === editingProject.id
          ? {
              ...item,
              title: sanitizePlainText(formState.title, item.title, 100),
              description: sanitizePlainText(
                formState.description,
                item.description,
                600
              ),
              technologies: techList.length > 0 ? techList : item.technologies,
              liveDemoUrl: trimmedLiveUrl.slice(0, 300),
              sourceCodeUrl: trimmedSourceUrl.slice(0, 300),
              isPlaceholder: formState.isPlaceholder,
            }
          : item
      )
    );
    setEditingProject(null);
    setModalNotice('');
    setUrlError('');
  };

  const handleResetAll = () => {
    setProjects(INITIAL_PROJECTS);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-20 lg:py-24 bg-[#050505] border-t border-white/5"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-4">
              <h2
                id="projects-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              >
                My <span className="text-[#E50920]">Projects</span>
              </h2>
              <div aria-hidden="true" className="flex items-center gap-1.5">
                <span className="w-1.5 h-5 bg-[#E50920] -skew-x-[24deg]" />
                <span className="w-1.5 h-5 bg-[#E50920]/70 -skew-x-[24deg]" />
                <span className="w-1.5 h-5 bg-[#8B0000] -skew-x-[24deg]" />
              </div>
            </div>
            <p className="mt-2 text-sm sm:text-base text-zinc-400 max-w-2xl">
              Editable project placeholders ready for upcoming work. Select any
              card action to customize details or attach real Live Demo and
              Source Code URLs when ready.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Segmented Filter Control */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex items-center gap-1 p-1 bg-white/[0.04] border border-white/10 rounded-lg"
            >
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === category
                      ? 'bg-[#E50920] text-white shadow-[0_0_14px_rgba(229,9,32,0.4)]'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleResetAll}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-300 bg-white/[0.04] border border-white/10 rounded-md hover:text-white hover:border-[#E50920]/50 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#E50920]" />
              <span>Reset Templates</span>
            </button>
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const hasLiveUrl = isValidHttpUrl(project.liveDemoUrl);
            const hasRepoUrl = isValidHttpUrl(project.sourceCodeUrl);
            const imageFailed = failedImages[project.id];

            return (
              <m.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group chamfer-card glass-panel border border-white/10 hover:border-[#E50920]/60 transition-all duration-200 flex flex-col overflow-hidden"
              >
                {/* Project Visual */}
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#0a0a0c]">
                  {!imageFailed ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={1200}
                      height={896}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [project.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#16070a] via-[#070709] to-[#050505] p-6 text-center">
                      <FolderGit2 className="w-10 h-10 text-[#E50920]" />
                      <span className="font-display text-sm font-semibold text-white">
                        {project.title}
                      </span>
                    </div>
                  )}

                  {/* Measured Contrast Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0d] via-[#0a0a0d]/30 to-transparent"
                  />

                  <button
                    type="button"
                    onClick={() => openEditor(project)}
                    aria-label={`Edit ${project.title}`}
                    className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#050505]/85 backdrop-blur-md border border-white/20 rounded-md hover:border-[#E50920] transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3 h-3 text-[#E50920]" />
                    <span>Edit Card</span>
                  </button>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    {/* Clean Unboxed Metadata */}
                    <p className="text-xs font-mono text-zinc-400">
                      <span>{project.category}</span>
                      <span aria-hidden="true" className="mx-1.5 text-zinc-600">
                        ·
                      </span>
                      <span
                        className={
                          project.isPlaceholder
                            ? 'text-[#ff5c6c]'
                            : 'text-zinc-300'
                        }
                      >
                        {project.isPlaceholder
                          ? project.slotLabel
                          : 'Published Project'}
                      </span>
                    </p>

                    <h3 className="font-display text-xl font-bold text-white leading-snug">
                      {project.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-zinc-300">
                      {project.description}
                    </p>

                    {/* Technologies Used — Clean Typographic List */}
                    <p className="text-xs font-mono text-zinc-400 pt-1">
                      <span className="text-zinc-500">Stack: </span>
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  {/* Card Actions */}
                  <div
                    className={`grid gap-3 pt-4 border-t border-white/10 ${
                      project.hideSourceCode ? 'grid-cols-1' : 'grid-cols-2'
                    }`}
                  >
                    {hasLiveUrl ? (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-xs font-semibold text-white bg-[#E50920] rounded-md hover:bg-[#c8071b] transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          openEditor(
                            project,
                            'No Live Demo URL is linked yet because this is an editable placeholder. Enter your deployed URL below once available.'
                          )
                        }
                        className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-xs font-semibold text-white bg-[#17090c] border border-[#E50920]/60 rounded-md hover:bg-[#E50920] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live Demo</span>
                      </button>
                    )}

                    {!project.hideSourceCode &&
                      (hasRepoUrl ? (
                        <a
                          href={project.sourceCodeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-xs font-medium text-zinc-200 bg-white/[0.05] border border-white/15 rounded-md hover:text-white hover:border-[#E50920]/50 transition-colors whitespace-nowrap"
                        >
                          <Code2 className="w-3.5 h-3.5 text-[#E50920]" />
                          <span>Source Code</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            openEditor(
                              project,
                              'No Source Code URL is linked yet because this is an editable placeholder. Add your repository link below when published.'
                            )
                          }
                          className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-xs font-medium text-zinc-200 bg-white/[0.05] border border-white/15 rounded-md hover:text-white hover:border-[#E50920]/50 transition-colors whitespace-nowrap cursor-pointer"
                        >
                          <Code2 className="w-3.5 h-3.5 text-[#E50920]" />
                          <span>Source Code</span>
                        </button>
                      ))}
                  </div>
                </div>
              </m.article>
            );
          })}
        </div>
      </div>

      {/* Editable Project Placeholder Modal */}
      {editingProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setEditingProject(null);
            }
          }}
        >
          <div className="w-full max-w-lg chamfer-card glass-panel-crimson p-6 sm:p-7 space-y-5 shadow-[0_24px_60px_rgba(0,0,0,0.9)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-mono text-[#ff5c6c]">
                  {editingProject.slotLabel}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl font-bold text-white mt-0.5"
                >
                  Customize Project Card
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                aria-label="Close modal"
                className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-white/15 text-zinc-300 hover:text-white hover:border-[#E50920] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {modalNotice && (
              <div className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#E50920]/10 border border-[#E50920]/40 text-xs text-zinc-200 leading-relaxed">
                <AlertCircle className="w-4 h-4 text-[#E50920] shrink-0 mt-0.5" />
                <span>{modalNotice}</span>
              </div>
            )}

            <form onSubmit={handleSaveProject} className="space-y-4">
              <div>
                <label
                  htmlFor="proj-title"
                  className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5"
                >
                  Project Name
                </label>
                <input
                  id="proj-title"
                  type="text"
                  maxLength={100}
                  required
                  value={formState.title}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, title: e.target.value }))
                  }
                  className="w-full px-3.5 py-2 text-sm text-white bg-[#050505] border border-white/15 rounded-md focus:border-[#E50920] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="proj-desc"
                  className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5"
                >
                  Description
                </label>
                <textarea
                  id="proj-desc"
                  rows={3}
                  maxLength={600}
                  required
                  value={formState.description}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, description: e.target.value }))
                  }
                  className="w-full px-3.5 py-2 text-sm text-white bg-[#050505] border border-white/15 rounded-md focus:border-[#E50920] focus:outline-none resize-none"
                />
              </div>

              <div>
                <label
                  htmlFor="proj-tech"
                  className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5"
                >
                  Technologies (comma separated)
                </label>
                <input
                  id="proj-tech"
                  type="text"
                  maxLength={200}
                  value={formState.technologies}
                  onChange={(e) =>
                    setFormState((s) => ({
                      ...s,
                      technologies: e.target.value,
                    }))
                  }
                  className="w-full px-3.5 py-2 text-sm text-white bg-[#050505] border border-white/15 rounded-md focus:border-[#E50920] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="proj-demo"
                    className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5"
                  >
                    Live Demo URL (optional)
                  </label>
                  <input
                    id="proj-demo"
                    type="url"
                    maxLength={300}
                    placeholder="https://..."
                    value={formState.liveDemoUrl}
                    onChange={(e) => {
                      setUrlError('');
                      setFormState((s) => ({
                        ...s,
                        liveDemoUrl: e.target.value,
                      }));
                    }}
                    className="w-full px-3.5 py-2 text-sm text-white bg-[#050505] border border-white/15 rounded-md focus:border-[#E50920] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="proj-code"
                    className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5"
                  >
                    Source Code URL (optional)
                  </label>
                  <input
                    id="proj-code"
                    type="url"
                    maxLength={300}
                    placeholder="https://github.com/..."
                    value={formState.sourceCodeUrl}
                    onChange={(e) => {
                      setUrlError('');
                      setFormState((s) => ({
                        ...s,
                        sourceCodeUrl: e.target.value,
                      }));
                    }}
                    className="w-full px-3.5 py-2 text-sm text-white bg-[#050505] border border-white/15 rounded-md focus:border-[#E50920] focus:outline-none"
                  />
                </div>
              </div>

              {urlError && (
                <p role="alert" className="text-xs text-[#ff5c6c]">
                  {urlError}
                </p>
              )}

              <label className="flex items-center gap-2.5 text-xs text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formState.isPlaceholder}
                  onChange={(e) =>
                    setFormState((s) => ({
                      ...s,
                      isPlaceholder: e.target.checked,
                    }))
                  }
                  className="accent-[#E50920] w-4 h-4"
                />
                <span>Keep marked as Editable Placeholder</span>
              </label>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="px-4 py-2 text-xs font-medium text-zinc-300 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-[#E50920] rounded-md hover:bg-[#c8071b] transition-colors cursor-pointer"
                >
                  Save Project Card
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
