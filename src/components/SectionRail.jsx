import { useEffect, useState } from 'react'

// [section id, label, icon path]. The ids match the sections on the page.
const items = [
  ['skills', 'Skills', 'M8 8l-5 4 5 4M16 8l5 4-5 4M13 5l-2 14'],
  ['projects', 'Projects', 'M4 8h16v11H4zM9 8V5h6v3M4 13h16'],
  ['activity', 'Activity', 'M5 20V12M12 20V5M19 20V9'],
  ['education', 'Education', 'M12 4L2 9l10 5 10-5-10-5zM6 11v5c3 2 9 2 12 0v-5'],
  ['writing', 'Writing', 'M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3'],
  ['contact', 'Contact', 'M4 6h16v12H4zM4 7l8 6 8-6'],
]

/* Round glass icons on the right edge. They slide in once the hero is scrolled past. */
export default function SectionRail() {
  const [show, setShow] = useState(false)
  const [active, setActive] = useState('')
  useEffect(() => {
    const check = () => {
      const hero = document.getElementById('hero')
      setShow(hero ? hero.getBoundingClientRect().bottom < window.innerHeight * 0.45 : false)
      const y = window.innerHeight * 0.5
      let current = ''
      for (const [id] of items) {
        const el = document.getElementById(id)
        if (!el) continue
        const r = el.getBoundingClientRect()
        if (r.top <= y && r.bottom > y) current = id
      }
      setActive(current)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => { window.removeEventListener('scroll', check); window.removeEventListener('resize', check) }
  }, [])
  return (
    <nav aria-label="Jump to section" aria-hidden={!show} className={`rail ${show ? 'show' : ''}`}>
      {items.map(([id, label, d], i) => (
        <a key={id} href={`#${id}`} aria-label={label} tabIndex={show ? 0 : -1} aria-current={active === id ? 'true' : undefined}
           style={{ '--i': i }} className={`ic glass ${active === id ? 'on' : ''}`}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  )
}
