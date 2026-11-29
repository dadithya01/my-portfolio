import Reveal from './Reveal.jsx'

export const Section = ({ id, title, children }) => (
  <section id={id} className="mx-auto max-w-7xl px-6 py-20 sm:px-14">
    <Reveal>
      <div className="relative mb-12 flex justify-center border-t border-ink/10">
        <span className="sticker -top-3">{title}</span>
      </div>
    </Reveal>
    {children}
  </section>
)
