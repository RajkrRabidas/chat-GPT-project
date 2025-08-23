import React, { useEffect, useState } from 'react'

const ThemeToggle = () => {
  const [theme, setTheme] = useState(() => {
    try{
      return localStorage.getItem('theme')
    }catch{ return null }
  })

  useEffect(() => {
    const apply = (value) => {
      if(value){
        document.documentElement.setAttribute('data-theme', value)
      } else {
        document.documentElement.removeAttribute('data-theme')
      }
    }
    apply(theme)
  }, [theme])

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try{ localStorage.setItem('theme', next) }catch{}
  }

  return (
    <button aria-label="Toggle theme" onClick={toggle} className="theme-toggle">
      {theme === 'dark' ? '🌙 Dark' : theme === 'light' ? '☀️ Light' : '🖥️ System'}
    </button>
  )
}

export default ThemeToggle
