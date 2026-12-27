import { useEffect, useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useSelector } from 'react-redux';
import { HERO_FRAMES } from '../data/projects';

const CELL_SIZE = 54;
const GLOW_RADIUS = 110;
const MIN_DURATION = 1500;
const MAX_TIMEOUT = 4000;

export default function Preloader({ onComplete }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: -999, y: -999, active: false });
  const hasCompletedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  const isMotionOn = useSelector((state) => state.app.isMotionOn);

  const [progress, setProgress] = useState(0);
  const [statusLabel, setStatusLabel] = useState('Initializing canvas');

  const smoothScale = useSpring(0, { stiffness: 120, damping: 24, mass: 0.6 });

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    smoothScale.set(progress / 100);
  }, [progress, smoothScale]);

  // Interactive HTML5 canvas grid with #F7FFE0 subtle lines & #FCB7C7 hover glow (110px)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let rafId = null;
    let isDisposed = false;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    };

    const drawFrame = () => {
      if (isDisposed) return;
      ctx.clearRect(0, 0, width, height);

      const { x: px, y: py, active } = pointerRef.current;

      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(247, 255, 224, 0.14)';
      ctx.beginPath();
      for (let x = 0; x <= width; x += CELL_SIZE) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += CELL_SIZE) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      if (active) {
        const radial = ctx.createRadialGradient(px, py, 0, px, py, GLOW_RADIUS);
        radial.addColorStop(0, 'rgba(252, 183, 199, 0.36)');
        radial.addColorStop(0.55, 'rgba(252, 183, 199, 0.12)');
        radial.addColorStop(1, 'rgba(252, 183, 199, 0)');
        ctx.fillStyle = radial;
        ctx.beginPath();
        ctx.arc(px, py, GLOW_RADIUS, 0, Math.PI * 2);
        ctx.fill();

        const startCol = Math.max(0, Math.floor((px - GLOW_RADIUS) / CELL_SIZE));
        const endCol = Math.min(Math.ceil(width / CELL_SIZE), Math.ceil((px + GLOW_RADIUS) / CELL_SIZE));
        const startRow = Math.max(0, Math.floor((py - GLOW_RADIUS) / CELL_SIZE));
        const endRow = Math.min(Math.ceil(height / CELL_SIZE), Math.ceil((py + GLOW_RADIUS) / CELL_SIZE));

        for (let col = startCol; col <= endCol; col += 1) {
          for (let row = startRow; row <= endRow; row += 1) {
            const gx = col * CELL_SIZE;
            const gy = row * CELL_SIZE;
            const dist = Math.hypot(gx - px, gy - py);
            if (dist <= GLOW_RADIUS) {
              const alpha = (1 - dist / GLOW_RADIUS) * 0.92;
              ctx.fillStyle = `rgba(252, 183, 199, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(gx, gy, 1.8 + (1 - dist / GLOW_RADIUS) * 2.5, 0, Math.PI * 2);
              ctx.fill();

              if (dist <= GLOW_RADIUS * 0.95) {
                ctx.strokeStyle = `rgba(252, 183, 199, ${(alpha * 0.62).toFixed(3)})`;
                ctx.lineWidth = 1.2;
                ctx.strokeRect(gx + 0.5, gy + 0.5, CELL_SIZE, CELL_SIZE);
              }
            }
          }
        }
      }
    };

    const tick = () => {
      if (isDisposed) return;
      drawFrame();
      if (isMotionOn) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMove = (event) => {
      const point = event.touches ? event.touches[0] : event;
      if (!point) return;
      pointerRef.current = { x: point.clientX, y: point.clientY, active: true };
      if (!isMotionOn) drawFrame();
    };

    const handleLeave = () => {
      pointerRef.current = { ...pointerRef.current, active: false };
      if (!isMotionOn) drawFrame();
    };

    resize();
    if (isMotionOn) {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('touchmove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      isDisposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('touchmove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [isMotionOn]);

  // Smooth progress & exit race logic
  useEffect(() => {
    let isDisposed = false;
    let exitTimer = null;
    let progressRaf = null;
    const startTime = performance.now();

    const animateProgress = (now) => {
      if (isDisposed || hasCompletedRef.current) return;
      const elapsed = now - startTime;
      const ratio = Math.min(0.95, elapsed / MIN_DURATION);
      const eased = Math.round((1 - (1 - ratio) ** 2.4) * 95);
      setProgress((prev) => (eased > prev ? eased : prev));
      if (elapsed < MAX_TIMEOUT) {
        progressRaf = window.requestAnimationFrame(animateProgress);
      }
    };

    progressRaf = window.requestAnimationFrame(animateProgress);

    const fontsReady =
      document.fonts && document.fonts.ready
        ? document.fonts.ready
          .then(() => {
            if (!isDisposed) setStatusLabel('Typography ready');
          })
          .catch(() => undefined)
        : Promise.resolve();

    const imagesReady = Promise.all(
      HERO_FRAMES.map(
        (frame) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => resolve(false);
            img.src = frame.src || frame;
          }),
      ),
    ).then(() => {
      if (!isDisposed) setStatusLabel('Flipbook warmed');
    });

    const minTimer = new Promise((resolve) => {
      window.setTimeout(resolve, MIN_DURATION);
    });

    const maxTimeout = new Promise((resolve) => {
      window.setTimeout(resolve, MAX_TIMEOUT);
    });

    Promise.race([Promise.all([fontsReady, imagesReady, minTimer]), maxTimeout]).then(
      () => {
        if (isDisposed || hasCompletedRef.current) return;
        hasCompletedRef.current = true;
        if (progressRaf) window.cancelAnimationFrame(progressRaf);
        setProgress(100);
        setStatusLabel('Ready');
        exitTimer = window.setTimeout(() => {
          if (onCompleteRef.current) {
            onCompleteRef.current();
          }
        }, 260);
      },
    );

    return () => {
      isDisposed = true;
      if (progressRaf) window.cancelAnimationFrame(progressRaf);
      if (exitTimer) window.clearTimeout(exitTimer);
    };
  }, []);

  return (
    <motion.div
      initial={{ y: '0%' }}
      exit={{
        y: '-100%',
        transition: isMotionOn
          ? { duration: 0.72, ease: [0.76, 0, 0.24, 1] }
          : { duration: 0.01 },
      }}
      style={{ willChange: 'transform' }}
      className="grainy fixed inset-0 z-100 flex h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[#CA6180] py-6 text-[#F7FFE0]"
      role="status"
      aria-live="polite"
      aria-label="Loading Abhijeet Mhatre portfolio"
    >
      {/* Interactive HTML5 Canvas Grid */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-5 h-full w-full"
      />

      {/* Decorative subtle arch accents in #9ED3DC & #FCB7C7 */}
      <div
        className="pointer-events-none absolute bottom-0 z-6 h-[44vh] w-[min(86vw,520px)] rounded-t-full border border-dashed border-[#F7FFE0]/28"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute z-6 h-85 w-85 rounded-full bg-[#FCB7C7]/16 blur-3xl sm:h-115 sm:w-115"
        aria-hidden="true"
      />

      {/* Center Display */}
      <div className="relative z-20 flex w-full max-w-xl flex-col items-center px-6 text-center">
        <span className="font-mono-tech mb-4 inline-flex items-center gap-2 rounded-full border border-[#F7FFE0]/45 bg-[#9ED3DC]/18 px-3 py-1 text-[9.5px] tracking-[0.2em] text-[#F7FFE0] uppercase sm:mb-5 sm:px-3.5 sm:text-[10px] sm:tracking-[0.26em]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#9ED3DC]" />
          AI Full-Stack MERN Portfolio
        </span>

        <h1 className="font-ciclo hero-title-glow text-[clamp(1.8rem,7vw,4.2rem)] leading-[1.02] font-black tracking-tight text-[#F7FFE0] uppercase">
          Abhijeet
          <br />
          <span className="font-normal tracking-normal normal-case text-[#FCB7C7]">
            Mhatre
          </span>
        </h1>

        {/* Smooth #F7FFE0 Progress Bar */}
        <div className="mt-6 w-full max-w-62.5 sm:mt-9 sm:max-w-85">
          <div className="h-1 w-full overflow-hidden rounded-full bg-[#F7FFE0]/22 p-px">
            <motion.div
              className="h-full origin-left rounded-full bg-[#F7FFE0] shadow-[0_0_16px_rgba(247,255,224,0.9)]"
              style={{ scaleX: smoothScale }}
            />
          </div>

          <div className="font-mono-tech mt-3 flex items-center justify-between text-[11px] tracking-widest text-[#F7FFE0]/88 uppercase">
            <span>{statusLabel}</span>
            <span className="tabular-nums text-[#9ED3DC]">{progress}%</span>
          </div>
        </div>
      </div>

      <p className="font-mono-tech relative z-20 mt-8 hidden text-[10px] tracking-[0.24em] text-[#F7FFE0]/72 uppercase sm:mt-12 sm:block">
        Move cursor across the grid
      </p>
    </motion.div>
  );
}
