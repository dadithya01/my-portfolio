import { useEffect, useRef, useState } from 'react'

/* Hand-drawn doodles. Each one draws itself when it scrolls into view. */
function Draw({ viewBox, className = '', base = 0, preserve, sw = 2, children }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    let off = () => {}
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const start = () => setOn(true)
      if (document.documentElement.classList.contains('ready')) start()
      else { window.addEventListener('intro-done', start, { once: true }); off = () => window.removeEventListener('intro-done', start) }
    }, { threshold: 0.4 })
    io.observe(ref.current)
    return () => { io.disconnect(); off() }
  }, [])
  return (
    <svg ref={ref} viewBox={viewBox} preserveAspectRatio={preserve} aria-hidden="true" focusable="false"
      className={`sk pointer-events-none text-ink ${on ? 'go' : ''} ${className}`} style={{ '--base': `${base}s`, '--sw': sw }}>
      {children}
    </svg>
  )
}
const P = ({ d, dl = 0, className = '', style }) => (
  <path className={`sk-d ${className}`} pathLength="1" d={d} style={{ '--dl': `${dl}s`, ...style }} />
)

export const Underline = ({ className, base }) => (
  <Draw viewBox="10 0 180 30" className={className} base={base}>
    <P d="M18 8 C40 0 52 16 78 8 S116 0 140 9 S172 2 184 6" />
    <P dl={0.6} d="M32 20 C70 14 110 22 168 16" />
  </Draw>
)

export const Arrow = ({ className, base }) => (
  <Draw viewBox="10 8 100 110" className={className} base={base}>
    <P d="M20 38 C50 12 98 18 98 58 C98 78 70 96 92 105" />
    <P dl={0.9} d="M83 97 L94 106 L81 112" />
  </Draw>
)

export const Laptop = ({ className, base }) => (
  <Draw viewBox="30 32 140 88" className={className} base={base}>
    <P d="M60 100 V40 H140 V100 Z" />
    <P dl={0.4} d="M44 100 H156 L164 112 H36 Z" />
    <P dl={0.9} d="M72 56 H98" />
    <P dl={1.2} d="M80 68 H124" />
    <P dl={1.5} d="M80 80 H108" />
    <P dl={1.8} d="M72 90 H90" />
  </Draw>
)

export const Sparkles = ({ className, base }) => (
  <Draw viewBox="0 0 160 160" className={className} base={base}>
    <P className="twinkle" d="M30 30 Q32 52 54 54 Q32 56 30 78 Q28 56 6 54 Q28 52 30 30Z" />
    <P className="twinkle" dl={0.4} d="M130 124 Q131 138 144 139 Q131 140 130 154 Q129 140 116 139 Q129 138 130 124Z" />
    <P className="twinkle" dl={0.8} d="M24 122 Q25 132 34 133 Q25 134 24 144 Q23 134 14 133 Q23 132 24 122Z" />
    <P dl={1.1} d="M118 14 V26 M112 20 H124" />
  </Draw>
)

export const Coffee = ({ className, base }) => (
  <Draw viewBox="40 20 120 110" className={className} base={base}>
    <P d="M60 70 H130 V100 Q130 116 112 116 H78 Q60 116 60 100 Z" />
    <P dl={0.4} d="M130 78 Q154 78 152 94 Q150 106 128 104" />
    <P dl={0.7} d="M48 122 H142" />
    <P className="steam" dl={1} d="M80 58 C70 48 90 40 80 28" />
    <P className="steam" dl={1.2} d="M96 58 C86 48 106 40 96 26" />
    <P className="steam" dl={1.4} d="M112 58 C102 48 122 40 112 30" />
  </Draw>
)

export const Circle = ({ className, base }) => (
  <Draw viewBox="0 0 140 50" preserve="none" className={className} base={base}>
    <P d="M122 14 C122 -2 40 -2 20 14 C4 28 30 46 74 44 C122 42 138 24 112 8" />
  </Draw>
)

/* ---- more doodles ---- */
export const Rocket = ({ className, base, sw = 2 }) => (
  <Draw viewBox="56 8 88 120" className={className} base={base} sw={sw}>
    <P className="fly" d="M100 18 C122 36 124 68 116 84 H84 C76 68 78 36 100 18Z" />
    <circle className="sk-d fly" pathLength="1" style={{ '--dl': '0.4s' }} cx="100" cy="50" r="8" />
    <P className="fly" dl={0.6} d="M84 72 L68 94 L84 88 M116 72 L132 94 L116 88" />
    <P className="flick" dl={0.9} d="M92 92 Q100 118 108 92" />
  </Draw>
)

export const Lightbulb = ({ className, base, sw = 3.6 }) => (
  <Draw viewBox="40 4 120 116" className={className} base={base} sw={sw}>
    <P d="M100 24 C70 24 62 60 82 78 C86 82 86 88 86 92 H114 C114 88 114 82 118 78 C138 60 130 24 100 24Z" />
    <P dl={0.5} d="M88 102 H112 M92 112 H108" />
    <P className="rays" dl={0.8} d="M100 8 V14 M60 28 L66 33 M140 28 L134 33 M48 58 H56 M144 58 H152" />
  </Draw>
)

export const Brackets = ({ className, base, sw = 3.5 }) => (
  <Draw viewBox="30 22 140 86" className={className} base={base} sw={sw}>
    <P d="M72 36 L38 65 L72 94" />
    <P dl={0.4} d="M128 36 L162 65 L128 94" />
    <P dl={0.8} d="M112 28 L88 102" />
  </Draw>
)

export const Plane = ({ className, base, sw = 4.4 }) => (
  <Draw viewBox="8 18 176 112" className={className} base={base} sw={sw}>
    <P className="fly" d="M60 62 L176 24 L134 100 L104 76 Z M104 76 L176 24 M104 76 L100 100 L116 88" />
    <P dl={0.8} style={{ strokeDasharray: '.04 .04' }} d="M14 108 C30 124 50 96 70 110" />
  </Draw>
)

export const Gear = ({ className, base, sw = 6 }) => (
  <Draw viewBox="52 17 96 96" className={className} base={base} sw={sw}>
    <g className="spin">
      <circle className="sk-d" pathLength="1" cx="100" cy="65" r="30" />
      <circle className="sk-d" pathLength="1" style={{ '--dl': '0.4s' }} cx="100" cy="65" r="11" />
      <P dl={0.7} d="M100 35 V23 M121 44 L130 35 M130 65 H142 M121 86 L130 95 M100 95 V107 M79 86 L70 95 M70 65 H58 M79 44 L70 35" />
    </g>
  </Draw>
)

export const Cap = ({ className, base, sw = 3.1 }) => (
  <Draw viewBox="28 22 150 92" className={className} base={base} sw={sw}>
    <P d="M100 28 L164 54 L100 80 L36 54 Z" />
    <P dl={0.5} d="M68 68 V92 Q100 108 132 92 V68" />
    <P className="bob" dl={0.9} d="M164 54 V86 M159 92 H169" />
  </Draw>
)

export const Terminal = ({ className, base, sw = 3.3 }) => (
  <Draw viewBox="20 16 160 102" className={className} base={base} sw={sw}>
    <rect className="sk-d" pathLength="1" x="28" y="24" width="144" height="86" rx="8" />
    <P dl={0.4} d="M28 44 H172" />
    <P dl={0.6} d="M42 34 H43 M54 34 H55 M66 34 H67" />
    <P dl={0.8} d="M44 62 L56 72 L44 82" />
    <P dl={1.1} d="M66 82 H98" />
    <P className="cur" dl={1.5} d="M106 74 V90" />
  </Draw>
)

export const ScrollCue = ({ className, base, sw = 3 }) => (
  <Draw viewBox="76 10 48 104" className={className} base={base} sw={sw}>
    <rect className="sk-d" pathLength="1" x="84" y="16" width="32" height="56" rx="16" />
    <P className="bob" dl={0.5} d="M100 28 V40" />
    <P className="bob" dl={0.9} d="M86 90 L100 104 L114 90" />
  </Draw>
)

/* Hand-drawn wavy underline for big titles. variant 0, 1 or 2 gives a slightly different wobble. */
const TITLE_PATHS = [
  'M3 9 C30 2 52 13 84 7 S142 3 170 8 S190 6 197 6',
  'M3 8 C28 13 56 2 88 8 S146 12 172 6 S192 8 197 7',
  'M3 7 C34 12 60 3 94 8 S150 4 175 9 S192 7 197 7',
]
export const TitleUnderline = ({ className, base, variant = 0, sw = 3 }) => (
  <Draw viewBox="0 0 200 14" preserve="none" className={className} base={base} sw={sw}>
    <P d={TITLE_PATHS[variant % TITLE_PATHS.length]} />
  </Draw>
)
