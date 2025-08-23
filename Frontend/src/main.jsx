import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Apply theme preference before React mounts to avoid flicker
try{
  const saved = localStorage.getItem('theme')
  if(saved === 'light' || saved === 'dark'){
    document.documentElement.setAttribute('data-theme', saved)
  } else {
    // follow system: if prefers dark, apply dark variables (handled by CSS media query)
    document.documentElement.removeAttribute('data-theme')
  }
}catch(e){ /* ignore */ }

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
