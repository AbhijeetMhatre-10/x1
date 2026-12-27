import { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setReady } from './store/appSlice';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechMarquee from './components/TechMarquee';
import Projects from './components/Projects';
import Contact from './components/Contact';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const dispatch = useDispatch();
  const isMotionOn = useSelector((state) => state.app.isMotionOn);
  const isReady = useSelector((state) => state.app.isReady);
  const lenisRef = useRef(null);

  // Sync Lenis smooth scroll with GSAP ScrollTrigger & global isMotionOn toggle
  useEffect(() => {
    if (!isMotionOn) {
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const rafTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isMotionOn]);

  // Lock page scrolling & pause Lenis while preloader is active
  useEffect(() => {
    if (!isReady) {
      document.body.style.overflow = 'hidden';
      lenisRef.current?.stop();
    } else {
      document.body.style.overflow = '';
      lenisRef.current?.start();
      const raf = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
      return () => window.cancelAnimationFrame(raf);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isReady]);

  const handlePreloaderComplete = useCallback(() => {
    dispatch(setReady(true));
  }, [dispatch]);

  const handleNavigate = useCallback(
    (href) => {
      const target = document.querySelector(href);
      if (!target) return;
      if (lenisRef.current && isMotionOn) {
        lenisRef.current.scrollTo(target, { offset: 0 });
      } else {
        target.scrollIntoView({ behavior: isMotionOn ? 'smooth' : 'auto' });
      }
    },
    [isMotionOn],
  );

  return (
    <MotionConfig reducedMotion={isMotionOn ? 'user' : 'always'}>
      <div className="min-h-screen w-full overflow-x-clip bg-[#CA6180] text-[#F7FFE0]">
        <CustomCursor />

        <AnimatePresence mode="wait">
          {!isReady && <Preloader key="site-preloader" onComplete={handlePreloaderComplete} />}
        </AnimatePresence>

        <Navbar onNavigate={handleNavigate} />

        <main>
          <Hero onExplore={handleNavigate} />
          <About />
          <TechMarquee />
          <Projects />
        </main>

        <Contact />
      </div>
    </MotionConfig>
  );
}
