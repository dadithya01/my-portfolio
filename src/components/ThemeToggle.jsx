import { useState } from 'react'
import { flushSync } from 'react-dom'

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const toggle = (e) => {
    const root = document.documentElement
    const next = !dark
    try { localStorage.setItem('portfolio-theme', next ? 'dark' : 'light') } catch { /* storage unavailable */ }
    const apply = () => { root.classList.toggle('dark', next); setDark(next) }
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('theme-anim')
      apply()
      setTimeout(() => root.classList.remove('theme-anim'), 450)
      return
    }
    // the new theme spreads out as a circle from the button
    const x = e.clientX || window.innerWidth - 40
    const y = e.clientY || 40
    const t = document.startViewTransition(() => flushSync(apply))
    t.ready.then(() => {
      const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 650, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' })
    }).catch(() => {})
  }
  return (
    <button onClick={toggle} aria-pressed={dark} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} className="pill pill-light h-10 w-10 p-0!">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {dark
          ? <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4M12 8a4 4 0 100 8 4 4 0 000-8z" />
          : <path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z" />}
      </svg>
    </button>
  )
}
