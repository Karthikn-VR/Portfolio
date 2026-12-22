import React, { useState, useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import Preloader from './Preloader.jsx'
import ErrorBoundary from './ErrorBoundary'
import './styles/base.css'
import './styles/sections.css'
import './styles/certifications.css'

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') || 'light'; } catch { return 'light'; }
  });

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <ErrorBoundary>
      <React.StrictMode>
        <Preloader initialTheme={theme} />
        <App initialTheme={theme} setTheme={setTheme} />
      </React.StrictMode>
    </ErrorBoundary>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<ThemeProvider />)
