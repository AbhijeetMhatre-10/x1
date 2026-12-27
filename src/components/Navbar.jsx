import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import MotionToggle from './MotionToggle';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Stack', href: '#stack' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (event, href) => {
    event.preventDefault();
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(href);
    } else {
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'border-b border-[#FCB7C7]/50 bg-[#CA6180]/94 shadow-[0_8px_28px_rgba(59,24,38,0.14)] backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-14 max-w-360 items-center justify-between gap-1.5 px-3 sm:h-18 sm:gap-3 sm:px-6 lg:px-10"
      >
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="font-ciclo inline-flex shrink-0 items-center gap-1.5 rounded-full px-1 text-sm font-black tracking-[0.12em] text-[#F7FFE0] uppercase transition-opacity hover:opacity-85 sm:gap-2 sm:text-lg"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#9ED3DC] shadow-[0_0_10px_#9ED3DC] sm:h-2.5 sm:w-2.5" />
          <span>ABHI</span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-0.5 rounded-full border border-[#F7FFE0]/35 bg-[#CA6180]/40 px-1.5 py-1.5 backdrop-blur-md md:flex lg:gap-1 lg:px-2">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-mono-tech rounded-full px-2.5 py-1.5 text-[10px] font-medium tracking-[0.12em] text-[#F7FFE0] uppercase transition-colors hover:bg-[#F7FFE0] hover:text-[#3B1826] lg:px-3.5 lg:text-[11px]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div className="hidden sm:block">
            <MotionToggle />
          </div>
          <div className="sm:hidden">
            <MotionToggle compact />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#F7FFE0]/55 bg-[#F7FFE0]/15 text-[#F7FFE0] transition-colors hover:bg-[#F7FFE0] hover:text-[#3B1826] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown + Click-Outside Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              key="nav-backdrop"
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-x-0 top-14 bottom-0 z-[-1] bg-[#3B1826]/35 backdrop-blur-[2px] sm:top-18 md:hidden"
            />
            <motion.div
              key="nav-drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="max-h-[calc(100svh-3.5rem)] overflow-y-auto border-b border-[#FCB7C7]/50 bg-[#CA6180] px-4 pt-2 pb-5 shadow-xl md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="font-ciclo flex min-h-12 items-center rounded-xl px-4 py-3 text-sm font-bold tracking-[0.12em] text-[#F7FFE0] uppercase transition-colors hover:bg-[#F7FFE0] hover:text-[#3B1826]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
