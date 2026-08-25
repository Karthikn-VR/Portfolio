import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import Preloader from './Preloader.jsx'
import './styles/base.css'
import './styles/sections.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Preloader />
    <App />
  </React.StrictMode>,
)
