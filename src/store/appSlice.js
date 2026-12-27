import { createSlice } from '@reduxjs/toolkit';

const getInitialMotion = () => {
  if (typeof window === 'undefined') return true;
  const saved = window.localStorage.getItem('abhi_motion_on');
  if (saved !== null) return saved === 'true';
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const initialState = {
  isMotionOn: getInitialMotion(),
  isReady: false,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    toggleMotion: (state) => {
      state.isMotionOn = !state.isMotionOn;
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('abhi_motion_on', String(state.isMotionOn));
      }
    },
    setMotion: (state, action) => {
      state.isMotionOn = Boolean(action.payload);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem('abhi_motion_on', String(state.isMotionOn));
      }
    },
    setReady: (state, action) => {
      state.isReady = action.payload === undefined ? true : Boolean(action.payload);
    },
  },
});

export const { toggleMotion, setMotion, setReady } = appSlice.actions;
export default appSlice.reducer;
