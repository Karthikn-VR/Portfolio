import React from 'react';

export default function Header({ time, theme, toggleTheme }) {
  return (
    <header className="header">
      <div className="header-left">
        <span className="logo">VR</span>
      </div>
      <nav className="nav">
        <a href="#projects">PROJECTS</a>
        <a href="#education">EDUCATION</a>
        <a href="#certifications">CERTIFICATIONS</a>
        <button onClick={toggleTheme} className="theme-btn mono" aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}>{theme === 'light' ? 'DARK' : 'LIGHT'}</button>
      </nav>
      <div className="header-right">
        <span className="mono">{time.toLocaleTimeString('en-IN', { hour12: false, timeZone: 'Asia/Kolkata' })} IST — CHENNAI</span>
      </div>
    </header>
  );
}
