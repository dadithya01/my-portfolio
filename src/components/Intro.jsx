import { useState, useEffect } from 'react'

export const markReady = () => { document.documentElement.classList.add('ready'); window.dispatchEvent(new Event('intro-done')) }

/* Handwritten name intro, plays once per session */
export default function Intro({ name }) {
  const [out, setOut] = useState(false)
  const [gone, setGone] = useState(false)
  useEffect(() => {
    try { sessionStorage.setItem('intro', '1') } catch { /* storage unavailable */ }
    const t1 = setTimeout(() => { setOut(true); markReady() }, 2900)
    const t2 = setTimeout(() => setGone(true), 3450)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])
  if (gone) return null
  return (
    <div aria-hidden className={`fixed inset-0 z-[100] flex items-center justify-center bg-page transition-opacity duration-500 ${out ? 'pointer-events-none opacity-0' : 'opacity-100'}`}>
      <svg viewBox="0 0 520 120" className="w-[min(80vw,520px)] overflow-visible"><text className="hw" x="260" y="88" textAnchor="middle">{name}</text></svg>
    </div>
  )
}
