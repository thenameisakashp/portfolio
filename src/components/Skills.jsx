import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiBootstrap,
  SiC,
  SiCss,
  SiDjango,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiSocketdotio,
  SiSqlite,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { VscCode } from 'react-icons/vsc';
import { SKILL_CATEGORIES, SKILLS } from '../data/portfolioData';
import RevealText from './ui/RevealText';

const ICON_MAP = {
  python: { Icon: SiPython, color: '#60A5FA' },
  java: { Icon: FaJava, color: '#F59E0B' },
  c: { Icon: SiC, color: '#93C5FD' },
  html: { Icon: SiHtml5, color: '#F97316' },
  css: { Icon: SiCss, color: '#38BDF8' },
  javascript: { Icon: SiJavascript, color: '#FACC15' },
  react: { Icon: SiReact, color: '#38BDF8' },
  bootstrap: { Icon: SiBootstrap, color: '#A78BFA' },
  flask: { Icon: SiFlask, color: '#E4E4E7' },
  fastapi: { Icon: SiFastapi, color: '#2DD4BF' },
  django: { Icon: SiDjango, color: '#4ADE80' },
  nodejs: { Icon: SiNodedotjs, color: '#4ADE80' },
  express: { Icon: SiExpress, color: '#E4E4E7' },
  socketio: { Icon: SiSocketdotio, color: '#F5F5F5' },
  mysql: { Icon: SiMysql, color: '#60A5FA' },
  sqlite: { Icon: SiSqlite, color: '#7DD3FC' },
  mongodb: { Icon: SiMongodb, color: '#4ADE80' },
  git: { Icon: SiGit, color: '#F97316' },
  github: { Icon: SiGithub, color: '#F5F5F5' },
  vscode: { Icon: VscCode, color: '#38BDF8' },
  docker: { Icon: SiDocker, color: '#38BDF8' },
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const activeMeta = SKILL_CATEGORIES.find((c) => c.id === activeCategory);
  const filteredSkills =
    activeCategory === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="hairline-divider mb-20 sm:mb-24" />

        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="section-eyebrow">Technical Ecosystem</span>
            <RevealText className="mt-5">
              <h2 className="font-display text-[clamp(2.3rem,4.8vw,3.8rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-ink">
                Tools of the{' '}
                <span className="font-serif italic font-normal text-gradient-accent">
                  Craft.
                </span>
              </h2>
            </RevealText>
          </div>

          <motion.p
            key={activeCategory}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="max-w-[440px] text-[15px] leading-[1.65] text-muted"
          >
            {activeMeta?.description}
          </motion.p>
        </div>

        {/* Category Filter Tabs */}
        <div className="no-scrollbar mt-11 flex items-center gap-2 overflow-x-auto pb-2">
          {SKILL_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            const count =
              category.id === 'all'
                ? SKILLS.length
                : SKILLS.filter((s) => s.category === category.id).length;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                className={`relative shrink-0 rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-muted hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-tab-bg"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#4F8BFF]/40 bg-gradient-to-r from-[#4F8BFF]/20 to-[#8B5CF6]/20"
                  />
                )}
                {!isActive && (
                  <span className="absolute inset-0 -z-10 rounded-full border border-white/[0.07] bg-white/[0.02]" />
                )}
                <span>{category.label}</span>
                <span className="ml-2 font-mono text-[10px] text-subtle">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Skill Ecosystem Grid */}
        <motion.div
          layout
          className="mt-9 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => {
              const entry = ICON_MAP[skill.iconKey];
              const Icon = entry?.Icon;
              const iconColor = entry?.color || '#F5F5F5';

              return (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.92, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{
                    duration: 0.38,
                    delay: Math.min(idx * 0.025, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-card glow-border group relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1.5"
                >
                  {/* Subtle hover spotlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: `${iconColor}33` }}
                  />

                  <div className="flex items-start justify-between">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] transition-transform duration-300 group-hover:scale-110"
                      style={{ color: iconColor }}
                    >
                      {Icon && <Icon className="h-5 w-5" />}
                    </div>
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-subtle">
                      {skill.category.slice(0, 4)}
                    </span>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-display text-[16px] font-semibold tracking-[-0.02em] text-ink">
                      {skill.name}
                    </h3>
                    <p className="mt-1 text-[12px] leading-[1.45] text-subtle transition-colors duration-300 group-hover:text-muted">
                      {skill.note}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Architecture Principle Note (no fake percentages!) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.06] bg-surface/40 px-6 py-4 text-[13px] text-muted"
        >
          <span>
            Stack selection is driven by project constraints — reliability, latency, maintainability, and real-world impact.
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#7CA8FF]">
            {SKILLS.length} Technologies · 5 Domains
          </span>
        </motion.div>
      </div>
    </section>
  );
}
