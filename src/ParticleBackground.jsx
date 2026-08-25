import React, { useEffect, useRef, useState } from 'react';

/* ============================================================================
   PARTICLE BACKGROUND — drifting dots only (no galaxy)
   ----------------------------------------------------------------------------
   Fixed full-viewport canvas (z-index 0) with pointer-events:none so
   clicks, hovers, command palette and card tilts pass straight through.
============================================================================ */

const SHOW_IN_LIGHT = false;

export default function ParticleBackground({ theme }) {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const particleColor = theme === 'dark' ? '#ffffff' : '#0a0a0a';
  const particleOpacity = theme === 'dark' ? 0.6 : 0.35;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    /* the cosmic background is a dark-theme feature — light mode stays
       clean (flip SHOW_IN_LIGHT above to bring it back) */
    if (prefersReducedMotion || (theme === 'light' && !SHOW_IN_LIGHT)) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particleArray = [];

    const resize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const initParticles = () => {
      const count = Math.min(120, Math.floor((width * height) / 12000));
      particleArray = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
      }));
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particleArray.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = particleColor;
        ctx.globalAlpha = p.alpha * particleOpacity;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    const onResize = () => {
      resize();
      initParticles();
    };

    resize();
    initParticles();
    animate();

    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', onResize);
    };
  }, [theme, particleColor, particleOpacity, prefersReducedMotion]);

  const hidden = prefersReducedMotion || (theme === 'light' && !SHOW_IN_LIGHT);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        touchAction: 'none',
        display: hidden ? 'none' : 'block',
      }}
      aria-hidden="true"
    />
  );
}