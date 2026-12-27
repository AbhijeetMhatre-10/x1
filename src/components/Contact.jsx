import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { SOCIAL_LINKS } from '../data/projects';

const SOCIAL_ICONS = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Email: Mail,
};

const INITIAL_FORM = { name: '', email: '', message: '' };

export default function Contact() {
  const isMotionOn = useSelector((state) => state.app.isMotionOn);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      next.message = 'Share a short note (at least 12 characters).';
    }
    return next;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    // Frontend-only submission handler (drop-in ready for Web3Forms / EmailJS / Formspree)
    window.setTimeout(() => {
      setIsSubmitting(false);
      setForm(INITIAL_FORM);
      setErrors({});
      setToast({
        title: 'Message queued (demo mode)',
        detail:
          'Thanks for reaching out! Connect Web3Forms, EmailJS, or Formspree to deliver live emails.',
      });
      window.setTimeout(() => setToast(null), 5000);
    }, 650);
  };

  return (
    <footer
      id="contact"
      className="grainy relative w-full overflow-hidden border-t-2 border-[#FCB7C7]/60 bg-[#CA6180] pt-16 pb-10 text-[#F7FFE0] sm:pt-28 sm:pb-12"
    >
      {/* Decorative subtle #9ED3DC and #FCB7C7 glows */}
      <div
        className="pointer-events-none absolute -top-28 right-0 z-[1] h-[360px] w-[360px] rounded-full bg-[#9ED3DC]/25 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 z-[1] h-[300px] w-[300px] rounded-full bg-[#FCB7C7]/28 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left CTA & Socials */}
          <div className="lg:col-span-6">
            <div className="font-mono-tech mb-4 flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-[#F7FFE0] uppercase sm:text-[11px] sm:tracking-[0.26em]">
              <span className="h-[2px] w-8 bg-[#9ED3DC] sm:w-10" />
              <span>04 / Let&apos;s Connect</span>
            </div>

            <h2 className="font-ciclo hero-title-glow text-[clamp(1.75rem,4.6vw,4.15rem)] leading-[1.02] font-black tracking-[-0.03em] text-[#F7FFE0] uppercase">
              Let&apos;s Build Something{' '}
              <span className="font-normal tracking-normal normal-case text-[#9ED3DC]">
                Smart
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#F7FFE0]/92">
              Open to full-stack MERN roles, AI product collaborations, and
              freelance builds. Drop a quick brief and let&apos;s map out the
              architecture together.
            </p>

            {/* Social Links */}
            <div className="mt-10 flex flex-col gap-3 sm:max-w-md">
              {SOCIAL_LINKS.map((social) => {
                const Icon = SOCIAL_ICONS[social.label] || Mail;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.label === 'Email' ? undefined : '_blank'}
                    rel={social.label === 'Email' ? undefined : 'noreferrer'}
                    className="group flex items-center justify-between gap-3 rounded-2xl border-2 border-[#F7FFE0]/35 bg-[#F7FFE0]/12 px-4 py-3.5 backdrop-blur-sm transition-all duration-300 hover:border-[#F7FFE0] hover:bg-[#F7FFE0] hover:text-[#3B1826] sm:px-5 sm:py-4"
                  >
                    <div className="flex min-w-0 items-center gap-3 sm:gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#9ED3DC] text-[#3B1826] transition-colors group-hover:bg-[#CA6180] group-hover:text-[#F7FFE0]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-ciclo text-sm font-bold">{social.label}</p>
                        <p className="font-mono-tech truncate text-[11px] opacity-85">
                          {social.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Form on crisp #F7FFE0 surface */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border-2 border-[#FCB7C7] bg-[#F7FFE0] p-5 text-[#3B1826] shadow-[0_24px_60px_rgba(59,24,38,0.2)] sm:rounded-[28px] sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-ciclo text-lg font-black text-[#3B1826]">
                  Send a Quick Note
                </h3>
                <span className="font-mono-tech rounded-full bg-[#9ED3DC] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#3B1826] uppercase">
                  Coffee & Code? Let's Chat
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono-tech mb-1.5 block text-[11px] font-semibold tracking-[0.16em] text-[#CA6180] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    autoComplete="name"
                    className={`min-h-[46px] w-full rounded-xl border-2 bg-white px-4 py-3 text-base text-[#3B1826] placeholder-[#5E2E42]/50 transition-colors focus:border-[#CA6180] focus:outline-none sm:text-sm ${errors.name ? 'border-[#CA6180]' : 'border-[#3B1826]/12'
                      }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-[#CA6180]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono-tech mb-1.5 block text-[11px] font-semibold tracking-[0.16em] text-[#CA6180] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    className={`min-h-[46px] w-full rounded-xl border-2 bg-white px-4 py-3 text-base text-[#3B1826] placeholder-[#5E2E42]/50 transition-colors focus:border-[#CA6180] focus:outline-none sm:text-sm ${errors.email ? 'border-[#CA6180]' : 'border-[#3B1826]/12'
                      }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-[#CA6180]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-mono-tech mb-1.5 block text-[11px] font-semibold tracking-[0.16em] text-[#CA6180] uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your app idea, timeline, or role..."
                    className={`w-full resize-none rounded-xl border-2 bg-white px-4 py-3 text-base text-[#3B1826] placeholder-[#5E2E42]/50 transition-colors focus:border-[#CA6180] focus:outline-none sm:text-sm ${errors.message ? 'border-[#CA6180]' : 'border-[#3B1826]/12'
                      }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-[#CA6180]">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="font-mono-tech mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#CA6180] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[#F7FFE0] uppercase shadow-md transition-all duration-300 hover:bg-[#9ED3DC] hover:text-[#3B1826] disabled:cursor-not-allowed disabled:opacity-65"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>

        {/* Minimal Copyright Footer */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#F7FFE0]/30 pt-8 text-center sm:flex-row sm:text-left">
          <p className="font-ciclo text-xs font-bold tracking-[0.14em] text-[#F7FFE0] uppercase">
            © {new Date().getFullYear()} Abhijeet Mhatre
          </p>
          <p className="font-mono-tech text-[10px] leading-relaxed tracking-[0.12em] text-[#F7FFE0]/85 uppercase sm:text-[11px] sm:tracking-[0.14em]">
            Built with React · Vite · Tailwind v4 · Redux · Motion · Lenis · GSAP
          </p>
        </div>
      </div>

      {/* Success Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key="contact-toast"
            initial={isMotionOn ? { opacity: 0, y: 24 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={isMotionOn ? { opacity: 0, y: 16 } : { opacity: 0 }}
            role="status"
            aria-live="polite"
            className="fixed inset-x-3 bottom-3 z-[130] flex items-start gap-3 rounded-2xl border-2 border-[#CA6180] bg-[#F7FFE0] p-4 text-[#3B1826] shadow-[0_18px_50px_rgba(59,24,38,0.28)] sm:right-6 sm:bottom-5 sm:left-auto sm:max-w-sm"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#CA6180]" />
            <div>
              <p className="font-ciclo text-xs font-black tracking-wider text-[#CA6180] uppercase">
                {toast.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#3B1826]/85">
                {toast.detail}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
