import { useDispatch, useSelector } from 'react-redux';
import { Sparkles, PauseCircle } from 'lucide-react';
import { toggleMotion } from '../store/appSlice';

export default function MotionToggle({ compact = false }) {
  const dispatch = useDispatch();
  const isMotionOn = useSelector((state) => state.app.isMotionOn);

  return (
    <button
      type="button"
      onClick={() => dispatch(toggleMotion())}
      aria-pressed={isMotionOn}
      aria-label={`Toggle animations, currently ${isMotionOn ? 'on' : 'off'}`}
      className={`group inline-flex cursor-pointer items-center gap-1.5 rounded-full border transition-all duration-300 ${compact ? 'px-2.5 py-1 text-[10px]' : 'px-3.5 py-1.5 text-xs'
        } font-mono-tech font-medium tracking-wider uppercase select-none ${isMotionOn
          ? 'border-[#F7FFE0]/75 bg-[#F7FFE0] text-[#3B1826] shadow-[0_4px_16px_rgba(59,24,38,0.16)] hover:bg-[#9ED3DC] hover:border-[#9ED3DC]'
          : 'border-[#FCB7C7]/75 bg-[#FCB7C7]/35 text-[#F7FFE0] hover:bg-[#FCB7C7] hover:text-[#3B1826]'
        }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full transition-colors ${isMotionOn
            ? 'bg-[#CA6180] shadow-[0_0_8px_#CA6180]'
            : 'bg-[#F7FFE0]/70'
          }`}
      />
      <span className="whitespace-nowrap">
        Motion: <strong>{isMotionOn ? 'ON' : 'OFF'}</strong>
      </span>
    </button>
  );
}
