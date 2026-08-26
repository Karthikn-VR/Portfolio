import React, { useEffect, useRef } from 'react';
import { PARALLAX_CONFIG } from '../constants';

export default function HeroSection({
  time,
  myImage,
  bgImage,
  stageRef,
  bgRef,
  fgRef,
  spotlightX,
  spotlightY,
  handleStageMove,
  handleStageLeave,
}) {
  useEffect(() => {
    const stage = stageRef.current, bg = bgRef.current, fg = fgRef.current;
    if (!stage || !bg || !fg) return;
    const AMP = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? PARALLAX_CONFIG.reducedMotionFactor : 1;
    let raf = null;
    const pointer = { x: 0, y: 0 };
    const update = () => {
      raf = null;
      const sp = Math.max(-1, Math.min(1, window.scrollY / PARALLAX_CONFIG.sweepPx));
      const px = pointer.x, py = pointer.y;
      fg.style.transform = `translate(0, 0)`;
      const z = PARALLAX_CONFIG.baseScale + (PARALLAX_CONFIG.maxScale - PARALLAX_CONFIG.baseScale) * Math.abs(sp);
      bg.style.transform = `translate(${(-px * PARALLAX_CONFIG.driftXMultiplier * AMP).toFixed(2)}px, ${(-PARALLAX_CONFIG.scrollYMultiplier * sp * AMP - py * PARALLAX_CONFIG.driftYMultiplier * AMP).toFixed(2)}px) scale(${z.toFixed(3)})`;
      const t = (sp + 1) / 2;
      const { r: r1, g: g1, b: b1 } = PARALLAX_CONFIG.tintStart;
      const { r: r2, g: g2, b: b2 } = PARALLAX_CONFIG.tintEnd;
      const r = Math.round(r1 * (1 - t) + r2 * t);
      const g = Math.round(g1 * (1 - t) + g2 * t);
      const b = Math.round(b1 * (1 - t) + b2 * t);
      const a = PARALLAX_CONFIG.tintAlpha;
      bg.style.setProperty('--bg-tint', `rgba(${r}, ${g}, ${b}, ${a})`);
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    const onMove = (e) => {
      const r = stage.getBoundingClientRect();
      pointer.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      pointer.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      schedule();
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [stageRef, bgRef, fgRef]);

  return (
    <section className="hero">
      <div className="hero-meta mono">
        <span>[ INTRO ]</span>
        <span>CS GRAD / Developer</span>
        <span>©{new Date().getFullYear()}</span>
      </div>

      <div className="hero-main">
        <div className="hero-left-col">
          <h1 className="hero-title">
            <span className="hey">Hey, I'm</span>
            <span className="berkeley-name">Karthikeyan VR</span>
          </h1>

          <div className="hero-bio">
            <p>
              I'm a recent Computer Science graduate and I have been building clean, user-friendly software with <strong>React, Python, FastAPI</strong>. Currently exploring <em>AI/ML, GenAI and RAG systems</em>.
            </p>
            <p className="sub">
              I've built <a href="https://github.com/Karthikn-VR/NexServ" target="_blank" rel="noreferrer">NexServ</a>, <a href="https://github.com/Karthikn-VR/Ai-Notes-Qa" target="_blank" rel="noreferrer">Ai-Notes-Qa</a>, <a href="https://github.com/Karthikn-VR/Games-React" target="_blank" rel="noreferrer">Games-React</a> and 60+ projects. Seeing code help people at scale is what keeps me building.
            </p>

            <div className="links">
              <a href="https://github.com/Karthikn-VR" target="_blank" rel="noreferrer" className="link-btn">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/karthikeyan-v-r-434268274/" target="_blank" rel="noreferrer" className="link-btn">LinkedIn ↗</a>
              <a href="/resume/resume.pdf" target="_blank" rel="noreferrer" className="link-btn">Resume ↗</a>
            </div>

            <div className="stack mono">
              <span>React</span><span>•</span><span>Python</span><span>•</span><span>FastAPI</span><span>•</span><span>Java</span><span>•</span><span>JavaScript</span>
            </div>
          </div>
        </div>

        <div className="hero-right-col">
          <div className="image-card">
            <div className="image-card-top mono">
              <span>PROFILE</span>
              <span>{time.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' })}</span>
            </div>
            <div className="image-card-visual" ref={stageRef} onMouseMove={handleStageMove} onMouseLeave={handleStageLeave}>
              <div className="parallax-stage">
                <div
                  ref={bgRef}
                  className="parallax-bg"
                  style={{ backgroundImage: `url(${bgImage})` }}
                />
                <div className="parallax-vignette" />
                <div className="parallax-grain" />
                <div className="parallax-spotlight" style={{ '--spot-x': `${spotlightX}%`, '--spot-y': `${spotlightY}%` }} />
                <img
                  ref={fgRef}
                  className="parallax-fg"
                  src={myImage}
                  alt="Karthikeyan VR"
                />
              </div>
            </div>
            <div className="image-card-bottom mono">
              <span>OPEN TO WORK</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
