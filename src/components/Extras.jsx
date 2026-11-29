import { useEffect, useRef, useState } from 'react'

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Frosted-glass back-to-top button. The rocket launches off the screen while the page scrolls up. */
export function BackToTop() {
  const [show, setShow] = useState(false)
  const [phase, setPhase] = useState('') // '' | 'launch' | 'land'
  const timers = useRef([])
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const t = timers.current
    return () => { window.removeEventListener('scroll', onScroll); t.forEach(clearTimeout) }
  }, [])
  const go = () => {
    const rm = reduced()
    window.scrollTo({ top: 0, behavior: rm ? 'auto' : 'smooth' })
    if (rm) return
    setPhase('launch')
    timers.current.push(setTimeout(() => {
      setPhase('land')
      timers.current.push(setTimeout(() => setPhase(''), 550))
    }, 1100))
  }
  return (
    <button onClick={go} aria-label="Back to top" tabIndex={show ? 0 : -1} className={`btt glass ${show ? 'show' : ''} ${phase}`}>
      <svg viewBox="56 8 88 120" aria-hidden="true">
        <g className="rk">
          <path d="M100 18 C122 36 124 68 116 84 H84 C76 68 78 36 100 18Z" />
          <circle cx="100" cy="50" r="8" />
          <path d="M84 72 L68 94 L84 88 M116 72 L132 94 L116 88" />
          <path className="fl" d="M92 92 Q100 118 108 92" />
        </g>
      </svg>
    </button>
  )
}

/* Tiny hand-drawn shapes pop out wherever the page is clicked. */
const SHAPES = [
  'M12 2 Q13 10 22 12 Q13 14 12 22 Q11 14 2 12 Q11 10 12 2Z',
  'M12 4 V20 M4 12 H20',
  'M4 16 C8 4 16 4 14 12 C12 18 20 18 20 8',
  'M12 5 A7 7 0 1 1 11.9 5',
  'M3 14 L8 8 L13 16 L18 8 L22 14',
  'M12 20 C4 14 3 8 7 6 C10 5 12 8 12 8 C12 8 14 5 17 6 C21 8 20 14 12 20Z',
]
const NS = 'http://www.w3.org/2000/svg'

export function ClickDoodles({ count = 7 }) {
  useEffect(() => {
    const onClick = (e) => {
      if (reduced()) return
      const box = document.createElement('div')
      box.className = 'dd'
      box.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`
      let done = 0
      for (let i = 0; i < count; i++) {
        const size = 14 + Math.random() * 10
        const a = (i / count) * Math.PI * 2 + Math.random() * 0.6
        const d = 34 + Math.random() * 36
        const dx = Math.cos(a) * d, dy = Math.sin(a) * d
        const svg = document.createElementNS(NS, 'svg')
        svg.setAttribute('viewBox', '0 0 24 24')
        svg.setAttribute('width', size); svg.setAttribute('height', size)
        svg.style.left = `${-size / 2}px`; svg.style.top = `${-size / 2}px`
        const path = document.createElementNS(NS, 'path')
        path.setAttribute('d', SHAPES[Math.floor(Math.random() * SHAPES.length)])
        path.setAttribute('pathLength', '1')
        path.style.strokeDasharray = '1'
        svg.appendChild(path); box.appendChild(svg)
        const dur = 750 + Math.random() * 350
        const rot = (Math.random() - 0.5) * 90
        path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0, offset: 0.4 }, { strokeDashoffset: 0 }], { duration: dur, fill: 'forwards' })
        svg.animate([
          { transform: 'translate(0,0) scale(.3) rotate(0deg)', opacity: 1 },
          { transform: `translate(${dx}px,${dy}px) scale(1) rotate(${rot}deg)`, opacity: 1, offset: 0.65 },
          { transform: `translate(${dx * 1.15}px,${dy * 1.15}px) scale(.9) rotate(${rot * 1.2}deg)`, opacity: 0 },
        ], { duration: dur, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' }).onfinish = () => { if (++done === count) box.remove() }
      }
      document.body.appendChild(box)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [count])
  return null
}
