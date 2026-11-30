import { useEffect, useRef, useState } from 'react'

/* Big soft-fill name across the bottom of the page.
   It resizes to fill the width, and the letters rise into place when it scrolls into view. */
export default function Wordmark({ text }) {
    const box = useRef(null)
    const inner = useRef(null)
    const [fs, setFs] = useState(120)
    const [seen, setSeen] = useState(false)

    useEffect(() => {
        const fit = () => {
            const wrap = box.current
            const el = inner.current
            if (!wrap || !el || !el.offsetWidth) return
            // text width grows in step with font size, so one scaling step is enough
            setFs(f => Math.min(240, (f * wrap.clientWidth) / el.offsetWidth))
        }
        fit()
        document.fonts?.ready.then(fit)
        window.addEventListener('resize', fit)
        const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.35 })
        io.observe(box.current)
        return () => { window.removeEventListener('resize', fit); io.disconnect() }
    }, [])

    return (
        <div ref={box} role="img" aria-label={text} className={`wm mx-auto max-w-7xl ${seen ? 'in' : ''}`} style={{ '--fs': `${fs}px` }}>
            <div ref={inner} aria-hidden="true" className="wm-in" style={{ fontSize: fs }}>
                {Array.from(text).map((c, i) => (
                    <span key={i} className={`wm-ch ${c === ' ' ? 'wm-sp' : ''}`} style={{ '--i': i }}>{c === ' ' ? '\u00a0' : c}</span>
                ))}
            </div>
        </div>
    )
}