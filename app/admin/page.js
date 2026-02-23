'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminDashboard() {
  const router = useRouter()
  const [tab, setTab] = useState('submissions')
  const [submissions, setSubmissions] = useState([])
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [newProj, setNewProj] = useState({ title:'', description:'', techStack:'', liveUrl:'', githubUrl:'' })
  const [msg, setMsg] = useState('')

  useEffect(() => {
    if (tab === 'submissions') loadSubs()
    if (tab === 'projects') loadProjects()
  }, [tab])

  async function loadSubs() {
    setLoading(true)
    const r = await fetch('/api/contact')
    if (r.status === 401) { router.push('/admin/login'); return }
    setSubmissions(await r.json())
    setLoading(false)
  }

  async function loadProjects() {
    setLoading(true)
    setProjects(await (await fetch('/api/projects')).json())
    setLoading(false)
  }

  async function delSub(id) {
    if (!confirm('Delete?')) return
    await fetch(`/api/contact/${id}`, { method: 'DELETE' })
    setSubmissions(p => p.filter(s => s._id !== id))
  }

  async function delProj(id) {
    if (!confirm('Delete?')) return
    await fetch(`/api/projects/${id}`, { method: 'DELETE' })
    setProjects(p => p.filter(s => s._id !== id))
  }

  async function createProj(e) {
    e.preventDefault()
    const r = await fetch('/api/projects', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...newProj, techStack: newProj.techStack.split(',').map(t => t.trim()).filter(Boolean) }) })
    if (r.ok) { setMsg('Created!'); setNewProj({ title:'', description:'', techStack:'', liveUrl:'', githubUrl:'' }); loadProjects() }
    else { const d = await r.json(); setMsg('Error: ' + d.error) }
  }

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/admin/login')
  }

  const mono = { fontFamily: 'Fira Code, monospace' }
  const display = { fontFamily: 'Bebas Neue, sans-serif' }

  return (
    <div style={{ minHeight: '100vh', background: '#000', color: '#fff' }}>
      {/* Nav */}
      <nav style={{ borderBottom: '1px solid rgba(250,204,21,0.15)', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ ...display, fontSize: '22px', color: '#FACC15' }}>ET.</span>
          <span style={{ ...mono, fontSize: '10px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.2em' }}>ADMIN</span>
        </div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <a href="/" style={{ ...mono, fontSize: '10px', color: 'rgba(255,255,255,0.3)', textDecoration: 'none', letterSpacing: '0.1em' }}>← Portfolio</a>
          <button onClick={logout} style={{ ...mono, fontSize: '10px', color: 'rgba(255,255,255,0.5)', background: 'rgba(255,255,255,0.08)', border: 'none', padding: '8px 16px', cursor: 'pointer', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Logout</button>
        </div>
      </nav>

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px 32px' }}>
        {/* Tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', borderBottom: '1px solid rgba(255,255,255,0.06)', paddingBottom: '0' }}>
          {['submissions', 'projects'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              style={{ ...mono, fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', padding: '12px 20px', background: 'none', border: 'none', cursor: 'pointer', color: tab === t ? '#FACC15' : 'rgba(255,255,255,0.3)', borderBottom: tab === t ? '2px solid #FACC15' : '2px solid transparent', marginBottom: '-1px' }}>
              {t === 'submissions' ? `Messages (${submissions.length})` : 'Projects'}
            </button>
          ))}
        </div>

        {/* Submissions */}
        {tab === 'submissions' && (
          <div>
            {loading ? <p style={{ ...mono, fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>Loading...</p> :
            submissions.length === 0 ? <p style={{ ...mono, fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>No messages yet.</p> :
            submissions.map(s => (
              <div key={s._id} style={{ border: `1px solid ${s.read ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.15)'}`, padding: '20px', marginBottom: '12px', opacity: s.read ? 0.6 : 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 700, fontSize: '14px' }}>{s.name}</span>
                      {!s.read && <span style={{ ...mono, fontSize: '8px', color: '#FACC15', background: 'rgba(250,204,21,0.15)', padding: '2px 8px', letterSpacing: '0.15em' }}>NEW</span>}
                    </div>
                    <p style={{ ...mono, fontSize: '11px', color: 'rgba(255,255,255,0.35)', marginBottom: '8px' }}>{s.email} · {new Date(s.createdAt).toLocaleDateString()}</p>
                    <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', fontWeight: 600, marginBottom: '4px' }}>Re: {s.subject}</p>
                    <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>{s.message}</p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {!s.read && (
                      <button onClick={async () => { await fetch(`/api/contact/${s._id}`, { method: 'PATCH' }); setSubmissions(p => p.map(x => x._id === s._id ? { ...x, read: true } : x)) }}
                        style={{ ...mono, fontSize: '10px', color: 'rgba(255,255,255,0.4)', background: 'rgba(255,255,255,0.06)', border: 'none', padding: '6px 12px', cursor: 'pointer', letterSpacing: '0.1em' }}>
                        Mark read
                      </button>
                    )}
                    <button onClick={() => delSub(s._id)} style={{ ...mono, fontSize: '10px', color: '#f87171', background: 'rgba(248,113,113,0.1)', border: 'none', padding: '6px 12px', cursor: 'pointer', letterSpacing: '0.1em' }}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {tab === 'projects' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
            <div>
              <h3 style={{ ...display, fontSize: '24px', marginBottom: '16px', letterSpacing: '0.05em' }}>CURRENT PROJECTS</h3>
              {projects.map(p => (
                <div key={p._id} style={{ border: '1px solid rgba(255,255,255,0.08)', padding: '16px', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ fontSize: '13px', fontWeight: 600 }}>{p.title}</p>
                    <p style={{ ...mono, fontSize: '10px', color: 'rgba(255,255,255,0.3)', marginTop: '4px' }}>{(p.techStack||[]).join(' · ')}</p>
                  </div>
                  <button onClick={() => delProj(p._id)} style={{ ...mono, fontSize: '10px', color: '#f87171', background: 'none', border: '1px solid rgba(248,113,113,0.2)', padding: '6px 12px', cursor: 'pointer' }}>Del</button>
                </div>
              ))}
            </div>
            <div>
              <h3 style={{ ...display, fontSize: '24px', marginBottom: '16px', letterSpacing: '0.05em' }}>ADD PROJECT</h3>
              <form onSubmit={createProj}>
                {[
                  { n: 'title', l: 'Title *' },
                  { n: 'liveUrl', l: 'Live URL' },
                  { n: 'githubUrl', l: 'GitHub URL' },
                  { n: 'techStack', l: 'Tech (comma separated)' },
                ].map(f => (
                  <div key={f.n} style={{ marginBottom: '14px' }}>
                    <label style={{ ...mono, fontSize: '9px', color: 'rgba(250,204,21,0.5)', letterSpacing: '0.2em', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>{f.l}</label>
                    <input value={newProj[f.n]} onChange={e => setNewProj(p => ({ ...p, [f.n]: e.target.value }))} required={f.n === 'title'}
                      style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '8px 12px', ...mono, fontSize: '12px', outline: 'none' }} />
                  </div>
                ))}
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ ...mono, fontSize: '9px', color: 'rgba(250,204,21,0.5)', letterSpacing: '0.2em', textTransform: 'uppercase', display: 'block', marginBottom: '6px' }}>Description *</label>
                  <textarea value={newProj.description} onChange={e => setNewProj(p => ({ ...p, description: e.target.value }))} required rows={3}
                    style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '8px 12px', ...mono, fontSize: '12px', outline: 'none', resize: 'none' }} />
                </div>
                {msg && <p style={{ ...mono, fontSize: '11px', color: msg.startsWith('Error') ? '#f87171' : '#4ade80', marginBottom: '12px' }}>{msg}</p>}
                <button type="submit" style={{ width: '100%', padding: '12px', background: '#FACC15', color: '#000', ...mono, fontWeight: 700, letterSpacing: '0.2em', fontSize: '11px', textTransform: 'uppercase', border: 'none', cursor: 'pointer' }}>
                  Create Project
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
