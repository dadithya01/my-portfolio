import { useState } from 'react'
import { stack } from '../data/site.js'

function TechLogo({ name, slug }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <span className="text-xl font-semibold text-ink/70">{name}</span>
  return (
    <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/${slug}/${slug}-original.svg`} alt={name} title={name}
      width="56" height="56" loading="lazy" onError={() => setFailed(true)} className="h-14 w-14 object-contain transition duration-300 hover:scale-110" />
  )
}

export default function TechStrip() {
  return (
    <div className="grain -mt-12 rounded-b-[3rem] bg-soft px-6 pb-14 pt-24 sm:rounded-b-[5rem] sm:px-14">
      <div className="marquee mx-auto max-w-7xl overflow-hidden" aria-label={`Tech stack: ${stack.map(t => t[0]).join(', ')}`}>
        <ul className="marquee-track flex w-max items-center gap-20 pr-20">
          {[...stack, ...stack, ...stack, ...stack].map(([name, slug], i) => <li key={i} aria-hidden={i >= stack.length}><TechLogo name={name} slug={slug} /></li>)}
        </ul>
      </div>
    </div>
  )
}
