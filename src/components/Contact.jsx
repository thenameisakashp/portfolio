import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PERSONAL } from '../data/portfolioData';
import { triggerResumeDownload } from '../utils/downloadResume';
import MagneticButton from './ui/MagneticButton';
import RevealText from './ui/RevealText';

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setSubmitted(true);
  };

  const formattedMessage = `Name: ${form.name}\nEmail: ${form.email}${
    form.subject ? `\nSubject: ${form.subject}` : ''
  }\n\n${form.message}`;

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const mailtoUrl = `mailto:${PERSONAL.email}?subject=${encodeURIComponent(
    form.subject || `Portfolio Inquiry from ${form.name}`
  )}&body=${encodeURIComponent(formattedMessage)}`;

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="relative px-5 pb-20 pt-24 sm:px-8 sm:pb-24 sm:pt-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="hairline-divider mb-20 sm:mb-24" />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy & Direct Channels */}
          <div className="lg:col-span-5">
            <span className="section-eyebrow">Get In Touch</span>

            <RevealText className="mt-5">
              <h2 className="font-display text-[clamp(2.35rem,4.9vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-ink">
                Have an idea?
              </h2>
            </RevealText>
            <RevealText delay={0.1}>
              <h2 className="font-display text-[clamp(2.35rem,4.9vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-gradient-accent">
                Let&apos;s build something.
              </h2>
            </RevealText>

            <p className="mt-6 max-w-[430px] text-[15.5px] leading-[1.75] text-muted">
              Open to software engineering internships, collaborative projects, hackathons, and meaningful conversations around Python, backend systems, and AI.
            </p>

            {/* Social & Action Cards */}
            <div className="mt-9 space-y-3">
              <a
                href={PERSONAL.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-card glow-border group flex items-center justify-between rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#4F8BFF]/12 text-[#7CA8FF] transition-transform duration-300 group-hover:scale-110">
                    <Linkedin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ink">LinkedIn</p>
                    <p className="font-mono text-[11px] text-subtle">
                      Connect with P Akash
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
              </a>

              <a
                href={PERSONAL.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="glass-card glow-border group flex items-center justify-between rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.05] text-ink transition-transform duration-300 group-hover:scale-110">
                    <Github className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-ink">GitHub</p>
                    <p className="font-mono text-[11px] text-subtle">
                      github.com/{PERSONAL.githubUsername}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
              </a>

              <div className="glass-card glow-border group flex items-center justify-between rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5">
                <a
                  href={`mailto:${PERSONAL.email}`}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#8B5CF6]/12 text-[#C4B5FD] transition-transform duration-300 group-hover:scale-110">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-ink">Email</p>
                    <p className="truncate font-mono text-[11px] text-subtle">
                      {PERSONAL.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="ml-2 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-subtle transition-colors hover:border-[#4F8BFF]/40 hover:text-ink"
                  title="Copy email"
                >
                  {emailCopied ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Resume Download */}
            <div className="mt-7">
              <MagneticButton
                as="button"
                type="button"
                onClick={triggerResumeDownload}
                strength={0.2}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/[0.14] bg-white/[0.04] px-6 py-3 text-sm font-medium text-ink transition-all hover:border-[#4F8BFF]/50 hover:bg-[#4F8BFF]/12"
              >
                <Download className="h-4 w-4 text-[#4F8BFF] transition-transform group-hover:translate-y-0.5" />
                <span>Download Resume (PDF)</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right Interactive Contact Form */}
          <motion.div
            id="contact-form"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="glass-card relative overflow-hidden rounded-3xl p-6 sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#4F8BFF]/10 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-[#8B5CF6]/10 blur-3xl"
              />

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative flex flex-col items-start py-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/12 text-emerald-300">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.025em] text-ink">
                    Message drafted and ready.
                  </h3>
                  <p className="mt-2.5 max-w-[500px] text-[14.5px] leading-[1.7] text-muted">
                    Thanks, <span className="text-ink">{form.name}</span>. Click below to open your email app addressed to{' '}
                    <span className="text-ink">{PERSONAL.email}</span> or copy the formatted message.
                  </p>

                  <pre className="mt-5 w-full overflow-x-auto whitespace-pre-wrap rounded-2xl border border-white/[0.08] bg-[#080A10] p-4 font-mono text-xs leading-relaxed text-muted">
                    {formattedMessage}
                  </pre>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-[#08090D] hover:bg-white"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-2 rounded-full border border-[#4F8BFF]/40 bg-[#4F8BFF]/12 px-5 py-2.5 text-sm font-medium text-ink hover:bg-[#4F8BFF]/20"
                    >
                      <Copy className="h-4 w-4 text-[#7CA8FF]" />
                      <span>{copied ? 'Copied!' : 'Copy Message'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-full border border-white/[0.1] px-5 py-2.5 text-sm font-medium text-muted hover:text-ink"
                    >
                      Write Another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Alex Sharma"
                        className={`w-full rounded-xl border bg-[#0A0C12]/80 px-4 py-3 text-sm text-ink placeholder:text-subtle/60 transition-colors focus:outline-none ${
                          errors.name
                            ? 'border-rose-500/60 focus:border-rose-400'
                            : 'border-white/[0.09] focus:border-[#4F8BFF]/60'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle"
                      >
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={`w-full rounded-xl border bg-[#0A0C12]/80 px-4 py-3 text-sm text-ink placeholder:text-subtle/60 transition-colors focus:outline-none ${
                          errors.email
                            ? 'border-rose-500/60 focus:border-rose-400'
                            : 'border-white/[0.09] focus:border-[#4F8BFF]/60'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Internship Opportunity / Project Collaboration"
                      className="w-full rounded-xl border border-white/[0.09] bg-[#0A0C12]/80 px-4 py-3 text-sm text-ink placeholder:text-subtle/60 transition-colors focus:border-[#4F8BFF]/60 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-mono text-[10.5px] uppercase tracking-[0.18em] text-subtle"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your idea, role, or project..."
                      className={`w-full resize-none rounded-xl border bg-[#0A0C12]/80 px-4 py-3 text-sm text-ink placeholder:text-subtle/60 transition-colors focus:outline-none ${
                        errors.message
                          ? 'border-rose-500/60 focus:border-rose-400'
                          : 'border-white/[0.09] focus:border-[#4F8BFF]/60'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="font-mono text-[11px] text-subtle">
                      Direct to {PERSONAL.email}
                    </p>
                    <MagneticButton
                      as="button"
                      type="submit"
                      strength={0.22}
                      className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-[#08090D] shadow-[0_0_32px_rgba(79,139,255,0.2)] transition-all hover:bg-white hover:shadow-[0_0_45px_rgba(79,139,255,0.35)]"
                    >
                      <span>Send Message</span>
                      <Send className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.75 }}
          className="mt-24 text-center sm:mt-28"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-subtle">
            {PERSONAL.name}
          </p>
          <p className="mx-auto mt-3 max-w-[780px] font-display text-[clamp(1.6rem,3.4vw,2.75rem)] font-medium leading-[1.16] tracking-[-0.03em] text-ink">
            &ldquo;{PERSONAL.closingStatement}&rdquo;
          </p>
        </motion.div>
      </div>
    </section>
  );
}
