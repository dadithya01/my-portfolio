import { me } from '../data/site.js'

/* CV button with a hover/focus preview card */
export default function CvLink() {
  const show = 'group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:opacity-100'
  return (
    <div className="group relative">
      <a href={me.cv} target="_blank" rel="noopener noreferrer" aria-describedby="cv-preview" className="pill pill-light">CV</a>
      <div className={`pointer-events-none absolute left-0 top-full z-30 pt-3 group-hover:pointer-events-auto group-focus-within:pointer-events-auto`}>
        <div id="cv-preview" role="tooltip" className={`glass w-64 -translate-y-1.5 scale-[.97] rounded-3xl p-4 text-left opacity-0 transition duration-300 ${show}`}>
          {me.cvThumb
            ? <img src={me.cvThumb} alt="" className="w-full rounded-xl border border-ink/10" />
            : (
              <div aria-hidden className="grid h-40 content-start gap-2 rounded-xl bg-surface p-4">
                <i className="block h-2.5 w-1/2 rounded bg-ink" />
                {[100, 100, 70, 100, 55, 100].map((w, i) => <i key={i} className="block h-1.5 rounded bg-ink/20" style={{ width: `${w}%` }} />)}
              </div>
            )}
          <p className="mt-3 text-sm text-ink/70">{me.name} · CV · PDF</p>
          <a href={me.cv} download={`${me.name.replace(/ /g, '_')}_CV.pdf`} className="pill pill-dark mt-3 px-4! py-2!">Download ↓</a>
        </div>
      </div>
    </div>
  )
}
