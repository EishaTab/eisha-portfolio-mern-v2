'use client'
import { useState, useEffect } from 'react'

const FALLBACK = [
  { _id:'1', title:'Prestige Ride', description:'Maintained PrestigeRide.com — backend improvements, bug fixes, new module integrations. Optimized DB operations and ensured seamless booking, auth, and admin panel features.', techStack:['React.js','Node.js','Express.js','MongoDB'], liveUrl:'https://prestigeride.com', cat:'Live Platform' },
  { _id:'2', title:'Rocoads', description:'Publisher platform with MERN dashboard to optimize website monetization through targeted ad integration and enhanced user experience.', techStack:['React.js','Node.js','MongoDB','Express.js'], cat:'Ad Tech' },
  { _id:'3', title:'Taurgo', description:'Platform connecting designers and clients for 3D home tours — order management, project assignment, and Stripe payment processing.', techStack:['React.js','Node.js','MongoDB','Stripe'], cat:'3D / Marketplace' },
  { _id:'4', title:'Seekthrill', description:'MERN-based tourism platform connecting travelers with local tour operators for seamless discovery and booking.', techStack:['React.js','Node.js','Express.js','MongoDB'], cat:'Tourism' },
]

export default function ProjectsPanel() {
  const [projects, setProjects] = useState(FALLBACK)
  const [active, setActive] = useState(0)

  useEffect(() => {
    fetch('/api/projects').then(r => r.ok ? r.json() : null).then(d => { if (d?.length) setProjects(d) }).catch(() => {})
  }, [])

  const proj = projects[active]

  return (
    <div className="h-full panel-scroll py-10 px-8 md:px-16">
      <div className="max-w-5xl mx-auto">

        <div className="flex items-center gap-4 mb-12">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#FACC15', letterSpacing: '0.25em' }}>05 /</span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 6vw, 60px)', letterSpacing: '0.05em', lineHeight: 1 }}>
            PROJECTS
          </h2>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(250,204,21,0.3), transparent)' }} />
        </div>

        <div className="grid md:grid-cols-5 gap-8">

          {/* Left: project list */}
          <div className="md:col-span-2 flex flex-col gap-2">
            {projects.map((p, i) => (
              <button
                key={p._id}
                onClick={() => setActive(i)}
                className="text-left p-4 border transition-all duration-200 group relative overflow-hidden"
                style={{
                  borderColor: active === i ? 'rgba(250,204,21,0.4)' : 'rgba(255,255,255,0.07)',
                  background: active === i ? 'rgba(250,204,21,0.06)' : 'transparent',
                }}
              >
                {/* Number */}
                <div className="absolute top-3 right-4" style={{ fontFamily: 'var(--font-display)', fontSize: '32px', color: active === i ? 'rgba(250,204,21,0.08)' : 'rgba(255,255,255,0.03)', lineHeight: 1 }}>
                  {String(i+1).padStart(2,'0')}
                </div>

                {proj.cat && (
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: active === i ? '#FACC15' : 'rgba(255,255,255,0.2)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '6px', opacity: 0.7 }}>
                    {p.cat || 'Project'}
                  </div>
                )}
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 700, color: active === i ? '#fff' : 'rgba(255,255,255,0.5)' }}>
                  {p.title}
                </div>
                <div className="flex flex-wrap gap-1 mt-2">
                  {(p.techStack||[]).slice(0,3).map(t => (
                    <span key={t} style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>{t}</span>
                  ))}
                </div>
                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 h-px transition-all duration-300" style={{ width: active === i ? '100%' : '0', background: '#FACC15' }} />
              </button>
            ))}
          </div>

          {/* Right: project detail */}
          {proj && (
            <div className="md:col-span-3 relative p-8 border" style={{ borderColor: 'rgba(250,204,21,0.15)' }}>
              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2" style={{ borderColor: '#FACC15' }} />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2" style={{ borderColor: '#FACC15' }} />

              {/* Category */}
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#FACC15', letterSpacing: '0.25em', textTransform: 'uppercase', opacity: 0.6, marginBottom: '12px' }}>
                {proj.cat || 'Project'}
              </div>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px, 4vw, 44px)', color: '#fff', letterSpacing: '0.04em', lineHeight: 1, marginBottom: '16px' }}>
                {proj.title}
              </h3>

              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: '24px' }}>
                {proj.description}
              </p>

              {/* Tech stack */}
              <div className="flex flex-wrap gap-2 mb-8">
                {(proj.techStack||[]).map(t => (
                  <span
                    key={t}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10px',
                      color: 'rgba(250,204,21,0.7)',
                      border: '1px solid rgba(250,204,21,0.2)',
                      padding: '3px 10px',
                      letterSpacing: '0.1em',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4">
                {proj.liveUrl && (
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 text-black font-bold text-xs"
                    style={{ background: '#FACC15', fontFamily: 'var(--font-mono)', letterSpacing: '0.15em', textTransform: 'uppercase' }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                    </svg>
                    Live Site
                  </a>
                )}
                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 text-white/60 hover:text-gold text-xs transition-colors border"
                    style={{ borderColor: 'rgba(255,255,255,0.15)', fontFamily: 'var(--font-mono)', letterSpacing: '0.15em', textTransform: 'uppercase' }}
                  >
                    GitHub
                  </a>
                )}
              </div>

              {/* Project counter */}
              <div className="absolute bottom-6 right-8" style={{ fontFamily: 'var(--font-display)', fontSize: '60px', color: 'rgba(250,204,21,0.05)', lineHeight: 1 }}>
                {String(active+1).padStart(2,'0')}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
