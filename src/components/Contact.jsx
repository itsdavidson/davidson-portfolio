import { Linkedin, Github } from './brands'
import { useState } from 'react'
import { Mail, MapPin, Send, Phone } from 'lucide-react'
import { profile } from '../data/content'
import { Magnetic, Link, Reveal } from './ui'

const rules = {
  name: v => v.trim().length >= 2 || 'Enter your name.',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Enter a valid email address.',
  subject: v => v.trim().length >= 3 || 'Enter a subject (3+ characters).',
  message: v => v.trim().length >= 10 || 'Write a message of at least 10 characters.',
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const bad = Object.fromEntries(Object.entries(rules).map(([k, f]) => [k, f(form[k])]).filter(([, r]) => r !== true))
    setErrors(bad); setStatus('')
    if (Object.keys(bad).length) return
    if (profile.formEndpoint) {
      setBusy(true)
      try {
        const res = await fetch(profile.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(form) })
        if (!res.ok) throw new Error()
        setStatus('Message sent. Thank you!'); setForm({ name: '', email: '', subject: '', message: '' })
      } catch { setStatus('The message was not sent. Please try again or use LinkedIn.') }
      setBusy(false)
    } else if (profile.email) {
      location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`)}`
      setStatus('Opening your email app. Press send there to deliver the message.')
    } else setStatus('This form is not connected yet, so nothing was sent. Please reach me on LinkedIn.')
  }

  const field = (k, label, Tag = 'input') => (
    <label className="block text-sm">{label}
      <Tag className="field mt-1" type={k === 'email' ? 'email' : 'text'} rows={Tag === 'textarea' ? 5 : undefined} value={form[k]} aria-invalid={!!errors[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} />
      {errors[k] && <span role="alert" className="mt-1 block text-rose-400">{errors[k]}</span>}
    </label>
  )

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <Reveal>
        <p className="text-lg">Have an idea or an interesting project? Let's connect and create something meaningful.</p>
        <div className="mt-8 flex flex-col items-start gap-4">
          <Link href={profile.linkedin} icon={Linkedin} label="LinkedIn" />
          <Link href={profile.github} icon={Github} label="GitHub" missing="GitHub: add your link" />
          <Link href={profile.email && `mailto:${profile.email}`} icon={Mail} label={profile.email} missing="Email: add your address" />
          <Link href={profile.phone && `tel:+91${profile.phone}`} icon={Phone} label={`+91 ${profile.phone}`} missing="Phone: add number" />
          <span className="inline-flex items-center gap-2"><MapPin size={18} />Tirunelveli, Tamil Nadu, India</span>
        </div>
      </Reveal>
      <form noValidate onSubmit={submit} className="glass space-y-4 p-6">
        {field('name', 'Name')}{field('email', 'Email')}{field('subject', 'Subject')}{field('message', 'Message', 'textarea')}
        <Magnetic primary type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send Message'} <Send size={18} /></Magnetic>
        <p role="status">{status}</p>
      </form>
    </div>
  )
}
