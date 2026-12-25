import { useEffect, useRef } from 'react';

export default function AmbientBackground() {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Interactive mouse-following radial glow
    const handleMouseMove = (e) => {
      if (!glowRef.current) return;
      glowRef.current.style.transform = `translate3d(${e.clientX - 320}px, ${e.clientY - 320}px, 0)`;
    };
    if (!prefersReduced) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    // Ultra-subtle ambient star/particle canvas
    const canvas = canvasRef.current;
    if (!canvas || prefersReduced) {
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }

    const ctx = canvas.getContext('2d');
    let rafId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const count = Math.min(48, Math.floor((width * height) / 34000));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.35 + 0.35,
      vx: (Math.random() - 0.5) * 0.14,
      vy: (Math.random() - 0.5) * 0.14,
      alpha: Math.random() * 0.32 + 0.08,
      hue: Math.random() > 0.45 ? '130, 170, 255' : '168, 130, 255',
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle architectural grid */}
      <div className="subtle-grid absolute inset-0 opacity-60" />

      {/* Slow ambient floating gradient orbs */}
      <div className="animate-float absolute -left-32 -top-32 h-[540px] w-[540px] rounded-full bg-[#4F8BFF]/[0.075] blur-[140px]" />
      <div
        className="animate-float absolute -right-40 top-[28%] h-[620px] w-[620px] rounded-full bg-[#8B5CF6]/[0.065] blur-[150px]"
        style={{ animationDelay: '-3.5s', animationDuration: '11s' }}
      />
      <div
        className="animate-float absolute bottom-[-160px] left-[28%] h-[460px] w-[460px] rounded-full bg-[#38BDF8]/[0.045] blur-[140px]"
        style={{ animationDelay: '-1.5s', animationDuration: '13s' }}
      />

      {/* Mouse-following soft glow */}
      <div
        ref={glowRef}
        className="fixed left-0 top-0 hidden h-[640px] w-[640px] rounded-full opacity-60 transition-transform duration-300 ease-out will-change-transform lg:block"
        style={{
          background:
            'radial-gradient(circle, rgba(79, 139, 255, 0.085) 0%, rgba(139, 92, 246, 0.035) 38%, transparent 70%)',
        }}
      />

      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Subtle film grain */}
      <div className="noise-overlay" />
    </div>
  );
}
