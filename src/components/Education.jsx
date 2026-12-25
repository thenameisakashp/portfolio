import { motion } from 'framer-motion';
import { Award, Building2, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION_MILESTONES, PERSONAL } from '../data/portfolioData';
import RevealText from './ui/RevealText';

const ICONS = [GraduationCap, Building2, Award, Calendar];

export default function Education() {
  return (
    <section
      id="education"
      className="relative px-5 py-24 sm:px-8 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="hairline-divider mb-20 sm:mb-24" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Header */}
          <div className="lg:col-span-5">
            <span className="section-eyebrow">Academic Background</span>
            <RevealText className="mt-5">
              <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-ink">
                Education &amp;{' '}
                <span className="font-serif italic font-normal text-gradient-accent">
                  Foundation.
                </span>
              </h2>
            </RevealText>
            <p className="mt-5 max-w-[420px] text-[15px] leading-[1.7] text-muted">
              Building strong computer science fundamentals at{' '}
              <span className="text-ink">{PERSONAL.education.institution}</span>{' '}
              while turning classroom theory into real software projects.
            </p>

            {/* Year Badge */}
            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-surface/60 px-5 py-3.5">
              <span className="font-display text-2xl font-semibold text-gradient-accent">
                2028
              </span>
              <span className="h-6 w-[1px] bg-white/[0.1]" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                  Expected Graduation
                </p>
                <p className="text-xs font-medium text-ink">
                  B.E. Computer Science · {PERSONAL.education.cgpa} CGPA
                </p>
              </div>
            </div>
          </div>

          {/* Right Elegant Timeline Card */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card glow-border relative overflow-hidden rounded-3xl p-6 sm:p-9"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-gradient-to-br from-[#4F8BFF]/15 to-[#8B5CF6]/15 blur-3xl"
              />

              <div className="relative divide-y divide-white/[0.07]">
                {EDUCATION_MILESTONES.map((item, idx) => {
                  const Icon = ICONS[idx % ICONS.length];
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: idx * 0.08,
                        duration: 0.5,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex items-start gap-4 py-5 first:pt-0 last:pb-0 sm:gap-5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.09] bg-white/[0.03] text-[#7CA8FF]">
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                          {item.label}
                        </p>
                        <h3 className="mt-1 font-display text-[17px] font-semibold tracking-[-0.02em] text-ink sm:text-[19px]">
                          {item.value}
                        </h3>
                        <p className="mt-0.5 text-[13.5px] text-muted">{item.sub}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
