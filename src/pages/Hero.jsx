import { useState } from 'react'
import { me } from '../data/site.js'
import Magnetic from '../components/Magnetic.jsx'
import CvLink from '../components/CvLink.jsx'
import ThemeToggle from '../components/ThemeToggle.jsx'
import { Arrow, Sparkles, Circle, Lightbulb, Brackets, ScrollCue, NeuralNet } from '../components/Sketch.jsx'

const Words = ({ text, start = 0 }) => (
    <>
      {text.split(' ').map((w, i) => (
          <span key={i} aria-hidden className="word-mask">
        <span className="word" style={{ animationDelay: `${start + i * 70}ms` }}>{w}&nbsp;</span>
      </span>
      ))}
    </>
)

const greet = (h) => (h < 5 || h >= 22 ? 'Hello, night owl' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening')

export default function Hero() {
  const [copied, setCopied] = useState(false)
  const [greeting] = useState(() => greet(new Date().getHours()))
  const copy = () => { try { navigator.clipboard?.writeText(me.email) } catch { /* clipboard blocked */ } setCopied(true); setTimeout(() => setCopied(false), 2200) }
  const initials = me.name.split(' ').map(n => n[0]).join('')
  return (
      <header id="hero" className="grain rounded-b-[3rem] bg-card pb-24 md:pb-40 sm:rounded-b-[6rem]">
        <nav className="rise z-30 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-6 py-8 text-sm sm:px-14">
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">{me.email}</span>
            <button onClick={copy} className="pill pill-light"><span>{copied ? 'Copied' : 'Copy'}</span><svg viewBox="0 0 24 24" className={`tick ${copied ? 'done' : ''}`} aria-hidden><path pathLength="1" d="M4 13 C7 15 9 17 10 20 C12 13 16 8 21 4" /></svg></button>
            <CvLink />
            <ThemeToggle />
          </div>
          <div className="flex gap-2">
            {me.links.map(([n, h], i) => (
                <span key={n}>{i > 0 && <span className="mr-2 text-ink/50">/</span>}<a href={h} className="hover:underline">{n}</a></span>
            ))}
          </div>
        </nav>
        <div className="mx-auto mt-6 flex max-w-4xl flex-col items-center px-6 text-center">
          <Lightbulb className="absolute -left-20 top-28 hidden w-16 xl:block" base={2.1} />
          <Brackets className="absolute -right-20 top-40 hidden w-20 xl:block" base={2.3} />
          <NeuralNet className="absolute -left-28 top-80 hidden w-28 xl:block" base={2.5} />
          <div className="pop relative">
            <Sparkles className="absolute -left-[4.5rem] -top-[4.5rem] h-72 w-72" base={0.6} />
            {me.photo
                ? <img src={me.photo} alt={me.name} width="144" height="144" className="h-36 w-36 rounded-full border-4 border-surface object-cover shadow-[0_18px_36px_-14px_rgba(0,0,0,0.35)]" />
                : <div className="flex h-36 w-36 items-center justify-center rounded-full shadow-[0_18px_36px_-14px_rgba(0,0,0,0.35)] border-4 border-surface bg-ink/15 text-4xl font-semibold text-ink/70">{initials}</div>}
            <span className="sticker float -right-24 top-2">{me.name} 👋<Circle className="absolute -inset-x-3 -inset-y-2.5 h-[calc(100%+1.25rem)] w-[calc(100%+1.5rem)]" base={1.4} /></span>
          </div>
          <span className="rise glass mt-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold" style={{ animationDelay: '650ms' }}>
          <span className="relative flex h-2 w-2" aria-hidden><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" /></span>
            {greeting} · {me.status}
        </span>
          <h1 aria-label={me.headline} className="text-balance mt-8 text-5xl font-semibold leading-[1.1] tracking-tight sm:text-7xl"><Words text={me.headline} start={350} /></h1>
          <p className="rise mt-5 max-w-xl text-base leading-relaxed text-ink/75" style={{ animationDelay: '900ms' }}>{me.bio}</p>
          <div className="relative mt-8">
            <Arrow className="absolute right-full top-[-3.2rem] mr-3 hidden w-24 md:block" base={1.8} />
            <Magnetic><a href="#projects" className="pill pill-dark rise group gap-2 px-6 py-3" style={{ animationDelay: '1050ms' }}>Latest projects <span aria-hidden className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span></a></Magnetic>
          </div>
        </div>
        <ScrollCue className="absolute! bottom-[4.5rem] left-1/2 hidden w-8 -translate-x-1/2 md:block" base={2.5} />
      </header>
  )
}