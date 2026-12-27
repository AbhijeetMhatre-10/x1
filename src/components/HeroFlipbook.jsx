import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { HERO_FRAMES } from '../data/projects';

const BURST_INTERVAL_MS = 100;
const HOLD_DURATION_MS = 900;
const SHAKE_INTERVAL_MS = 100;

const SHAKE_OFFSETS = [
  { x: 0, y: 0, r: 0 },
  { x: -2.2, y: 1.4, r: -0.9 },
  { x: 2.1, y: -1.6, r: 0.8 },
  { x: -1.3, y: -2.0, r: 0.6 },
  { x: 1.8, y: 1.7, r: -0.7 },
  { x: -0.9, y: 1.9, r: 0.5 },
  { x: 2.4, y: 0.4, r: -1.0 },
];

export default function HeroFlipbook({ isReady }) {
  const isMotionOn = useSelector((state) => state.app.isMotionOn);
  const [frameIndex, setFrameIndex] = useState(0);
  const [shake, setShake] = useState(SHAKE_OFFSETS[0]);
  const [isHolding, setIsHolding] = useState(true);
  const baseIndexRef = useRef(0);
  const shakeIdxRef = useRef(0);

  // Infinite burst + hold loop:
  // Fast frame burst (100ms/frame) cycling through all images -> hold (900ms)
  // -> advance baseIndex = (baseIndex + 1) % images.length so each cycle holds on a different image.
  useEffect(() => {
    if (!isReady || !isMotionOn || HERO_FRAMES.length < 2) {
      setIsHolding(true);
      return undefined;
    }

    let cancelled = false;
    let timeoutId = null;

    const runCycle = () => {
      if (cancelled) return;
      const startBase = baseIndexRef.current;
      let step = 0;
      const totalSteps = HERO_FRAMES.length;
      setIsHolding(false);

      const nextBurstFrame = () => {
        if (cancelled) return;
        if (step < totalSteps) {
          const nextIdx = (startBase + step) % HERO_FRAMES.length;
          setFrameIndex(nextIdx);
          step += 1;
          timeoutId = window.setTimeout(nextBurstFrame, BURST_INTERVAL_MS);
        } else {
          setFrameIndex(startBase);
          setIsHolding(true);
          baseIndexRef.current = (startBase + 1) % HERO_FRAMES.length;
          timeoutId = window.setTimeout(runCycle, HOLD_DURATION_MS);
        }
      };

      nextBurstFrame();
    };

    timeoutId = window.setTimeout(runCycle, 420);

    return () => {
      cancelled = true;
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [isMotionOn, isReady]);

  // Continuous shake: separate 100ms interval cycling small translate(x, y) rotate(deg) offsets
  // during both burst and hold.
  useEffect(() => {
    if (!isReady || !isMotionOn) {
      setShake(SHAKE_OFFSETS[0]);
      return undefined;
    }

    const shakeTimer = window.setInterval(() => {
      shakeIdxRef.current = (shakeIdxRef.current + 1) % SHAKE_OFFSETS.length;
      setShake(SHAKE_OFFSETS[shakeIdxRef.current]);
    }, SHAKE_INTERVAL_MS);

    return () => window.clearInterval(shakeTimer);
  }, [isMotionOn, isReady]);

  const currentFrame = HERO_FRAMES[frameIndex];

  return (
    <div className="relative flex w-full items-end justify-center md:justify-end">
      {/* Arch container constrained cleanly inside its 3fr column across all breakpoints */}
      <div
        className="relative aspect-3/4 w-[min(68vw,256px)] overflow-hidden rounded-t-full border-2 border-[#FCB7C7]/80 bg-[#9ED3DC] shadow-[0_24px_70px_rgba(59,24,38,0.28)] sm:w-[min(46vw,290px)] md:w-full md:max-w-60 lg:max-w-75 xl:max-w-85"
        style={{
          transform: isMotionOn
            ? `translate3d(${shake.x}px, ${shake.y}px, 0) rotate(${shake.r}deg)`
            : 'none',
          transition: isMotionOn ? 'transform 90ms linear' : 'none',
          willChange: isMotionOn ? 'transform' : 'auto',
        }}
      >
        {/* Subtle inner arch rim */}
        <div className="pointer-events-none absolute inset-2 z-20 rounded-t-full border border-dashed border-[#CA6180]/30" />

        {/* Stacked frames for zero-flicker instant burst switching */}
        {HERO_FRAMES.map((frame, index) => (
          <img
            key={frame.src}
            src={frame.src}
            alt={frame.alt}
            loading="eager"
            decoding="sync"
            draggable={false}
            className={`absolute inset-0 h-full w-full object-cover object-top select-none ${
              index === frameIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          />
        ))}

        {/* Tactile frame indicator chip safe on narrow 200px tablet columns */}
        <div className="font-mono-tech absolute inset-x-2.5 bottom-3 z-30 flex items-center justify-between gap-1.5 rounded-full border border-[#F7FFE0]/35 bg-[#3B1826]/65 px-2.5 py-1 text-[9px] tracking-wider text-[#F7FFE0] uppercase backdrop-blur-sm sm:inset-x-3 sm:bottom-4 sm:px-3 sm:text-[10px] sm:tracking-widest">
          <span className="flex min-w-0 items-center gap-1.5">
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full mr-2 ${
                isHolding ? 'bg-[#9ED3DC]' : 'bg-[#FCB7C7]'
              }`}
            />
            <span className="truncate">{currentFrame.label}</span>
          </span>
          {/* <span className="shrink-0 tabular-nums text-[#F7FFE0]/85">
            0{frameIndex + 1}/0{HERO_FRAMES.length}
          </span> */}
        </div>
      </div>
    </div>
  );
}
