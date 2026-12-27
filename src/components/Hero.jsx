import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import HeroFlipbook from './HeroFlipbook';

export default function Hero({ onExplore }) {
  const isMotionOn = useSelector((state) => state.app.isMotionOn);
  const isReady = useSelector((state) => state.app.isReady);

  const revealVariants = {
    hidden: { y: 90, opacity: 0 },
    visible: (delay = 0) => ({
      y: 0,
      opacity: 1,
      transition: isMotionOn
        ? {
            duration: 0.9,
            delay,
            ease: [0.16, 1, 0.3, 1],
          }
        : { duration: 0.01 },
    }),
  };

  return (
    <section
      id="hero"
      className="grainy relative flex min-h-svh w-full items-center overflow-hidden bg-[#CA6180] pt-20 pb-10 text-[#F7FFE0] sm:pt-24 sm:pb-14 md:pt-28 md:pb-16"
    >
      {/* Subtle Concentric Dashed Arches behind center */}
      <div
        className="pointer-events-none absolute inset-0 z-0 flex items-end justify-center overflow-hidden"
        aria-hidden="true"
      >
        <div className="arch-dash absolute bottom-0 h-[52svh] w-[min(92vw,560px)] rounded-t-full border opacity-65" />
        <div className="arch-dash absolute bottom-0 h-[68svh] w-[min(120vw,820px)] rounded-t-full border opacity-45" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:gap-10 sm:px-6 md:grid-cols-[minmax(0,7fr)_minmax(0,3fr)] md:gap-8 lg:px-10">
        {/* Left (70%): Role Badge, Titles, and CTAs */}
        <div className="flex min-w-0 flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.65, delay: 0.05, ease: 'easeOut' }}
            className="font-mono-tech mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-[#FCB7C7]/55 bg-[#3B1826]/22 px-3 py-1.5 text-[9.5px] tracking-[0.16em] text-[#F7FFE0] uppercase backdrop-blur-sm sm:mb-5 sm:px-3.5 sm:text-xs sm:tracking-[0.22em]"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#9ED3DC]" aria-hidden="true" />
            <span className="truncate">AI Full-Stack MERN Developer</span>
          </motion.div>

          <div className="w-full overflow-hidden py-1">
            <motion.p
              custom={0.12}
              initial="hidden"
              animate={isReady ? 'visible' : 'hidden'}
              variants={revealVariants}
              className="font-ciclo hero-title-glow text-[clamp(1.55rem,5.4vw,2.6rem)] leading-[1.02] font-normal tracking-[-0.02em] text-[#F7FFE0] select-none md:text-[clamp(1.85rem,3.6vw,3.6rem)]"
            >
              Hello! I am
            </motion.p>
          </div>

          <div className="w-full overflow-hidden py-1">
            <motion.h1
              custom={0.22}
              initial="hidden"
              animate={isReady ? 'visible' : 'hidden'}
              variants={revealVariants}
              className="font-ciclo hero-title-glow whitespace-nowrap text-[clamp(1.9rem,8.4vw,3.8rem)] leading-[0.94] font-black tracking-[-0.03em] text-[#F7FFE0] uppercase select-none md:text-[clamp(2.2rem,5vw,5.4rem)] lg:text-[clamp(3rem,6.1vw,6.1rem)]"
            >
              ABHIJEET
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, delay: 0.4, ease: 'easeOut' }}
            className="mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <a
              href="#projects"
              onClick={(e) => {
                if (onExplore) {
                  e.preventDefault();
                  onExplore('#projects');
                }
              }}
              className="group inline-flex min-h-11.5 w-full items-center justify-center gap-2 rounded-full bg-[#F7FFE0] px-6 py-3 text-xs font-bold tracking-[0.14em] text-[#3B1826] uppercase shadow-[0_12px_32px_rgba(59,24,38,0.22)] transition-transform duration-300 hover:-translate-y-0.5 hover:bg-[#9ED3DC] sm:w-auto sm:text-sm"
            >
              <span>View Selected Work</span>
              <ArrowDownRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                if (onExplore) {
                  e.preventDefault();
                  onExplore('#contact');
                }
              }}
              className="font-mono-tech inline-flex min-h-11.5 w-full items-center justify-center gap-2 rounded-full border border-[#FCB7C7]/70 bg-[#3B1826]/18 px-5 py-3 text-xs font-medium tracking-[0.14em] text-[#F7FFE0] uppercase backdrop-blur-sm transition-colors hover:bg-[#FCB7C7] hover:text-[#3B1826] sm:w-auto"
            >
              <span>Start a Project</span>
            </a>
          </motion.div>
        </div>

        {/* Right (30%): Moving Flipbook Images */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={
            isReady
              ? { opacity: 1, scale: 1, y: 0 }
              : { opacity: 0, scale: 0.92, y: 24 }
          }
          transition={
            isMotionOn
              ? { duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1] }
              : { duration: 0.01 }
          }
          className="flex w-full min-w-0 items-center justify-center md:justify-end"
        >
          <HeroFlipbook isReady={isReady} />
        </motion.div>
      </div>
    </section>
  );
}
