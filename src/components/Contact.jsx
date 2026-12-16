import { useState } from 'react'
import { Mail, Github, Linkedin, Send } from 'lucide-react'
import Section from './Section'
import { profile } from '../data'

export default function Contact() {
  const [status, setStatus] = useState({ type: 'idle', msg: '' })
  const submit = async (e) => {
    e.preventDefault()
    const f = e.currentTarget
    const d = Object.fromEntries(new FormData(f))
    if (!profile.formEndpoint) {
      const body = `${d.message}\n\nFrom: ${d.name} (${d.email})`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(d.subject || 'Portfolio enquiry')}&body=${encodeURIComponent(body)}`
      setStatus({ type: 'info', msg: 'Your email app should open with this message ready to send. Nothing has been sent yet.' })
      return
    }
    setStatus({ type: 'info', msg: 'Sending…' })
    try {
      const r = await fetch(profile.formEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) })
      if (!r.ok) throw new Error()
      f.reset()
      setStatus({ type: 'ok', msg: 'Message sent. Thank you, I will reply soon.' })
    } catch {
      setStatus({ type: 'err', msg: `Message could not be sent. Please email ${profile.email} directly.` })
    }
  }
  return (
    <Section id="contact" title="Contact">
      <div className="contact-grid">
        <div className="reveal">
          <p className="lead">Looking for an APM or Business Analyst internship? I'd like to hear about it.</p>
          <ul className="contact-list">
            <li><a href={`mailto:${profile.email}`}><Mail size={18} aria-hidden="true" /> {profile.email}</a></li>
            <li><a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} aria-hidden="true" /> github.com/poonguzhalim</a></li>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} aria-hidden="true" /> LinkedIn profile</a></li>
          </ul>
        </div>
        <form className="card form reveal" onSubmit={submit}>
          <label>Name<input name="name" required autoComplete="name" /></label>
          <label>Email<input name="email" type="email" required autoComplete="email" /></label>
          <label>Subject<input name="subject" /></label>
          <label>Message<textarea name="message" rows="5" required /></label>
          <button className="btn primary" type="submit"><Send size={18} aria-hidden="true" /> {profile.formEndpoint ? 'Send message' : 'Compose email'}</button>
          {status.msg && <p className={`status ${status.type}`} role="status">{status.msg}</p>}
        </form>
      </div>
    </Section>
  )
}
