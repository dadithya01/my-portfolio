import { services } from '../data/site.js'
import Reveal from '../components/Reveal.jsx'
import { Section } from '../components/Section.jsx'
import { Laptop, Gear } from '../components/Sketch.jsx'

export default function Services() {
  return (
    <>
      <Reveal className="mx-auto max-w-3xl px-6 pt-24 text-center">
        <Laptop className="mx-auto mb-6 w-28" />
        <h2 className="relative inline-block text-3xl font-semibold leading-snug tracking-tight sm:text-5xl">Collaborate on projects and internships to create impactful results.</h2>
      </Reveal>
      <Section title="What I do">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([t, d, path], i) => (
            <Reveal key={t} delay={i * 90} className="group">
              {t === 'DevOps' ? <Gear className="h-8 w-8" /> : <svg viewBox="0 0 24 24" className="h-7 w-7 transition duration-500 group-hover:-translate-y-1 group-hover:rotate-[-6deg]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={path} /></svg>}
              <h3 className="mt-5 text-base font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  )
}
