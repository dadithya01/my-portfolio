import { skills } from '../data/site.js'
import Reveal from '../components/Reveal.jsx'
import { Section } from '../components/Section.jsx'
import { Database, BugHunt } from '../components/Sketch.jsx'

export default function Skills() {
    return (
        <Section id="skills" title="Skills">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {skills.map(([cat, items], i) => (
                    <Reveal key={cat} delay={(i % 3) * 110} className={`h-full ${cat === 'Soft skills' ? 'lg:col-span-3' : ''}`}>
                        <div className="card-hover relative h-full rounded-3xl bg-surface p-6 shadow-xs">
                            {cat === 'Databases' && <Database className="absolute right-5 top-5 w-16" />}
                            {cat === 'Soft skills' && <BugHunt className="absolute right-8 top-4 w-24" />}
                            <h3 className="mb-4 text-lg font-semibold">{cat}</h3>
                            <ul className="flex flex-wrap gap-2">
                                {items.map(([name, level]) => (
                                    <li key={name} className="flex items-center gap-2 rounded-full bg-ink/10 px-3.5 py-1.5 text-sm font-semibold">
                                        {name}
                                        {level && (
                                            <span role="img" aria-label={`${level} out of 5`} className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map(n => <i key={n} className={`h-1.5 w-1.5 rounded-full ${n <= level ? 'bg-ink' : 'bg-ink/20'}`} />)}
                      </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                ))}
            </div>
        </Section>
    )
}