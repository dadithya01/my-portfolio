

const BAND_WORDS = ['Design', 'Code', 'Build', 'Ship']

/* Big slowly scrolling words between sections */
export default function Band() {
  return (
    <div aria-hidden className="band py-10">
      <div className="band-track">
        {[0, 1, 2, 3].map(k => BAND_WORDS.map((w, i) => <span key={`${k}-${w}`} className={i % 2 ? 'o' : ''}>{w}</span>))}
      </div>
    </div>
  )
}
