import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2, Compass, Sparkles } from 'lucide-react';
import { JOURNEY_TIMELINE } from '../data/portfolioData';
import RevealText from './ui/RevealText';

const STATUS_STYLES = {
  completed: {
    badge: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
    dot: 'bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.7)]',
    Icon: CheckCircle2,
  },
  ongoing: {
    badge: 'border-[#4F8BFF]/35 bg-[#4F8BFF]/12 text-[#93C5FD]',
    dot: 'bg-[#4F8BFF] shadow-[0_0_14px_rgba(79,139,255,0.75)]',
    Icon: Sparkles,
  },
  future: {
    badge: 'border-[#8B5CF6]/35 bg-[#8B5CF6]/12 text-[#C4B5FD]',
    dot: 'bg-[#8B5CF6] shadow-[0_0_14px_rgba(139,92,246,0.7)]',
    Icon: Compass,
  },
};

export default function Journey() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="journey"
      className="relative px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="hairline-divider mb-20 sm:mb-24" />

        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="section-eyebrow">Experience &amp; Milestones</span>
            <RevealText className="mt-5">
              <h2 className="font-display text-[clamp(2.3rem,4.8vw,3.8rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-ink">
                The Engineering{' '}
                <span className="font-serif italic font-normal text-gradient-accent">
                  Journey.
                </span>
              </h2>
            </RevealText>
          </div>

          {/* Status Legend */}
          <div className="flex flex-wrap items-center gap-3">
            {[
              { label: 'Completed', style: STATUS_STYLES.completed.badge },
              { label: 'Ongoing', style: STATUS_STYLES.ongoing.badge },
              { label: 'Future Goal', style: STATUS_STYLES.future.badge },
            ].map((item) => (
              <span
                key={item.label}
                className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] ${item.style}`}
              >
                {item.label}
              </span>
            ))}
          </div>
        </div>

        {/* Scroll-driven Vertical Timeline */}
        <div ref={containerRef} className="relative mt-16 pl-7 sm:pl-12 md:pl-0">
          {/* Base timeline spine */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-[1px] bg-white/[0.08] md:left-1/2 md:-translate-x-1/2"
          />
          {/* Animated gradient fill spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute bottom-2 left-2.5 top-2 w-[2px] origin-top bg-gradient-to-b from-[#4F8BFF] via-[#6D6BFF] to-[#8B5CF6] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-14">
            {JOURNEY_TIMELINE.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const style = STATUS_STYLES[item.status] || STATUS_STYLES.ongoing;
              const StatusIcon = style.Icon;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.65,
                    delay: 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative grid grid-cols-1 items-center md:grid-cols-2 md:gap-12`}
                >
                  {/* Glowing center dot */}
                  <div
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-7 h-3 w-3 rounded-full border-2 border-[#08090D] sm:-left-[42px] md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 ${style.dot}`}
                  />

                  <div
                    className={
                      isLeft
                        ? 'md:col-start-1 md:text-right'
                        : 'md:col-start-2 md:text-left'
                    }
                  >
                    <div className="glass-card glow-border rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
                      <div
                        className={`flex flex-wrap items-center gap-2.5 ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${style.badge}`}
                        >
                          <StatusIcon className="h-3 w-3" />
                          {item.statusLabel}
                        </span>
                        <span className="font-mono text-[11px] text-subtle">
                          {item.period}
                        </span>
                      </div>

                      <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#7CA8FF]">
                        {item.phase}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[-0.025em] text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-[14px] leading-[1.7] text-muted">
                        {item.description}
                      </p>

                      <div
                        className={`mt-4 flex flex-wrap gap-1.5 ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-subtle"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
