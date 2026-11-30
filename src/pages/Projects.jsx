import { GITHUB, projects } from '../data/site.js'
import Reveal from '../components/Reveal.jsx'
import { Section } from '../components/Section.jsx'
import { Rocket, CloudDeploy } from '../components/Sketch.jsx'

export default function Projects() {
    return (
        <Section id="projects" title="Projects">
            <Rocket className="mx-auto mb-10 w-24" />
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {projects.map((p, i) => (
                    <Reveal key={p.t} delay={i * 110} className="h-full">
                        <article className="card-hover flex h-full flex-col rounded-3xl bg-surface p-3 shadow-xs">
                            <div className="overflow-hidden rounded-2xl"><div className="shot aspect-[4/3] bg-ink/10" role="img" aria-label={`${p.t} screenshot placeholder`} /></div>
                            <div className="flex flex-1 flex-col p-3">
                                <h3 className="text-base font-semibold">{p.t}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-ink/70">{p.d}</p>
                                <div className="mt-3 flex flex-wrap gap-1.5">
                                    {p.tech.map(t => <span key={t} className="rounded-full bg-card px-2.5 py-1 text-xs">{t}</span>)}
                                </div>
                                <div className="mt-auto flex gap-4 pt-5 text-sm font-semibold">
                                    {p.demo && <a href={p.demo} className="hover:underline">Live demo ↗</a>}
                                    <a href={p.repo || GITHUB} className="hover:underline">GitHub ↗</a>
                                </div>
                            </div>
                        </article>
                    </Reveal>
                ))}
            </div>
            <CloudDeploy className="mx-auto mt-12 w-28" />
            <p className="mt-6 text-center">
                <a href={GITHUB} className="pill pill-light px-6 py-3">More projects on GitHub ↗</a>
            </p>
        </Section>
    )
}