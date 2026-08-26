import React, { useEffect, useRef, useState } from 'react';
import { useScrollLock } from './hooks/useScrollLock';
import './styles/preloader.css';

/* ============================================================================
   PRELOADER — typewriter → upward sweep → portfolio revealed
   ----------------------------------------------------------------------------
   Every element moves EXACTLY ONCE. Plays in full on every page load:

       1. "karthikeyan vr" types out on the themed backdrop
       2. THE SWEEP: backdrop slides up and away while the eight columns
          rise from below the screen and exit above it, staggered left →
          right. The portfolio is revealed progressively from bottom to
          top as they pass. The name fades at ~60% through the sweep.
       3. Once the last column has passed, the overlay unmounts.

   Light theme → white backdrop + black columns. Dark theme → vice-versa.
   (Reads the same `theme` key the portfolio itself uses.)

   Self-contained overlay: fixed, z-index 9999, unmounts itself when done.
   Only integration point remains the single mount in main.jsx.
   Esc skips (no click-to-skip — clicks used to interrupt the sequence).
============================================================================ */

const NAME = 'Karthikeyan VR';
const COLS = 8;

/* timeline (ms) */
const TYPE_MS = 65;                          // per character → 910ms to type
const TYPE_HOLD = 300;                       // beat after the name completes
const WAVE_AT = NAME.length * TYPE_MS + TYPE_HOLD;  // single motion starts
const COL_DUR = 1200;                        // each column's ONE sweep
const COL_DELAY = 80;
const COL_STEP = 70;
const DONE_AT = WAVE_AT + COL_DELAY + (COLS - 1) * COL_STEP + COL_DUR + 80;
const WAVE_DUR = DONE_AT - WAVE_AT;
const NAME_FADE_AT = WAVE_AT + Math.round(WAVE_DUR * 0.6);

export default function Preloader({ initialTheme }) {
  const [typed, setTyped] = useState(0);
  const [wave, setWave] = useState(false);
  const [nameDone, setNameDone] = useState(false);
  const [done, setDone] = useState(false);       // reduced-motion fade only
  const [visible, setVisible] = useState(true);
  const timers = useRef([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const later = (fn, ms) => { timers.current.push(setTimeout(fn, ms)); };

  const finish = () => setVisible(false);

  // Lock scroll while preloader is visible
  useScrollLock(visible);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
      setTyped(NAME.length);
      later(() => setDone(true), 700);
      later(finish, 1050);
    } else {
      // 1 · type the name
      for (let i = 1; i <= NAME.length; i++) later(() => setTyped(i), i * TYPE_MS);
      // 2 · the sweep: backdrop leaves, columns rise from below and exit above
      later(() => setWave(true), WAVE_AT);
      // 3 · name fades at 60% through the sweep, then overlay unmounts
      later(() => setNameDone(true), NAME_FADE_AT);
      later(finish, DONE_AT + 300);
    }

    return () => {
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Esc to skip
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        clearTimers();
        setWave(true);
        later(() => setNameDone(true), 280);
        later(finish, 580);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  // use the theme passed from parent (ThemeProvider)
  const dark = initialTheme === 'dark';

  const cls = [
    'kv-preloader',
    dark ? 'kv-preloader--dark' : '',
    wave ? 'kv-preloader--wave' : '',
    nameDone ? 'kv-preloader--name-done' : '',
    done ? 'kv-preloader--done' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className={cls} role="status" aria-label="Loading portfolio">
      <div className="kv-preloader__bg" aria-hidden="true" />
      <div className="kv-preloader__cols" aria-hidden="true">
        {Array.from({ length: COLS }, (_, i) => (
          <span key={i} className="kv-preloader__col" style={{ '--i': i }} />
        ))}
      </div>
      <div className="kv-preloader__name" aria-hidden="true">
        {NAME.slice(0, typed)}
        <span className="kv-preloader__caret" />
      </div>
    </div>
  );
}
