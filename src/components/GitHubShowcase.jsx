import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookMarked,
  GitFork,
  Github,
  Star,
  Users,
} from 'lucide-react';
import { PERSONAL } from '../data/portfolioData';
import RevealText from './ui/RevealText';

const LANG_COLORS = {
  Python: '#4F8BFF',
  JavaScript: '#FACC15',
  TypeScript: '#38BDF8',
  HTML: '#F97316',
  CSS: '#A78BFA',
  Java: '#F59E0B',
  C: '#93C5FD',
  Jupyter: '#FB923C',
  Shell: '#4ADE80',
};

export default function GitHubShowcase({ profile, repos = [], status }) {
  const languageDistribution = useMemo(() => {
    const counts = {};
    repos.forEach((repo) => {
      if (repo.language) {
        counts[repo.language] = (counts[repo.language] || 0) + 1;
      }
    });
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    if (!total) return [];
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, count]) => ({
        name,
        count,
        percent: Math.round((count / total) * 100),
        color: LANG_COLORS[name] || '#7CA8FF',
      }));
  }, [repos]);

  const featuredRepos = useMemo(() => {
    return [...repos]
      .sort((a, b) => {
        if ((b.stargazers_count || 0) !== (a.stargazers_count || 0)) {
          return (b.stargazers_count || 0) - (a.stargazers_count || 0);
        }
        return new Date(b.updated_at || 0) - new Date(a.updated_at || 0);
      })
      .slice(0, 6);
  }, [repos]);

  return (
    <section
      id="github"
      className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="hairline-divider mb-20 sm:mb-24" />

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="section-eyebrow">Open Source &amp; Code</span>
            <RevealText className="mt-5">
              <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-ink">
                GitHub{' '}
                <span className="font-serif italic font-normal text-gradient-accent">
                  Activity.
                </span>
              </h2>
            </RevealText>
          </div>

          <a
            href={PERSONAL.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-ink transition-all hover:border-[#4F8BFF]/50 hover:bg-[#4F8BFF]/10"
          >
            <Github className="h-4 w-4" />
            <span>@{PERSONAL.githubUsername}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#7CA8FF]" />
          </a>
        </div>

        {/* Profile Overview Bento */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65 }}
          className="glass-card mt-12 rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              {profile?.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={PERSONAL.name}
                  className="h-14 w-14 rounded-2xl border border-white/[0.12] object-cover"
                  loading="lazy"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.12] bg-gradient-to-br from-[#4F8BFF]/20 to-[#8B5CF6]/20 text-ink">
                  <Github className="h-7 w-7" />
                </div>
              )}
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  {profile?.name || PERSONAL.name}
                </h3>
                <p className="font-mono text-xs text-muted">
                  github.com/{PERSONAL.githubUsername}
                </p>
                {profile?.bio && (
                  <p className="mt-1 max-w-[420px] text-[13px] text-subtle">
                    {profile.bio}
                  </p>
                )}
              </div>
            </div>

            {/* Real metrics when fetched, honest labels otherwise */}
            {status === 'success' && profile ? (
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2.5">
                  <BookMarked className="h-4 w-4 text-[#4F8BFF]" />
                  <div>
                    <p className="font-display text-lg font-semibold leading-none text-ink">
                      {profile.public_repos ?? repos.length}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                      Public Repos
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Users className="h-4 w-4 text-[#8B5CF6]" />
                  <div>
                    <p className="font-display text-lg font-semibold leading-none text-ink">
                      {profile.followers ?? 0}
                    </p>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                      Followers
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.16em] text-subtle">
                {status === 'loading'
                  ? 'Syncing public profile...'
                  : 'Direct GitHub Profile Link'}
              </span>
            )}
          </div>

          {/* Language distribution bar (when public repos are available) */}
          {languageDistribution.length > 0 && (
            <div className="mt-7 border-t border-white/[0.07] pt-6">
              <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle">
                Observed Repository Languages
              </p>
              <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                {languageDistribution.map((lang) => (
                  <div
                    key={lang.name}
                    style={{
                      width: `${Math.max(lang.percent, 4)}%`,
                      backgroundColor: lang.color,
                    }}
                    title={`${lang.name}: ${lang.percent}%`}
                  />
                ))}
              </div>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {languageDistribution.map((lang) => (
                  <span
                    key={lang.name}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: lang.color }}
                    />
                    <span>{lang.name}</span>
                    <span className="text-subtle">{lang.percent}%</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Live Repositories Grid or Clean Graceful State */}
        {featuredRepos.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featuredRepos.map((repo, idx) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: idx * 0.05, duration: 0.5 }}
                className="glass-card glow-border group flex flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display text-[16px] font-semibold text-ink group-hover:text-[#7CA8FF]">
                      {repo.name}
                    </h4>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                  </div>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-[1.6] text-muted">
                    {repo.description || 'Public repository on GitHub.'}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between font-mono text-[11px] text-subtle">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: LANG_COLORS[repo.language] || '#7CA8FF',
                      }}
                    />
                    {repo.language || 'Code'}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3 w-3" /> {repo.stargazers_count || 0}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3 w-3" /> {repo.forks_count || 0}
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl border border-dashed border-white/[0.1] bg-surface/35 p-6 sm:flex-row sm:items-center"
          >
            <div>
              <h4 className="font-display text-lg font-medium text-ink">
                Explore repositories directly on GitHub
              </h4>
              <p className="mt-1 max-w-[560px] text-[13.5px] leading-[1.6] text-muted">
                {status === 'loading'
                  ? 'Fetching public repositories from the GitHub API without access tokens...'
                  : 'Public repository metadata is loaded live from the GitHub API whenever reachable. Visit the profile directly to browse source code, commits, and active work.'}
              </p>
            </div>
            <a
              href={PERSONAL.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-[#08090D] transition-colors hover:bg-white"
            >
              <span>Visit GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}
