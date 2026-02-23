'use client'
// components/sections/ContactPanel.js

import { useState } from 'react'

export default function ContactPanel() {
  const [form, setForm] = useState({ name:'', email:'', subject:'', message:'' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errMsg, setErrMsg] = useState('')

  const update = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const d = await res.json()
      if (res.ok) { setStatus('success'); setForm({ name:'', email:'', subject:'', message:'' }) }
      else { setStatus('error'); setErrMsg(d.error || 'Error sending') }
    } catch { setStatus('error'); setErrMsg('Network error') }
  }

  return (
    <div style={{ maxWidth: 900 }}>
      {/* Header */}
      <div className="anim-in" style={{ marginBottom: 48 }}>
        <span className="section-number">05 / CONTACT</span>
        <h2 className="section-header gold-line">LET&apos;S TALK</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 48 }}>
        {/* Left info */}
        <div className="anim-in anim-in-delay-1">
          <p style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 14, color: 'rgba(255,255,255,0.45)', lineHeight: 1.9, marginBottom: 32 }}>
            Open to full-time roles, freelance projects, and interesting collaborations. My inbox is always open.
          </p>

          {[
            { icon: '✉', label: 'Email', val: 'EishaTabassum0@gmail.com', href: 'mailto:EishaTabassum0@gmail.com' },
            { icon: '📱', label: 'Phone', val: '+92 344 1919904', href: 'tel:+923441919904' },
            { icon: '📍', label: 'Location', val: 'Lahore, Pakistan', href: null },
            { icon: '🔗', label: 'LinkedIn', val: 'linkedin.com/in/eishatab', href: 'https://linkedin.com/in/eishatab' },
            { icon: '⚡', label: 'GitHub', val: 'github.com/EishaTab', href: 'https://github.com/EishaTab' },
          ].map(({ icon, label, val, href }) => (
            <div key={label} style={{ display: 'flex', gap: 16, marginBottom: 16, alignItems: 'flex-start' }}>
              <div style={{ width: 32, height: 32, border: '1px solid rgba(250,204,21,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, flexShrink: 0 }}>
                {icon}
              </div>
              <div>
                <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 9, color: 'rgba(250,204,21,0.5)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>{label}</div>
                {href
                  ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 11, color: 'rgba(255,255,255,0.45)', textDecoration: 'none', marginTop: 2, display: 'block', transition: 'color 0.2s' }} onMouseEnter={e => e.currentTarget.style.color = '#FACC15'} onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}>{val}</a>
                  : <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 11, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>{val}</div>
                }
              </div>
            </div>
          ))}
        </div>

        {/* Right: form */}
        <div className="anim-in anim-in-delay-2">
          {status === 'success' ? (
            <div className="holo-card" style={{ padding: 48, textAlign: 'center', borderColor: 'rgba(250,204,21,0.2)' }}>
              <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 48, color: '#FACC15', marginBottom: 12 }}>MESSAGE SENT</div>
              <p style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 11, color: 'rgba(255,255,255,0.35)', lineHeight: 1.8 }}>Transmission received. I&apos;ll respond shortly.</p>
              <button onClick={() => setStatus('idle')} style={{ marginTop: 24, fontFamily: '"JetBrains Mono",monospace', fontSize: 10, color: '#FACC15', background: 'none', border: '1px solid rgba(250,204,21,0.2)', padding: '8px 20px', cursor: 'none', letterSpacing: '0.1em' }}>
                SEND ANOTHER
              </button>
            </div>
          ) : (
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {[
                  { name: 'name', label: 'NAME', type: 'text', placeholder: 'Your name' },
                  { name: 'email', label: 'EMAIL', type: 'email', placeholder: 'your@email.com' },
                ].map(f => (
                  <div key={f.name}>
                    <label style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 9, color: 'rgba(250,204,21,0.5)', letterSpacing: '0.2em', display: 'block', marginBottom: 6 }}>{f.label}</label>
                    <input type={f.type} name={f.name} value={form[f.name]} onChange={update} required placeholder={f.placeholder} className="cyber-input" />
                  </div>
                ))}
              </div>

              <div>
                <label style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 9, color: 'rgba(250,204,21,0.5)', letterSpacing: '0.2em', display: 'block', marginBottom: 6 }}>SUBJECT</label>
                <input type="text" name="subject" value={form.subject} onChange={update} required placeholder="What's this about?" className="cyber-input" />
              </div>

              <div>
                <label style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 9, color: 'rgba(250,204,21,0.5)', letterSpacing: '0.2em', display: 'block', marginBottom: 6 }}>MESSAGE</label>
                <textarea name="message" value={form.message} onChange={update} required rows={5} placeholder="Tell me about your project..." className="cyber-input" style={{ resize: 'none' }} />
              </div>

              {status === 'error' && (
                <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 10, color: '#F87171', border: '1px solid rgba(248,113,113,0.2)', padding: '8px 12px' }}>{errMsg}</div>
              )}

              <button type="submit" disabled={status === 'loading'} className="cyber-btn" style={{ width: '100%', padding: '16px', fontSize: 11 }}>
                {status === 'loading' ? 'TRANSMITTING...' : 'SEND MESSAGE ›'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
