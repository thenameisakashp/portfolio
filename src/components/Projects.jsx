import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, ExternalLink, Github, Globe2, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectVisual from './ProjectVisual';
import RevealText from './ui/RevealText';

function matchRepoUrl(project, repos) {
  if (!repos || repos.length === 0) return project.githubUrl;
  const matched = repos.find((repo) => {
    const name = (repo.name || '').toLowerCase();
    const desc = (repo.description || '').toLowerCase();
    return project.repoMatchKeywords?.some(
      (kw) => name.includes(kw.toLowerCase()) || desc.includes(kw.toLowerCase())
    );
  });
  return matched?.html_url || project.githubUrl;
}

export default function Projects({ repos = [], onNavigate }) {
  const [selectedProject, setSelectedProject] = useState(null);

  const enrichedProjects = useMemo(
    () =>
      PROJECTS.map((project) => ({
        ...project,
        resolvedGithubUrl: matchRepoUrl(project, repos),
      })),
    [repos]
  );

  return (
    <section
      id="projects"
      className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="hairline-divider mb-20 sm:mb-24" />

        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="section-eyebrow">Selected Work</span>
            <RevealText className="mt-5">
              <h2 className="font-display text-[clamp(2.3rem,4.8vw,3.9rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-ink">
                Featured{' '}
                <span className="font-serif italic font-normal text-gradient-accent">
                  Projects.
                </span>
              </h2>
            </RevealText>
          </div>
          <p className="max-w-[430px] text-[15px] leading-[1.65] text-muted">
            Practical engineering solutions spanning computer vision, multilingual voice AI, campus navigation, and modern web interfaces.
          </p>
        </div>

        {/* Project Cards */}
        <div className="mt-14 space-y-8 sm:space-y-10">
          {enrichedProjects.map((project, idx) => {
            const isFeatured = idx < 2;
            const reversed = idx % 2 === 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{
                  duration: 0.72,
                  delay: 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-card glow-border group relative overflow-hidden rounded-3xl p-5 transition-all duration-500 hover:border-white/[0.15] sm:p-7 lg:p-8"
              >
                {/* Background ambient accent sheen */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br ${project.accent} opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100`}
                />

                <div
                  className={`relative grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10 ${
                    isFeatured ? 'min-h-[340px]' : ''
                  }`}
                >
                  {/* Visual Mockup Pane */}
                  <div
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    data-cursor="Explore"
                    onKeyDown={(e) => e.key === 'Enter' && setSelectedProject(project)}
                    className={`aspect-[16/10] w-full overflow-hidden rounded-2xl transition-transform duration-700 ease-out group-hover:scale-[1.018] lg:col-span-6 ${
                      reversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <ProjectVisual type={project.visualType} />
                  </div>

                  {/* Details Column */}
                  <div
                    className={`flex flex-col justify-between lg:col-span-6 ${
                      reversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#7CA8FF]">
                          PROJECT {project.number}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-white/25" />
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-[clamp(1.65rem,2.9vw,2.45rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
                        {project.title}
                      </h3>

                      <p className="mt-4 text-[15px] leading-[1.72] text-muted">
                        {project.description}
                      </p>

                      {/* Key Feature Preview */}
                      {project.features && isFeatured && (
                        <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {project.features.slice(0, 4).map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-[12.5px] leading-[1.45] text-ink/80"
                            >
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4F8BFF]" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Supported Languages for BharatVani */}
                      {project.languages && (
                        <div className="mt-4 flex flex-wrap items-center gap-1.5">
                          <Globe2 className="mr-1 h-3.5 w-3.5 text-[#A78BFA]" />
                          {project.languages.map((lang) => (
                            <span
                              key={lang}
                              className="rounded-md border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 px-2 py-0.5 font-mono text-[10px] text-[#C4B5FD]"
                            >
                              {lang}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Tech Stack Tags */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-7 flex flex-wrap items-center gap-3">
                      <a
                        href={project.resolvedGithubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-medium text-[#08090D] transition-all duration-300 hover:bg-white hover:shadow-[0_0_24px_rgba(79,139,255,0.28)]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>

                      {project.liveUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            project.liveUrl.startsWith('#')
                              ? onNavigate?.(project.liveUrl.slice(1))
                              : window.open(project.liveUrl, '_blank', 'noopener,noreferrer')
                          }
                          className="inline-flex items-center gap-2 rounded-full border border-[#4F8BFF]/40 bg-[#4F8BFF]/12 px-5 py-2.5 text-[13px] font-medium text-ink transition-colors hover:bg-[#4F8BFF]/20"
                        >
                          <ExternalLink className="h-3.5 w-3.5 text-[#7CA8FF]" />
                          <span>{project.liveLabel || 'Live Demo'}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-5 py-2.5 text-[13px] font-medium text-muted transition-colors hover:border-white/25 hover:text-ink"
                      >
                        <span>Details</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Expandable Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[130] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} project details`}
              className="relative max-h-[90vh] w-full max-w-[780px] overflow-y-auto rounded-3xl border border-white/[0.12] bg-[#0D1018] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-muted transition-colors hover:bg-white/[0.1] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7CA8FF]">
                Project {selectedProject.number} · {selectedProject.highlight}
              </span>
              <h3 className="mt-2 pr-10 font-display text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl">
                {selectedProject.title}
              </h3>

              <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-2xl">
                <ProjectVisual type={selectedProject.visualType} />
              </div>

              <p className="mt-6 text-[15px] leading-[1.75] text-muted">
                {selectedProject.description}
              </p>

              {selectedProject.features && (
                <div className="mt-6">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-subtle">
                    Key Capabilities
                  </h4>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {selectedProject.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 rounded-xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-2.5 text-[13px] text-ink/90"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4F8BFF]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.languages && (
                <div className="mt-6">
                  <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-subtle">
                    Supported Languages
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selectedProject.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-full border border-[#8B5CF6]/30 bg-[#8B5CF6]/12 px-3.5 py-1 text-xs font-medium text-[#DDD6FE]"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6">
                <h4 className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-subtle">
                  Technology Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/[0.1] bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-ink/90"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
                <a
                  href={selectedProject.resolvedGithubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-[#08090D] hover:bg-white"
                >
                  <Github className="h-4 w-4" />
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border border-white/[0.12] px-5 py-2.5 text-sm font-medium text-muted hover:text-ink"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
