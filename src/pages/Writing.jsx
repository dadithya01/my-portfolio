import { posts } from '../data/site.js'
import Reveal from '../components/Reveal.jsx'
import { Section } from '../components/Section.jsx'
import { OpenBook } from '../components/Sketch.jsx'

export default function Writing() {
    return (
        <Section id="writing" title="Writing">
            <OpenBook className="mx-auto mb-8 w-28" />
            <ul className="mx-auto max-w-3xl divide-y divide-ink/10">
                {posts.map(([t, date, read], i) => (
                    <li key={t}><Reveal delay={i * 80}>
                        <a href="#" className="group flex items-center justify-between gap-4 py-5 transition-[padding] duration-300 hover:pl-3">
                            <span className="text-base font-semibold">{t}</span>
                            <span className="shrink-0 text-sm text-ink/65">{date} · {read}</span>
                        </a>
                    </Reveal></li>
                ))}
            </ul>
        </Section>
    )
}