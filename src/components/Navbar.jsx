import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PERSONAL } from '../data/portfolioData';
import MagneticButton from './ui/MagneticButton';

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-[100] flex justify-center px-4 pt-4 sm:px-6 sm:pt-5">
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          aria-label="Primary Navigation"
          className={`flex w-full max-w-[1160px] items-center justify-between rounded-full px-5 py-3 transition-all duration-500 sm:px-6 ${
            scrolled
              ? 'border border-white/[0.1] bg-[#0B0D14]/80 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl'
              : 'border border-white/[0.04] bg-[#08090D]/25 backdrop-blur-md'
          }`}
        >
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="group flex items-baseline font-display text-xl font-bold tracking-[-0.06em] text-ink focus:outline-none"
            aria-label="P AKASH Home"
          >
            <span>AK</span>
            <span className="text-gradient-accent transition-transform duration-300 group-hover:scale-125">
              .
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-muted hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-white/[0.12] bg-white/[0.075]"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right CTA / Mobile trigger */}
          <div className="flex items-center gap-3">
            <MagneticButton
              as="button"
              type="button"
              onClick={() => handleNavClick('contact')}
              strength={0.22}
              className="hidden items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.06] px-4 py-2 text-[12px] font-medium text-ink transition-all duration-300 hover:border-[#4F8BFF]/50 hover:bg-[#4F8BFF]/15 md:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#4F8BFF]" />
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-ink transition-colors hover:bg-white/[0.09] md:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Fullscreen Editorial Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[95] flex flex-col justify-between bg-[#08090D]/95 px-6 pb-10 pt-28 backdrop-blur-2xl md:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{
                      delay: idx * 0.055,
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between border-b border-white/[0.06] py-4 text-left font-display text-3xl font-medium tracking-[-0.03em] transition-colors ${
                      isActive ? 'text-white' : 'text-muted'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="font-mono text-xs text-subtle">0{idx + 1}</span>
                      {item.label}
                    </span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#4F8BFF] to-[#8B5CF6]" />
                    )}
                  </motion.button>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="flex flex-col gap-4 border-t border-white/[0.08] pt-6"
            >
              <div className="flex items-center gap-2 text-xs text-muted">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                <span>{PERSONAL.availability}</span>
              </div>
              <div className="flex items-center gap-5 font-mono text-xs uppercase tracking-[0.16em] text-subtle">
                <a
                  href={PERSONAL.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  GitHub ↗
                </a>
                <a
                  href={PERSONAL.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  LinkedIn ↗
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
