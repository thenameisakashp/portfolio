import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Cpu, Rocket, Terminal } from 'lucide-react';
import { ABOUT_STATS, PERSONAL } from '../data/portfolioData';
import RevealText from './ui/RevealText';

const FOCUS_PILLARS = [
  {
    icon: Terminal,
    title: 'Backend & Python Systems',
    text: 'Focused on designing clean REST APIs, real-time sockets, and resilient server logic with Flask, FastAPI, Django, and Node.js.',
  },
  {
    icon: Cpu,
    title: 'AI-Powered Applications',
    text: 'Exploring computer vision and voice-first intelligent workflows — turning emerging models into practical, human-centered tools.',
  },
  {
    icon: Code2,
    title: 'Full-Stack Craft',
    text: 'Pairing thoughtful backend architecture with responsive, crisp React interfaces built for clarity, accessibility, and speed.',
  },
  {
    icon: Rocket,
    title: 'Hackathons & Growth',
    text: 'Learning through rapid prototyping, collaborative hackathons like BharatVani, and disciplined preparation for open source.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="hairline-divider mb-20 sm:mb-24" />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column — Editorial Heading & Bio */}
          <div className="lg:col-span-6">
            <span className="section-eyebrow">About</span>

            <RevealText className="mt-5">
              <h2 className="font-display text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink">
                Beyond the{' '}
                <span className="font-serif italic font-normal text-gradient-accent">
                  Code.
                </span>
              </h2>
            </RevealText>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 space-y-5 text-[15.5px] leading-[1.8] text-muted sm:text-[16.5px]"
            >
              <p>
                I&apos;m <strong className="font-medium text-ink">{PERSONAL.name}</strong>, a
                Computer Science and Engineering student at{' '}
                <span className="text-ink">Government Engineering College, Hassan</span>{' '}
                (Visvesvaraya Technological University), driven by curiosity for how clean
                software architecture turns complex ideas into dependable products.
              </p>
              <p>
                My strongest focus lies in <span className="text-ink">Python and backend development</span>,
                while continuously building across the full stack — from real-time face-recognition
                attendance automation to multilingual voice-first civic platforms powered by AI.
              </p>
              <p>
                Whether collaborating in hackathons, experimenting with emerging frameworks, or
                sharpening core problem-solving fundamentals, I believe great engineering balances
                technical rigor with purposeful user experience.
              </p>
            </motion.div>

            {/* Professional Interests Pill Cloud */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="mt-9"
            >
              <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-subtle">
                Professional Interests
              </p>
              <div className="flex flex-wrap gap-2">
                {PERSONAL.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-white/[0.08] bg-white/[0.025] px-3.5 py-1.5 text-[12.5px] text-muted transition-colors duration-300 hover:border-[#4F8BFF]/40 hover:text-ink"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-9 flex flex-wrap items-center gap-6 text-sm"
            >
              <a
                href={PERSONAL.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex items-center gap-1.5 font-medium text-ink"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#4F8BFF]" />
              </a>
              <a
                href={PERSONAL.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex items-center gap-1.5 font-medium text-ink"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#8B5CF6]" />
              </a>
            </motion.div>
          </div>

          {/* Right Column — Stats Bento + Engineering Pillars */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {/* Verified Statistics Grid */}
            <div className="grid grid-cols-2 gap-4">
              {ABOUT_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-card glow-border group rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6"
                >
                  <div className="flex items-baseline gap-1.5 font-display text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
                    <span>{stat.value}</span>
                    {stat.suffix && (
                      <span className="text-base font-medium text-gradient-accent sm:text-lg">
                        {stat.suffix}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm font-medium text-ink/90">{stat.label}</p>
                  <p className="mt-0.5 font-mono text-[11px] text-subtle">{stat.detail}</p>
                </motion.div>
              ))}
            </div>

            {/* Focus Pillars */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {FOCUS_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{
                      duration: 0.6,
                      delay: 0.16 + idx * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="rounded-2xl border border-white/[0.06] bg-surface/60 p-5 transition-colors duration-300 hover:border-white/[0.14] hover:bg-surface"
                  >
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-gradient-to-br from-[#4F8BFF]/15 to-[#8B5CF6]/15 text-[#7CA8FF]">
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <h3 className="text-[14.5px] font-semibold text-ink">{pillar.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-[1.6] text-muted">
                      {pillar.text}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
