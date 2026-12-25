import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PERSONAL } from '../data/portfolioData';

export default function Footer({ onNavigate }) {
  return (
    <footer className="relative border-t border-white/[0.06] px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-6 md:flex-row">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-display text-lg font-bold tracking-[-0.06em] text-ink"
          >
            AK<span className="text-gradient-accent">.</span>
          </button>
          <span className="h-3.5 w-[1px] bg-white/[0.12]" />
          <p className="font-mono text-[11px] text-subtle">
            © {new Date().getFullYear()} {PERSONAL.name}
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-[12.5px] text-muted">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="transition-colors hover:text-ink"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Socials & Back to top */}
        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PERSONAL.email}`}
            aria-label="Email P Akash"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-muted transition-all hover:border-[#8B5CF6]/50 hover:text-ink"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-muted transition-all hover:border-[#4F8BFF]/50 hover:text-ink"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-muted transition-all hover:border-[#8B5CF6]/50 hover:text-ink"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Back to top"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-ink transition-all hover:border-[#4F8BFF]/60 hover:bg-[#4F8BFF]/15"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
