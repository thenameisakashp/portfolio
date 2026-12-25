import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [label, setLabel] = useState('');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.5 });
  const springY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.5 });

  const dotRef = useRef(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setHidden(false);
    };

    const handleOver = (e) => {
      const target = e.target.closest('a, button, [role="button"], input, textarea, [data-cursor]');
      if (target) {
        setHovered(true);
        setLabel(target.getAttribute('data-cursor') || '');
      }
    };

    const handleOut = (e) => {
      const target = e.target.closest('a, button, [role="button"], input, textarea, [data-cursor]');
      if (target) {
        setHovered(false);
        setLabel('');
      }
    };

    const handleLeave = () => setHidden(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseover', handleOver, { passive: true });
    document.addEventListener('mouseout', handleOut, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseover', handleOver);
      document.removeEventListener('mouseout', handleOut);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      {/* Inner precision dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[150] -ml-1 -mt-1 h-2 w-2 rounded-full bg-white mix-blend-difference transition-opacity duration-200 ${
          hidden || hovered ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Smooth magnetic outer follower */}
      <motion.div
        aria-hidden="true"
        style={{ x: springX, y: springY }}
        animate={{
          width: label ? 76 : hovered ? 48 : 30,
          height: label ? 76 : hovered ? 48 : 30,
          opacity: hidden ? 0 : 1,
          borderColor: hovered ? 'rgba(79, 139, 255, 0.7)' : 'rgba(255, 255, 255, 0.28)',
          backgroundColor: label
            ? 'rgba(79, 139, 255, 0.16)'
            : hovered
            ? 'rgba(79, 139, 255, 0.08)'
            : 'rgba(255, 255, 255, 0)',
        }}
        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed left-0 top-0 z-[149] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border backdrop-blur-[2px]"
      >
        {label && (
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white">
            {label}
          </span>
        )}
      </motion.div>
    </>
  );
}
