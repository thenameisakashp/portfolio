import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Loader({ onComplete }) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 850;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#08090D]"
          aria-hidden="true"
        >
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute h-[320px] w-[320px] rounded-full bg-gradient-to-tr from-[#4F8BFF]/20 to-[#8B5CF6]/20 blur-[90px]" />

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="flex items-baseline gap-0.5 font-display text-5xl font-semibold tracking-[-0.06em] text-ink sm:text-6xl">
              <span>AK</span>
              <span className="text-gradient-accent">.</span>
            </div>

            <div className="mt-6 h-[1.5px] w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-[#4F8BFF] via-[#6D6BFF] to-[#8B5CF6]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-3 flex w-48 items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-subtle">
              <span>P AKASH</span>
              <span>{String(progress).padStart(3, '0')}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
