import { useState, useEffect } from 'react'
import './App.css'
import { me } from '../data/site.js'
import Intro, { markReady } from '../components/Intro.jsx'
import { BackToTop, ClickDoodles } from '../components/Extras.jsx'
import SectionRail from '../components/SectionRail.jsx'
import Hero from '../pages/Hero.jsx'
import TechStrip from '../pages/TechStrip.jsx'
import Services from '../pages/Services.jsx'
import Skills from '../pages/Skills.jsx'
import Projects from '../pages/Projects.jsx'
import Activity from '../pages/Activity.jsx'
import Education from '../pages/Education.jsx'
import Writing from '../pages/Writing.jsx'
import Band from '../pages/Band.jsx'
import Contact from '../pages/Contact.jsx'

function App() {
    const [intro] = useState(() => {
        try { if (sessionStorage.getItem('intro')) return false } catch { /* storage unavailable */ }
        return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    })
    useEffect(() => { if (!intro) markReady() }, [intro])
    return(
        <div>
            {intro && <Intro name={me.name} />}
            <main className="overflow-hidden bg-card">
                <Hero />
                <TechStrip />
                <div className="grain">
                    <Services />
                    <Skills />
                    <Projects />
                    <Activity />
                    <Education />
                    <Writing />
                </div>
                <Band />
                <Contact />
            </main>
            <SectionRail />
            <BackToTop />
            <ClickDoodles />
        </div>
    )
}

export default App
