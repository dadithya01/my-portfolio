import { me } from '../data/site.js'
import Reveal from '../components/Reveal.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { Coffee, Plane } from '../components/Sketch.jsx'
import Magnetic from '../components/Magnetic.jsx'
import Wordmark from '../components/Wordmark.jsx'

export default function Contact() {
    return (
        <footer id="contact" className="grain rounded-t-[3rem] bg-soft px-6 pb-0 pt-16 sm:rounded-t-[6rem] sm:px-14">
            <Reveal className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
                <Coffee className="absolute -right-36 top-2 hidden w-28 lg:block" />
                <div className="wave flex h-16 w-16 items-center justify-center rounded-full bg-card text-3xl" aria-hidden>🤝</div>
                <h2 className="relative mt-6 inline-block text-5xl font-semibold leading-[1.1] tracking-tight sm:text-7xl">Tell me about your next project.</h2>
                <div className="relative mt-8 flex gap-3">
                    <Plane className="absolute right-full -top-10 mr-6 hidden w-20 sm:block" />
                    <Magnetic><a href={`mailto:${me.email}`} className="pill pill-dark px-6 py-3">Email me</a></Magnetic>
                    <Magnetic><a href={me.whatsapp} className="pill pill-light px-6 py-3">WhatsApp</a></Magnetic>
                </div>
            </Reveal>
            <Reveal className="mx-auto mt-20 max-w-xl"><ContactForm /></Reveal>
            <div className="mx-auto mb-8 mt-24 flex max-w-7xl flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-6 text-sm">
                <span>© {new Date().getFullYear()} {me.name}. All rights reserved.</span>
                <div className="flex gap-2">
                    {me.links.map(([n, h], i) => (
                        <span key={n}>{i > 0 && <span className="mr-2 text-ink/50">/</span>}<a href={h} className="hover:underline">{n}</a></span>
                    ))}
                </div>
            </div>
            <Wordmark text={me.name} />
        </footer>
    )
}