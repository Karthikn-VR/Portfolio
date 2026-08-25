import React, { useEffect, useRef, useState } from 'react';
import './styles/preloader.css';

/* ============================================================================
   PRELOADER — typewriter → ONE single upward sweep → portfolio revealed
   ----------------------------------------------------------------------------
   Every element moves EXACTLY ONCE. Plays in full on every page load:

     1. "karthikeyan vr" types out on the themed backdrop
     2. the wave: backdrop slides up and away WHILE the eight columns make
        their single upward pass through the screen (staggered left →
        right). The portfolio is revealed progressively as they move —
        the rectangles are the mask. No stop, no second leg, no pause.
     3. when the last column has passed, the portfolio is already fully
        visible. Nothing happens after — the overlay just unmounts.

   Light theme → white backdrop + black columns. Dark theme → vice-versa.
   (Reads the same `theme` key the portfolio itself uses.)

   Self-contained overlay: fixed, z-index 9999, unmounts itself when done.
   Only integration point remains the single mount in main.jsx.
   Esc skips (no click-to-skip — clicks used to interrupt the sequence).
============================================================================ */

const NAME = 'karthikeyan vr';
const COLS = 8;

/* timeline (ms) */
const TYPE_MS = 65;                          // per character → 910ms to type
const TYPE_HOLD = 300;                       // beat after the name completes
const WAVE_AT = NAME.length * TYPE_MS + TYPE_HOLD;  // single motion starts
const COL_DUR = 1200;                        // each column's ONE sweep
const COL_DELAY = 80;
const COL_STEP = 70;
const DONE_AT = WAVE_AT + COL_DELAY + (COLS - 1) * COL_STEP + COL_DUR + 80;

export default function Preloader() {
  const [typed, setTyped] = useState(0);
  const [wave, setWave] = useState(false);
  const [done, setDone] = useState(false);       // reduced-motion fade only
  const [visible, setVisible] = useState(true);
  const timers = useRef([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  const later = (fn, ms) => { timers.current.push(setTimeout(fn, ms)); };

  const finish = () => setVisible(false);

  // Unlock scroll as soon as the preloader is done (visible → false)
  useEffect(() => {
    if (!visible) {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
  }, [visible]);

  useEffect(() => {
    // lock scroll while the overlay is up
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
      setTyped(NAME.length);
      later(() => setDone(true), 700);
      later(finish, 1050);
    } else {
      // 1 · type the name
      for (let i = 1; i <= NAME.length; i++) later(() => setTyped(i), i * TYPE_MS);
      // 2 · the wave: backdrop leaves, columns make their single pass
      later(() => setWave(true), WAVE_AT);
      // 3 · nothing after — portfolio is already fully visible
      later(finish, DONE_AT);
    }

    // Failsafe: force-unlock scroll after max 5 seconds no matter what
    const failsafe = setTimeout(() => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }, 5000);

    return () => {
      clearTimers();
      clearTimeout(failsafe);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Esc to skip
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        clearTimers();
        setDone(true);
        later(finish, 320);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  // use the same theme the portfolio itself saved
  let dark = false;
  try { dark = localStorage.getItem('theme') === 'dark'; } catch { /* noop */ }

  const cls = [
    'kv-preloader',
    dark ? 'kv-preloader--dark' : '',
    wave ? 'kv-preloader--wave' : '',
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
