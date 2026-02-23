'use client'
import { useState } from 'react'

const CONTACTS = [
  { label: 'Email', value: 'EishaTabassum0@gmail.com', href: 'mailto:EishaTabassum0@gmail.com' },
  // { label: 'Phone', value: '+92 344 1919904', href: 'tel:+923441919904' },
  { label: 'GitHub', value: 'github.com/EishaTab', href: 'https://github.com/EishaTab' },
  { label: 'LinkedIn', value: 'linkedin.com/in/eishatab', href: 'https://linkedin.com/in/eishatab' },
]

export default function ContactPanel() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle')
  const [err, setErr] = useState('')

  const set = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setStatus('loading'); setErr('')
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const d = await r.json()
      if (r.ok) { setStatus('success'); setForm({ name:'', email:'', subject:'', message:'' }) }
      else { setStatus('error'); setErr(d.error || 'Something went wrong') }
    } catch { setStatus('error'); setErr('Network error') }
  }

  return (
    <div className="h-full panel-scroll py-10 px-8 md:px-16">
      <div className="max-w-5xl mx-auto">

        <div className="flex items-center gap-4 mb-12">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#FACC15', letterSpacing: '0.25em' }}>06 /</span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 6vw, 60px)', letterSpacing: '0.05em', lineHeight: 1 }}>
            CONTACT
          </h2>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(250,204,21,0.3), transparent)' }} />
        </div>

        <div className="grid lg:grid-cols-5 gap-12">

          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-6">
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.85 }}>
              Currently open to new opportunities — freelance, full-time, or exciting side projects. Let&apos;s build something great.
            </p>

            {CONTACTS.map(c => (
              <div key={c.label} className="group flex items-start gap-4 border-b pb-4" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'rgba(250,204,21,0.5)', letterSpacing: '0.2em', textTransform: 'uppercase', marginTop: '4px', minWidth: '52px' }}>
                  {c.label}
                </div>
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'rgba(255,255,255,0.6)', letterSpacing: '0.05em' }}
                  className="hover:text-gold transition-colors duration-200"
                >
                  {c.value}
                </a>
              </div>
            ))}

            {/* Availability badge */}
            <div className="flex items-center gap-3 pt-2">
              <div className="w-2 h-2 rounded-full bg-green-400" style={{ boxShadow: '0 0 8px #4ade80', animation: 'pulse 2s ease-in-out infinite' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(74,222,128,0.8)', letterSpacing: '0.15em' }}>
                AVAILABLE FOR HIRE
              </span>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            {status === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 border" style={{ borderColor: 'rgba(250,204,21,0.2)', background: 'rgba(250,204,21,0.03)' }}>
                <div className="w-16 h-16 border-2 flex items-center justify-center mb-6" style={{ borderColor: '#FACC15' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#FACC15" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', color: '#fff', letterSpacing: '0.05em', marginBottom: '8px' }}>
                  TRANSMITTED
                </h3>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.15em' }}>
                  Message received. I&apos;ll respond shortly.
                </p>
                <button onClick={() => setStatus('idle')} style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(250,204,21,0.6)', marginTop: '24px', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                  Send another →
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  {[{n:'name',l:'Name',t:'text'},{n:'email',l:'Email',t:'email'}].map(f => (
                    <div key={f.n}>
                      <label style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'rgba(250,204,21,0.5)', letterSpacing: '0.25em', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>{f.l}</label>
                      <input
                        type={f.t} name={f.n} value={form[f.n]} onChange={set} required
                        style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '10px 14px', fontFamily: 'var(--font-mono)', fontSize: '13px', outline: 'none' }}
                        onFocus={e => e.target.style.borderColor = 'rgba(250,204,21,0.4)'}
                        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'rgba(250,204,21,0.5)', letterSpacing: '0.25em', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Subject</label>
                  <input
                    type="text" name="subject" value={form.subject} onChange={set} required
                    style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '10px 14px', fontFamily: 'var(--font-mono)', fontSize: '13px', outline: 'none' }}
                    onFocus={e => e.target.style.borderColor = 'rgba(250,204,21,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>

                <div>
                  <label style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'rgba(250,204,21,0.5)', letterSpacing: '0.25em', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>Message</label>
                  <textarea
                    name="message" value={form.message} onChange={set} required rows={5}
                    style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '10px 14px', fontFamily: 'var(--font-mono)', fontSize: '13px', outline: 'none', resize: 'none' }}
                    onFocus={e => e.target.style.borderColor = 'rgba(250,204,21,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                  />
                </div>

                {err && <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#f87171' }}>{err}</p>}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-4 font-bold text-black disabled:opacity-50 transition-all duration-200 group overflow-hidden relative"
                  style={{ background: '#FACC15', fontFamily: 'var(--font-mono)', letterSpacing: '0.2em', fontSize: '11px', textTransform: 'uppercase' }}
                >
                  <span className="relative z-10">
                    {status === 'loading' ? 'Transmitting...' : 'Send Message ›'}
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
