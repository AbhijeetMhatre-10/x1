import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useSelector } from 'react-redux';

export default function CustomCursor() {
  const isMotionOn = useSelector((state) => state.app.isMotionOn);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState('default'); // default | link | project | gallery
  const [label, setLabel] = useState('');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 42, mass: 0.2 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 42, mass: 0.2 });
  const ringX = useSpring(mouseX, { stiffness: 260, damping: 28, mass: 0.55 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 28, mass: 0.55 });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

    const sync = () => {
      const shouldEnable = finePointer.matches && isMotionOn;
      setEnabled(shouldEnable);
      document.documentElement.classList.toggle('custom-cursor-active', shouldEnable);
    };

    sync();
    finePointer.addEventListener('change', sync);
    return () => {
      finePointer.removeEventListener('change', sync);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, [isMotionOn]);

  useEffect(() => {
    if (!enabled) return undefined;

    const handleMove = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      if (!visible) setVisible(true);

      const target = event.target instanceof Element ? event.target : null;
      if (!target) {
        setMode('default');
        setLabel('');
        return;
      }

      const cursorEl = target.closest('[data-cursor]');
      if (cursorEl) {
        const nextMode = cursorEl.getAttribute('data-cursor') || 'link';
        const nextLabel = cursorEl.getAttribute('data-cursor-label') || '';
        setMode(nextMode);
        setLabel(nextLabel);
        return;
      }

      if (target.closest('a, button, [role="button"], input, textarea, select')) {
        setMode('link');
        setLabel('');
        return;
      }

      setMode('default');
      setLabel('');
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
    };
  }, [enabled, mouseX, mouseY, visible]);

  if (!enabled) return null;

  const isPill = mode === 'gallery' || mode === 'project';
  const ringWidth = isPill ? 92 : mode === 'link' ? 50 : 34;
  const ringHeight = isPill ? 36 : mode === 'link' ? 50 : 34;

  const ringBg =
    mode === 'gallery'
      ? '#CA6180'
      : mode === 'project'
        ? '#9ED3DC'
        : mode === 'link'
          ? 'rgba(252, 183, 199, 0.28)'
          : 'rgba(247, 255, 224, 0.12)';

  const ringBorder =
    mode === 'gallery'
      ? '#F7FFE0'
      : mode === 'project'
        ? '#3B1826'
        : mode === 'link'
          ? '#CA6180'
          : '#F7FFE0';

  return (
    <>
      {/* Outer Spring Ring / Morphing Label Pill */}
      <motion.div
        aria-hidden="true"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: ringWidth,
          height: ringHeight,
          opacity: visible ? 1 : 0,
          backgroundColor: ringBg,
          borderColor: ringBorder,
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        className="pointer-events-none fixed top-0 left-0 z-200 flex items-center justify-center rounded-full border-2 shadow-[0_6px_24px_rgba(59,24,38,0.22)] backdrop-blur-[2px]"
      >
        {isPill && (
          <span
            className={`font-mono-tech text-[10px] font-bold tracking-[0.16em] uppercase whitespace-nowrap ${
              mode === 'gallery' ? 'text-[#F7FFE0]' : 'text-[#3B1826]'
            }`}
          >
            {label || (mode === 'gallery' ? 'ZOOM ↗' : 'VIEW ↗')}
          </span>
        )}
      </motion.div>

      {/* Crisp Inner Dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && !isPill ? 1 : 0,
          scale: mode === 'link' ? 0.55 : 1,
        }}
        transition={{ duration: 0.14 }}
        className="pointer-events-none fixed top-0 left-0 z-201 h-2 w-2 rounded-full bg-[#CA6180] ring-1 ring-[#F7FFE0]"
      />
    </>
  );
}

