import React, { useEffect, useState, useRef } from 'react';
import { useScrollLock } from './hooks/useScrollLock';
import activityData from './data/activity.json';
import projectsData from './data/projects.json';
import ParticleBackground from './ParticleBackground';
import myImage from '../Myimage/Myimage.webp';
import bgImage from '../Myimage/background.webp';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { CONTACT_EMAIL, PARALLAX_CONFIG } from './constants';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import EducationSection from './components/EducationSection';
import CertificationsSection from './components/CertificationsSection';
import BottomSection from './components/BottomSection';
import CommandPalette from './components/CommandPalette';
import Footer from './components/Footer';

// Fix Leaflet marker icon paths
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export default function App({ initialTheme, setTheme }) {
  const [time, setTime] = useState(new Date());
  const [theme, setThemeLocal] = useState(initialTheme);

  const effectiveSetTheme = (newTheme) => {
    setThemeLocal(newTheme);
    if (setTheme) setTheme(newTheme);
  };
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const [showActivity, setShowActivity] = useState(false);

  useScrollLock(cmdOpen);
  const [spotlightX, setSpotlightX] = useState(50);
  const [spotlightY, setSpotlightY] = useState(50);
  useEffect(() => {
    document.documentElement.style.setProperty('--spot-x', '50%');
    document.documentElement.style.setProperty('--spot-y', '50%');
  }, []);
  const stageRef = React.useRef(null);
  const bgRef = React.useRef(null);
  const fgRef = React.useRef(null);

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

  const handleStageMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    setSpotlightX(x);
    setSpotlightY(y);
    document.documentElement.style.setProperty('--spot-x', `${x}%`);
    document.documentElement.style.setProperty('--spot-y', `${y}%`);
    const maxTilt = PARALLAX_CONFIG.maxTilt;
    const rotateX = (0.5 - y / 100) * maxTilt;
    const rotateY = (x / 100 - 0.5) * maxTilt;
    e.currentTarget.style.transform = `perspective(${PARALLAX_CONFIG.perspective}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  };

  const handleStageLeave = (e) => {
    e.currentTarget.style.transform = `perspective(${PARALLAX_CONFIG.perspective}px) rotateX(0deg) rotateY(0deg)`;
    setSpotlightX(50);
    setSpotlightY(50);
    document.documentElement.style.setProperty('--spot-x', '50%');
    document.documentElement.style.setProperty('--spot-y', '50%');
  };

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    effectiveSetTheme(next);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = CONTACT_EMAIL;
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
    { id: 'email', label: 'Copy Email', desc: CONTACT_EMAIL, action: () => { copyEmail(); setCmdOpen(false); } },
    { id: 'certifications', label: 'Go to Certifications', desc: 'View credentials', action: () => { document.getElementById('certifications')?.scrollIntoView({ behavior: 'smooth' }); setCmdOpen(false); } },
  ];

  const filtered = commands.filter(c => c.label.toLowerCase().includes(cmdQuery.toLowerCase()));

  return (
    <div className={`page ${theme}`}>
      <ParticleBackground theme={theme} />

      <Header time={time} theme={theme} toggleTheme={toggleTheme} />

      <HeroSection
        time={time}
        myImage={myImage}
        bgImage={bgImage}
        stageRef={stageRef}
        bgRef={bgRef}
        fgRef={fgRef}
        spotlightX={spotlightX}
        spotlightY={spotlightY}
        handleStageMove={handleStageMove}
        handleStageLeave={handleStageLeave}
      />

      <ProjectsSection projectsData={projectsData} />

      <EducationSection />

      <CertificationsSection />

      <BottomSection
        showActivity={showActivity}
        setShowActivity={setShowActivity}
        copied={copied}
        copyEmail={copyEmail}
        time={time}
        activityData={activityData}
      />

      <Footer />

      <CommandPalette
        cmdOpen={cmdOpen}
        cmdQuery={cmdQuery}
        setCmdOpen={setCmdOpen}
        filtered={filtered}
      />
    </div>
  );
}
