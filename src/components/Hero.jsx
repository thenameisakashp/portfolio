import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import heroCore from '../assets/hero-core.jpg';
import { PERSONAL } from '../data/portfolioData';
import { triggerResumeDownload } from '../utils/downloadResume';
import MagneticButton from './ui/MagneticButton';

export default function Hero({ ready, onNavigate }) {
  const sectionRef = useRef(null);
  const visualRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !visualRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(visualRef.current, {
        y: -16,
        rotation: 1.5,
        duration: 5.5,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, []);

  const lineVariants = {
    hidden: { y: '110%', opacity: 0 },
    visible: (i) => ({
      y: '0%',
      opacity: 1,
      transition: {
        duration: 0.85,
        delay: 0.12 + i * 0.1,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:px-12 lg:pt-24"
    >
      {/* Subtle hero radial wash behind visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-[18%] h-[520px] w-[520px] rounded-full bg-gradient-to-tr from-[#4F8BFF]/[0.12] via-[#6D6BFF]/[0.08] to-[#8B5CF6]/[0.12] blur-[120px] lg:right-[10%]"
      />

      <motion.div
        style={{ opacity: heroOpacity }}
        className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8"
      >
        {/* Left Copy Column */}
        <motion.div style={{ y: textY }} className="lg:col-span-7">
          {/* Availability & Identity Row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {PERSONAL.availability}
            </span>

            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              {PERSONAL.name} · VTU &apos;28
            </span>
          </motion.div>

          {/* Main Cinematic Headline */}
          <h1 className="font-display text-[clamp(2.8rem,6.9vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-ink">
            {['BUILDING DIGITAL', 'EXPERIENCES THAT'].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  custom={i}
                  variants={lineVariants}
                  initial="hidden"
                  animate={ready ? 'visible' : 'hidden'}
                  className="block"
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden pb-2">
              <motion.span
                custom={2}
                variants={lineVariants}
                initial="hidden"
                animate={ready ? 'visible' : 'hidden'}
                className="text-gradient-accent block"
              >
                MATTER.
              </motion.span>
            </span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-[540px] text-[16px] leading-[1.7] text-muted sm:text-[18px]"
          >
            {PERSONAL.tagline}
          </motion.p>

          {/* Role strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : {}}
            transition={{ duration: 0.75, delay: 0.56 }}
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-subtle"
          >
            <span>Software Developer</span>
            <span className="text-[#4F8BFF]">/</span>
            <span>Python Developer</span>
            <span className="text-[#8B5CF6]">/</span>
            <span>Computer Science Engineering</span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              as="button"
              type="button"
              onClick={() => onNavigate('projects')}
              strength={0.25}
              className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-[#08090D] shadow-[0_0_40px_rgba(79,139,255,0.22)] transition-all duration-300 hover:bg-white hover:shadow-[0_0_55px_rgba(79,139,255,0.38)]"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              as="button"
              type="button"
              onClick={triggerResumeDownload}
              strength={0.22}
              className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-white/[0.03] px-7 py-3.5 text-sm font-medium text-ink backdrop-blur-md transition-all duration-300 hover:border-[#4F8BFF]/50 hover:bg-[#4F8BFF]/10"
            >
              <Download className="h-4 w-4 text-[#4F8BFF] transition-transform duration-300 group-hover:translate-y-0.5" />
              <span>Download Resume</span>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Right Sculptural Visual Column */}
        <motion.div
          style={{ y: visualY }}
          className="relative flex items-center justify-center lg:col-span-5"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={ready ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.05, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[490px]"
          >
            {/* Outer subtle orbital rings */}
            <div
              aria-hidden="true"
              className="animate-spin-slow pointer-events-none absolute inset-[-10%] rounded-full border border-white/[0.055]"
            >
              <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4F8BFF] shadow-[0_0_12px_#4F8BFF]" />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[2%] rounded-full border border-dashed border-white/[0.05]"
            />

            {/* Soft luminous aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-[14%] rounded-full bg-gradient-to-tr from-[#4F8BFF]/25 to-[#8B5CF6]/25 blur-[70px]"
            />

            {/* Sculptural Glass Core Render */}
            <div ref={visualRef} className="relative aspect-square w-full will-change-transform">
              <img
                src={heroCore}
                alt="Sculptural glass neural monolith representing P AKASH software engineering aesthetic"
                className="h-full w-full select-none object-contain mix-blend-lighten"
                draggable="false"
                loading="eager"
              />
            </div>

            {/* Subtle Floating Metadata Cards */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={ready ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.85, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel absolute -left-2 bottom-[14%] hidden rounded-2xl px-4 py-2.5 sm:block"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                Core Focus
              </p>
              <p className="mt-0.5 text-xs font-medium text-ink">Python · AI · Full-Stack</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={ready ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.98, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel absolute -right-1 top-[14%] hidden rounded-2xl px-4 py-2.5 sm:block"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                GEC Hassan
              </p>
              <p className="mt-0.5 text-xs font-medium text-ink">B.E. CSE · 2028</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.button
        type="button"
        onClick={() => onNavigate('about')}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.15, duration: 0.7 }}
        aria-label="Scroll to About section"
        className="group absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-subtle transition-colors hover:text-ink sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.24em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex h-8 w-5 items-center justify-center rounded-full border border-white/[0.16] group-hover:border-[#4F8BFF]/50"
        >
          <ArrowDown className="h-3 w-3 text-[#4F8BFF]" />
        </motion.span>
      </motion.button>
    </section>
  );
}
