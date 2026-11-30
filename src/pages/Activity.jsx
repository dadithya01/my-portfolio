import { useState, useRef, useEffect } from 'react'
import { USERNAME } from '../data/site.js'
import { Section } from '../components/Section.jsx'
import { GitBranch } from '../components/Sketch.jsx'

/* Contribution grid: real data from your public GitHub profile (via github-contributions-api.jogruber.de) */
const WEEKS = 26 // columns to show (26 = about 6 months, 53 = full year)

export default function Activity() {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  const [days, setDays] = useState(null) // null = loading, [] = failed

  useEffect(() => {
    let alive = true
    fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`)
        .then(r => (r.ok ? r.json() : Promise.reject()))
        .then(d => {
          const list = d.contributions
          // pad the start so the first day lands on the right weekday row (Sunday = 0)
          const pad = new Date(list[0].date + 'T00:00:00').getDay()
          const padded = [...Array(pad).fill(null), ...list]
          if (alive) setDays(padded.slice(-WEEKS * 7))
        })
        .catch(() => alive && setDays([]))
    return () => { alive = false }
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.4 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [days])

  if (days && days.length === 0) return null // hide the section if the fetch fails

  const list = days ?? Array(WEEKS * 7).fill(null)
  const total = list.reduce((n, d) => n + (d?.count ?? 0), 0)

  return (
      <Section id="activity" title="Activity">
        <div className="mx-auto max-w-4xl">
          <GitBranch className="mx-auto mb-6 w-14" />
          <div ref={ref} className={`hm ${seen ? 'in' : ''}`} role="img" aria-label={`${total} contributions in the last ${WEEKS} weeks`}>
            {list.map((d, i) => (
                <i key={i} className={`hm-cell l${d?.level ?? 0}`} style={{ '--c': Math.floor(i / 7) }}
                   title={d ? `${d.count} contributions on ${d.date}` : undefined} />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-ink/70">
            <span>{days ? `${total} contributions in the last ${WEEKS} weeks` : 'Loading…'}</span>
            <span className="flex items-center gap-1">Less {[0, 1, 2, 3, 4].map(l => <i key={l} className={`hm-leg l${l}`} />)} More</span>
          </div>
        </div>
      </Section>
  )
}