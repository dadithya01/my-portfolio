import { useState, useRef, useEffect } from 'react'
import { timeline } from '../data/site.js'
import { Section } from '../components/Section.jsx'
import { Cap } from '../components/Sketch.jsx'

/* Experience line that grows with scroll */
function Timeline({ items }) {
  const ref = useRef(null)
  const [h, setH] = useState(0)
  const [on, setOn] = useState(0)
  useEffect(() => {
    const el = ref.current
    const update = () => {
      const rc = el.getBoundingClientRect()
      const y = window.innerHeight * 0.62
      setH(Math.max(0, Math.min(rc.height - 16, y - rc.top)))
      setOn([...el.querySelectorAll('li')].filter(li => li.getBoundingClientRect().top + 40 < y).length)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  return (
    <div ref={ref} className="relative mx-auto max-w-3xl pl-11">
      <span aria-hidden className="absolute bottom-2 left-[11px] top-2 w-0.5 bg-ink/15" />
      <span aria-hidden className="absolute left-[11px] top-2 w-0.5 bg-ink" style={{ height: h }} />
      <ol>
        {items.map(([when, what, where], i) => (
          <li key={what} className="relative py-8">
            <span aria-hidden className={`absolute -left-10 top-10 h-4 w-4 rounded-full border-2 border-ink transition-colors duration-300 ${i < on ? 'bg-ink' : 'bg-card'}`} />
            <div className="flex flex-col gap-1 sm:flex-row sm:gap-10">
              <span className="w-36 shrink-0 text-sm text-ink/65">{when}</span>
              <div><p className="text-base font-semibold">{what}</p><p className="text-sm text-ink/70">{where}</p></div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default function Education() {
  return (
    <Section id="education" title="Education">
      <Cap className="mx-auto mb-8 w-24" />
      <Timeline items={timeline} />
    </Section>
  )
}
