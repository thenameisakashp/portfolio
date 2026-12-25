import { motion } from 'framer-motion';
import {
  Camera,
  CheckCircle2,
  Compass,
  MapPin,
  Mic,
  Navigation,
  ScanFace,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

function AttendanceMockup() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0E17] p-4 sm:p-5">
      {/* Top chrome */}
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-subtle">
        <span className="inline-flex items-center gap-1.5 text-[#7CA8FF]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          YuNet · SFace Engine
        </span>
        <span className="inline-flex items-center gap-1">
          <Camera className="h-3 w-3" /> Live Mode
        </span>
      </div>

      {/* Central Vision Viewport */}
      <div className="relative my-3 flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-white/[0.07] bg-gradient-to-b from-[#101524] to-[#080A11]">
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(rgba(79,139,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(79,139,255,0.12) 1px, transparent 1px)',
            backgroundSize: '26px 26px',
          }}
        />

        {/* Animated scan bar */}
        <motion.div
          animate={{ y: ['-110%', '220%'] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-0 right-0 top-0 h-10 bg-gradient-to-b from-transparent via-[#4F8BFF]/25 to-transparent"
        />

        {/* Corner reticle brackets */}
        <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
          <span className="absolute left-0 top-0 h-5 w-5 rounded-tl-md border-l-2 border-t-2 border-[#4F8BFF]" />
          <span className="absolute right-0 top-0 h-5 w-5 rounded-tr-md border-r-2 border-t-2 border-[#4F8BFF]" />
          <span className="absolute bottom-0 left-0 h-5 w-5 rounded-bl-md border-b-2 border-l-2 border-[#8B5CF6]" />
          <span className="absolute bottom-0 right-0 h-5 w-5 rounded-br-md border-b-2 border-r-2 border-[#8B5CF6]" />

          <ScanFace className="h-14 w-14 text-[#7CA8FF]/85 drop-shadow-[0_0_24px_rgba(79,139,255,0.5)] sm:h-16 sm:w-16" />

          {/* Biometric node dots */}
          <span className="absolute left-[34%] top-[38%] h-1.5 w-1.5 rounded-full bg-[#4F8BFF] shadow-[0_0_8px_#4F8BFF]" />
          <span className="absolute right-[34%] top-[38%] h-1.5 w-1.5 rounded-full bg-[#4F8BFF] shadow-[0_0_8px_#4F8BFF]" />
          <span className="absolute bottom-[30%] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6]" />
        </div>

        {/* Status badge */}
        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-[9.5px] text-emerald-300">
          <UserCheck className="h-3 w-3" /> Verified · Recorded
        </div>
        <div className="absolute bottom-3 right-3 rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[9.5px] text-muted">
          SQLite Sync
        </div>
      </div>

      {/* Bottom mini bars */}
      <div className="grid grid-cols-3 gap-2">
        {['Timetable Sync', 'Admin Panel', 'Auto / Manual'].map((label) => (
          <div
            key={label}
            className="flex items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.025] py-1.5 font-mono text-[9.5px] text-muted"
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

function BharatVaniMockup() {
  const langs = ['ಕನ್ನಡ', 'हिन्दी', 'English', 'தமிழ்', 'తెలుగు'];
  const bars = [26, 48, 72, 92, 64, 86, 52, 78, 44, 68, 38, 56, 30];

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0E17] p-4 sm:p-5">
      {/* Header */}
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em]">
        <span className="inline-flex items-center gap-1.5 text-[#A78BFA]">
          <Mic className="h-3 w-3" /> Voice-First Intake
        </span>
        <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 text-[9px] text-muted">
          FastAPI · Docker
        </span>
      </div>

      {/* Soundwave Core */}
      <div className="relative my-3 flex flex-1 flex-col items-center justify-center overflow-hidden rounded-xl border border-white/[0.07] bg-gradient-to-br from-[#121329] via-[#0B0E18] to-[#0E1626] px-4">
        <div className="pointer-events-none absolute h-36 w-36 rounded-full bg-gradient-to-r from-[#4F8BFF]/25 to-[#8B5CF6]/25 blur-[50px]" />

        <div className="relative flex h-20 items-center justify-center gap-1.5 sm:gap-2">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              animate={{
                height: [`${h * 0.45}%`, `${h}%`, `${h * 0.55}%`],
              }}
              transition={{
                duration: 1.8 + (i % 4) * 0.28,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.08,
              }}
              className="w-1.5 rounded-full bg-gradient-to-t from-[#4F8BFF] via-[#7C6BFF] to-[#A78BFA]"
            />
          ))}
        </div>

        {/* Multilingual pills */}
        <div className="relative mt-5 flex flex-wrap items-center justify-center gap-1.5">
          {langs.map((l, idx) => (
            <span
              key={l}
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${
                idx === 0
                  ? 'border border-[#4F8BFF]/40 bg-[#4F8BFF]/15 text-[#93C5FD]'
                  : 'border border-white/[0.08] bg-white/[0.04] text-muted'
              }`}
            >
              {l}
            </span>
          ))}
        </div>
      </div>

      {/* Workflow tags */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { icon: MapPin, label: 'Geo Tag' },
          { icon: ShieldCheck, label: 'Tracked' },
          { icon: CheckCircle2, label: 'Admin Flow' },
        ].map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-white/[0.06] bg-white/[0.025] py-1.5 font-mono text-[9.5px] text-muted"
          >
            <Icon className="h-3 w-3 text-[#7CA8FF]" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CampusMockup() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0E17] p-4 sm:p-5">
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.16em] text-subtle">
        <span className="inline-flex items-center gap-1.5 text-[#7CA8FF]">
          <Compass className="h-3 w-3" /> Campus Map
        </span>
        <span>Route Preview</span>
      </div>

      <div className="relative my-3 flex-1 overflow-hidden rounded-xl border border-white/[0.07] bg-[#090C14]">
        <svg viewBox="0 0 360 180" className="h-full w-full">
          {/* Subtle campus architectural blocks */}
          <rect x="28" y="24" width="84" height="44" rx="6" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.09)" />
          <rect x="138" y="18" width="94" height="52" rx="6" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.09)" />
          <rect x="256" y="28" width="76" height="46" rx="6" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.09)" />
          <rect x="44" y="106" width="104" height="48" rx="6" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.09)" />
          <rect x="184" y="102" width="132" height="54" rx="6" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.09)" />

          {/* Glowing pathfinding route */}
          <motion.path
            d="M 70 86 L 122 86 L 122 130 L 166 130 L 166 86 L 288 86 L 288 52"
            fill="none"
            stroke="url(#routeGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0.25 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.8, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
          />
          <defs>
            <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#4F8BFF" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>

          {/* Origin & Destination Beacons */}
          <circle cx="70" cy="86" r="6" fill="#4F8BFF" />
          <circle cx="70" cy="86" r="12" fill="none" stroke="#4F8BFF" strokeOpacity="0.4" />
          <circle cx="288" cy="52" r="6" fill="#8B5CF6" />
          <circle cx="288" cy="52" r="12" fill="none" stroke="#8B5CF6" strokeOpacity="0.45" />
        </svg>

        <div className="absolute bottom-2.5 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#0B0E17]/90 px-2.5 py-1 font-mono text-[9.5px] text-ink">
          <Navigation className="h-3 w-3 text-[#4F8BFF]" /> Active Wayfinding
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[9.5px] text-subtle">
        <span>Academic Blocks · Labs · Library</span>
        <span className="text-[#A78BFA]">Campus Utility</span>
      </div>
    </div>
  );
}

function PortfolioMockup() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#08090D] p-4 sm:p-5">
      {/* Mini browser header */}
      <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        <span className="font-mono text-[9.5px] text-subtle">AK. · Editorial System</span>
        <span className="h-1.5 w-1.5 rounded-full bg-[#4F8BFF]" />
      </div>

      {/* Editorial mini layout */}
      <div className="relative my-3 flex flex-1 flex-col justify-center overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-[#0F121D] to-[#08090D] p-5">
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-tr from-[#4F8BFF]/25 to-[#8B5CF6]/25 blur-2xl" />
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-subtle">
          P AKASH · Portfolio
        </p>
        <p className="mt-2 font-display text-2xl font-semibold leading-none tracking-[-0.04em] text-ink">
          BUILDING <span className="text-gradient-accent">MATTER.</span>
        </p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <div className="h-10 rounded-lg border border-white/[0.07] bg-white/[0.03]" />
          <div className="h-10 rounded-lg border border-[#4F8BFF]/25 bg-[#4F8BFF]/10" />
          <div className="h-10 rounded-lg border border-[#8B5CF6]/25 bg-[#8B5CF6]/10" />
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[9.5px] text-subtle">
        <span>React · Motion · Lenis</span>
        <span className="text-[#7CA8FF]">Dark Aesthetic</span>
      </div>
    </div>
  );
}

export default function ProjectVisual({ type }) {
  switch (type) {
    case 'attendance':
      return <AttendanceMockup />;
    case 'bharatvani':
      return <BharatVaniMockup />;
    case 'campus':
      return <CampusMockup />;
    case 'portfolio':
    default:
      return <PortfolioMockup />;
  }
}
