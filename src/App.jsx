import React, { useEffect, useState, useRef } from 'react';
import activityData from './data/activity.json';
import projectsData from './data/projects.json';
import ParticleBackground from './ParticleBackground';
import myImage from '../Myimage/Myimage.webp';
import bgImage from '../Myimage/background.webp';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet marker icon paths
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const skills = [
  { cat: 'Languages', items: ['Python', 'Java', 'JavaScript', 'SQL'] },
  { cat: 'Frontend', items: ['React', 'HTML', 'CSS', 'Bootstrap/Tailwind'] },
  { cat: 'Backend', items: ['FastAPI', 'REST APIs'] },
  { cat: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  { cat: 'Tools', items: ['Git', 'GitHub', 'Docker', 'VS Code'] },
  { cat: 'Cloud/Deployment', items: ['Vercel', 'Render', 'AWS'] },
];

/* accent tint per project card — drives the cover gradient */
const CARD_TINTS = ['#9db8ff', '#c9a8ff', '#ffb98a', '#7fd4c9', '#ffd6e8', '#ffe9c9'];

export default function App() {
  const [time, setTime] = useState(new Date());
  // init from localStorage directly — no white flash for dark-theme visitors
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') || 'light'; } catch { return 'light'; }
  });
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [showActivity, setShowActivity] = useState(false);
  const [spotlightX, setSpotlightX] = useState(50);
  const [spotlightY, setSpotlightY] = useState(50);
  const stageRef = React.useRef(null);
  const bgRef = React.useRef(null);
  const fgRef = React.useRef(null);

  // Global scroll unlock failsafe — ensure scroll is always enabled
  useEffect(() => {
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  }, []);

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen(o => !o);
      }
      if (e.key === 'Escape') setCmdOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Parallax — foreground (portrait) stays STATIC so the cutout never clips.
  // Only the background layer drifts + zooms for subtle depth.
  // Card also tilts on hover (handled by handleStageMove/handleStageLeave)
  // Background also gets a subtle color tint shift based on scroll
  useEffect(() => {
    const stage = stageRef.current, bg = bgRef.current, fg = fgRef.current;
    if (!stage || !bg || !fg) return;
    const AMP = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.4 : 1;
    let raf = null;
    const SWEEP = 450; // px of scrolling for the full depth sweep
    const pointer = { x: 0, y: 0 };
    const update = () => {
      raf = null;
      const sp = Math.max(-1, Math.min(1, window.scrollY / SWEEP)); // scroll progress
      const px = pointer.x, py = pointer.y; // -1 → 1 across the photo
      // foreground: STATIC — never moves, never crops
      fg.style.transform = `translate(0, 0)`;
      // background: subtle parallax drift + gentle zoom (1.04 → 1.10)
      const z = 1.04 + 0.06 * Math.abs(sp);
      bg.style.transform = `translate(${(-px * 7 * AMP).toFixed(2)}px, ${(-14 * sp * AMP - py * 6 * AMP).toFixed(2)}px) scale(${z.toFixed(3)})`;
      // scroll-tint: warm (amber) at top → cool (teal) as you scroll down
      // Apply to the bg element (which has background-color: var(--bg-tint))
      const t = (sp + 1) / 2; // 0 at top, 1 at bottom
      const r = Math.round(255 * (1 - t) + 0 * t);
      const g = Math.round(165 * (1 - t) + 180 * t);
      const b = Math.round(0 * (1 - t) + 200 * t);
      const a = 0.07;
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
  }, []);

  // Card 3D tilt on hover + spotlight follows mouse
  const handleStageMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setSpotlightX(x);
    setSpotlightY(y);
    // Tilt: rotateX = (0.5 - y/100) * maxTilt, rotateY = (x/100 - 0.5) * maxTilt
    const maxTilt = 8; // degrees
    const rotateX = (0.5 - y / 100) * maxTilt;
    const rotateY = (x / 100 - 0.5) * maxTilt;
    e.currentTarget.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  };

  const handleStageLeave = (e) => {
    // Reset tilt and spotlight
    e.currentTarget.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    setSpotlightX(50);
    setSpotlightY(50);
  };

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    localStorage.setItem('theme', next);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('karthikeyanvr17@gmail.com');
    } catch {
      /* clipboard unavailable (permission / insecure context) — degrade quietly */
      const ta = document.createElement('textarea');
      ta.value = 'karthikeyanvr17@gmail.com';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch { /* no-op */ }
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const commands = [
    { id: 'projects', label: 'Go to Projects', desc: 'View selected works', action: () => { document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); setCmdOpen(false); } },
    { id: 'github', label: 'Open GitHub', desc: 'Karthikn-VR', action: () => { window.open('https://github.com/Karthikn-VR', '_blank', 'noopener'); setCmdOpen(false); } },
    { id: 'linkedin', label: 'Open LinkedIn', desc: 'Connect', action: () => { window.open('https://www.linkedin.com/in/karthikeyan-v-r-434268274/', '_blank', 'noopener'); setCmdOpen(false); } },
    { id: 'email', label: 'Copy Email', desc: 'karthikeyanvr17@gmail.com', action: () => { copyEmail(); setCmdOpen(false); } },
  ];

  const filtered = commands.filter(c => c.label.toLowerCase().includes(cmdQuery.toLowerCase()));

  return (
    <div className={`page ${theme}`}>
      <ParticleBackground theme={theme} />
      <div className="hairline" />

      <header className="header">
        <div className="header-left">
          <span className="logo">VR</span>
        </div>
        <nav className="nav">
          <a href="#projects">PROJECTS</a>
          <a href="#education">EDUCATION</a>
          <button onClick={toggleTheme} className="theme-btn mono">{theme === 'light' ? 'DARK' : 'LIGHT'}</button>
        </nav>
        <div className="header-right">
          <span className="mono">{time.toLocaleTimeString('en-IN', { hour12: false, timeZone: 'Asia/Kolkata' })} IST — CHENNAI</span>
        </div>
      </header>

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

      <section className="projects" id="projects">
        <div className="section-head mono">
          <span>SELECTED WORKS / 01—06</span>
          <a href="https://github.com/Karthikn-VR?tab=repositories" target="_blank" rel="noreferrer">VIEW ALL ↗</a>
        </div>

        <div className="projects-cards">
          {projectsData.map((p, idx) => (
            <div key={p.n} className={`project-card ${p.demo ? 'has-demo' : ''}`}>
              <div className="project-card-img">
                {p.image && (
                  <img
                    src={p.image}
                    alt={p.title}
                    className="project-card-image"
                    loading="lazy"
                  />
                )}
                <div className="project-card-overlay" />
                <div className="project-card-top mono">
                  <span>{p.n}</span>
                  <span>{p.year}</span>
                </div>
              </div>
              <h3 className="project-card-title">{p.title}</h3>
              <p className="project-card-desc">{p.desc}</p>
              <div className="project-card-tags mono">
                {p.tags.map(t => <span key={t}>{t}</span>)}
              </div>
              <div className="project-card-links single">
                <a href={p.href} target="_blank" rel="noreferrer" className="gh-link">GitHub ↗</a>
              </div>

              {p.demo && (
                <a href={p.demo} target="_blank" rel="noreferrer" className="demo-overlay">
                  <div className="demo-overlay-bg" />
                  <span className="demo-overlay-text">Live Demo ↗</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="education" id="education">
        <div className="section-head mono">
          <span>EDUCATION</span>
          <span>2020 — 2026</span>
        </div>
        <div className="edu-grid">
          <div className="edu-card">
            <div className="edu-top mono">
              <span>01 — B.E</span>
              <span>CHENNAI, IN</span>
            </div>
            <div className="edu-main">
              <h3>SA Engineering College</h3>
              <p className="edu-degree">B.E Computer Science and Engineering</p>
              <div className="edu-meta mono">
                <span>2022 — 2026</span>
                <span>•</span>
                <span>CGPA 8.6 / 10</span>
              </div>
            </div>
            <a
              className="edu-foot mono"
              href="https://saec.ac.in/"
              target="_blank"
              rel="noreferrer"
              aria-label="S.A. Engineering College website"
            >
              <span>SAEC • ANNA UNIVERSITY</span>
              <span>↗</span>
            </a>
          </div>

          <div className="edu-card">
            <div className="edu-top mono">
              <span>02 — HSC</span>
              <span>CHENNAI, IN</span>
            </div>
            <div className="edu-main">
              <h3>ICF Higher Secondary School</h3>
              <p className="edu-degree">12th Standard — Computer Science</p>
              <div className="edu-meta mono">
                <span>2020 — 2022</span>
                <span>•</span>
                <span>73%</span>
              </div>
            </div>
            <a
              className="edu-foot mono"
              href="https://hss.icfschools.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="ICF Higher Secondary School website"
            >
              <span>ICF HSS • CHENNAI</span>
              <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="bottom">
        {/* Technical Skills morph - only text changes, card outline stays */}
        <div
          className={`block full morph-outer ${showActivity ? 'show-activity' : ''}`}
          role="button"
          tabIndex={0}
          aria-pressed={showActivity}
          aria-label="Toggle between technical skills and recent activity"
          onClick={() => setShowActivity(!showActivity)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setShowActivity(!showActivity);
            }
          }}
        >
          <div className="block-head mono">
            <span>{showActivity ? 'RECENT ACTIVITY' : 'TECHNICAL SKILLS'}</span>
            <span className="mono small press-hint">{showActivity ? 'PRESS → SKILLS' : 'PRESS → ACTIVITY'}</span>
          </div>
          
          <div className="morph-content">
            <div className="skills-view">
              <div className="skills-grid">
                {skills.map(s => (
                  <div key={s.cat} className="skill-row">
                    <span className="skill-cat mono">{s.cat}:</span>
                    <span className="skill-items">{s.items.join(', ')}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="activity-view">
              <div className="activity-list">
                {activityData.map((item, i) => (
                  <div key={i} className="activity">
                    <span className="c-dot" />
                    <div className="activity-content">
                      <span className="activity-repo">{item.repo}:</span>
                      <span className="activity-msg">{item.message}</span>
                    </div>
                    <span className="c-meta mono">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bottom-second-row">
          <div className="block accent small">
            <div className="block-head mono"><span>LET'S CONNECT</span></div>
            <p>Always open to interesting projects and conversations. Currently in Chennai, open to remote.</p>
            <div className="mail-row">
              <a href="mailto:karthikeyanvr17@gmail.com" className="mail-link">karthikeyanvr17@gmail.com</a>
              <button onClick={copyEmail} className="copy-btn mono">{copied ? 'COPIED!' : 'COPY'}</button>
            </div>
            <a href="mailto:karthikeyanvr17@gmail.com" className="cta">Say hello →</a>
          </div>

          <div className="block large">
            <div className="block-head mono"><span>BASED IN</span><span>{time.toLocaleDateString('en-GB', { timeZone: 'Asia/Kolkata' })}</span></div>
            <div className="location">
              <div className="loc-big">Chennai, Tamil Nadu</div>
              <div className="loc-sub mono">Chennai, India • GMT+5:30</div>
              <div className="loc-avail mono">OPEN TO WORK • Freelance • Full-time • Remote</div>
              <div className="loc-map" style={{ height: '180px', borderRadius: '6px', overflow: 'hidden' }}>
                <MapContainer
                  center={[13.0827, 80.2707]}
                  zoom={11}
                  zoomControl={false}
                  scrollWheelZoom={false}
                  dragging={false}
                  doubleClickZoom={false}
                  boxZoom={false}
                  keyboard={false}
                  tap={false}
                  style={{ height: '100%', width: '100%' }}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <Marker position={[13.0827, 80.2707]}>
                    <Popup>Chennai, Tamil Nadu</Popup>
                  </Marker>
                </MapContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer mono">
        <span>©{new Date().getFullYear()} KARTHIKEYAN VR</span>
        <span>BUILT WITH REACT</span>
        <span>CHENNAI, IN</span>
      </footer>

      <div className="hairline bottom" />

      {cmdOpen && (
        <div className="cmd-overlay" onClick={() => setCmdOpen(false)}>
          <div className="cmd-box" onClick={e => e.stopPropagation()}>
            <div className="cmd-input-wrap">
              <span className="cmd-icon">⌘</span>
              <input
                autoFocus
                placeholder="Type a command..."
                value={cmdQuery}
                onChange={e => setCmdQuery(e.target.value)}
                className="cmd-input"
              />
              <span className="cmd-esc mono" onClick={() => setCmdOpen(false)}>ESC</span>
            </div>
            <div className="cmd-list">
              {filtered.map(c => (
                <button key={c.id} onClick={c.action} className="cmd-item">
                  <div className="cmd-item-left">
                    <span className="cmd-label">{c.label}</span>
                    <span className="cmd-desc mono">{c.desc}</span>
                  </div>
                  <span className="cmd-arrow">↗</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
