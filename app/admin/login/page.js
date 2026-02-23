'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLogin() {
  const router = useRouter()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault(); setLoading(true); setError('')
    try {
      const r = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (r.ok) { router.push('/admin'); router.refresh() }
      else { const d = await r.json(); setError(d.error || 'Login failed') }
    } catch { setError('Network error') }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='49' viewBox='0 0 28 49'%3E%3Cg fill='%23facc15' fill-opacity='0.03'%3E%3Cpath d='M13.99 9.25l13 7.5v15l-13 7.5L1 31.75v-15l12.99-7.5zM3 17.9v12.7l10.99 6.34 11-6.35V17.9l-11-6.34L3 17.9z'/%3E%3C/g%3E%3C/svg%3E\")" }}>
      <div style={{ width: '100%', maxWidth: '360px' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '56px', height: '56px', border: '2px solid #FACC15', marginBottom: '16px', fontFamily: 'Bebas Neue, sans-serif', fontSize: '26px', color: '#FACC15' }}>ET</div>
          <p style={{ fontFamily: 'Fira Code, monospace', fontSize: '10px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.3em', textTransform: 'uppercase' }}>Admin Portal</p>
        </div>
        <form onSubmit={submit} style={{ border: '1px solid rgba(250,204,21,0.15)', padding: '32px' }}>
          {['email', 'password'].map(f => (
            <div key={f} style={{ marginBottom: '20px' }}>
              <label style={{ fontFamily: 'Fira Code, monospace', fontSize: '9px', color: 'rgba(250,204,21,0.5)', letterSpacing: '0.25em', textTransform: 'uppercase', display: 'block', marginBottom: '8px' }}>{f}</label>
              <input type={f} value={form[f]} onChange={e => setForm(p => ({ ...p, [f]: e.target.value }))} required
                style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '10px 14px', fontFamily: 'Fira Code, monospace', fontSize: '13px', outline: 'none' }} />
            </div>
          ))}
          {error && <p style={{ fontFamily: 'Fira Code, monospace', fontSize: '11px', color: '#f87171', marginBottom: '16px' }}>{error}</p>}
          <button type="submit" disabled={loading}
            style={{ width: '100%', padding: '12px', background: '#FACC15', color: '#000', fontFamily: 'Fira Code, monospace', fontWeight: 700, letterSpacing: '0.2em', fontSize: '11px', textTransform: 'uppercase', border: 'none', cursor: 'pointer', opacity: loading ? 0.5 : 1 }}>
            {loading ? 'Authenticating...' : 'Sign In ›'}
          </button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '24px' }}>
          <a href="/" style={{ fontFamily: 'Fira Code, monospace', fontSize: '10px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em', textDecoration: 'none' }}>← Back to Portfolio</a>
        </p>
      </div>
    </div>
  )
}
