import { useEffect, useRef } from 'react'

const clamp = (v, min, max) => Math.max(min, Math.min(max, v))

/* Wrap a button to make it lean toward the cursor. Only on computers with a mouse. */
export default function Magnetic({ children, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      const reach = Math.max(r.width, r.height) / 2 + 70
      const near = Math.hypot(dx, dy) < reach
      el.style.setProperty('--tx', `${near ? clamp(dx * 0.28, -10, 10) : 0}px`)
      el.style.setProperty('--ty', `${near ? clamp(dy * 0.35, -8, 8) : 0}px`)
    }
    document.addEventListener('mousemove', move)
    return () => document.removeEventListener('mousemove', move)
  }, [])
  return <span ref={ref} className={`magnetic ${className}`}>{children}</span>
}
