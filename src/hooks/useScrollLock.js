import { useEffect } from 'react';

/* ============================================================================
   useScrollLock — shared scroll locking utility
   ----------------------------------------------------------------------------
   Centralizes scroll lock/unlock logic to avoid duplication across
   Preloader, Command Palette, and other overlays.
============================================================================ */

export function lockScroll() {
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';
}

export function unlockScroll() {
  document.documentElement.style.overflow = '';
  document.body.style.overflow = '';
}

/**
 * Hook to lock scroll when `shouldLock` is true, unlock when false.
 * Automatically unlocks on unmount.
 */
export function useScrollLock(shouldLock) {
  useEffect(() => {
    if (shouldLock) {
      lockScroll();
    } else {
      unlockScroll();
    }
    return () => unlockScroll();
  }, [shouldLock]);
}

export default useScrollLock;