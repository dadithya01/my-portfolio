import { useState } from 'react'
import { me, FORM_ENDPOINT } from '../data/site.js'

async function sendMessage(data) {
  if (FORM_ENDPOINT.includes('YOUR_FORM_ID')) {
    const body = `${data.message}\n\n${data.name} (${data.email})`
    window.location.href = `mailto:${me.email}?subject=${encodeURIComponent('Message from ' + data.name)}&body=${encodeURIComponent(body)}`
    return true
  }
  const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
  return r.ok
}

const field = 'w-full rounded-2xl border border-ink/15 bg-surface px-4 py-3 text-base placeholder:text-ink/40'

export default function ContactForm() {
  const [phase, setPhase] = useState('idle') // idle | sending | sent | error
  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.checkValidity()) { form.reportValidity(); return }
    const data = Object.fromEntries(new FormData(form))
    if (data.company) return // honeypot field, only bots fill it
    setPhase('sending')
    const wait = new Promise(r => setTimeout(r, 900))
    let ok = false
    try { ok = await sendMessage(data) } catch { ok = false }
    await wait
    if (ok) { setPhase('sent'); form.reset(); setTimeout(() => setPhase('idle'), 4200) } else setPhase('error')
  }
  return (
    <form onSubmit={submit} className="grid gap-4 text-left">
      <label className="grid gap-1.5 text-sm font-semibold">Name<input name="name" required autoComplete="name" className={field} /></label>
      <label className="grid gap-1.5 text-sm font-semibold">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
      <label className="grid gap-1.5 text-sm font-semibold">Message<textarea name="message" rows={4} required className={field} /></label>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={phase === 'sending' || phase === 'sent'} className={`send ${phase === 'sending' ? 'go' : ''} ${phase === 'sent' ? 'ok' : ''}`}>
          <span>{phase === 'sending' ? 'Sending…' : phase === 'sent' ? 'Sent' : 'Send message'}</span>
          <svg className="pl" viewBox="0 0 24 24" aria-hidden><path d="M3 11 L21 3 L15 21 L11 14 Z M11 14 L21 3" /></svg>
          <svg className="tk" viewBox="0 0 24 24" aria-hidden><path d="M4 13 C7 15 9 17 10 20 C12 13 16 8 21 4" /></svg>
        </button>
        <p role="status" className="m-0 text-sm text-ink/70">
          {phase === 'sent' && 'Thanks! I’ll reply soon.'}
          {phase === 'error' && 'Something went wrong. Please email me directly instead.'}
        </p>
      </div>
    </form>
  )
}
