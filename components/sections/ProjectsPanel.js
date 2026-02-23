'use client'
// components/sections/ProjectsPanel.js

import { useState, useEffect } from 'react'

const FALLBACK = [
  { _id:'1', title:'Prestige Ride', description:'Maintained and updated PrestigeRide.com — backend improvements, bug fixes, new module integrations. Optimized booking, authentication and admin panel for the live car booking platform.', techStack:['React.js','Node.js','Express.js','MongoDB'], liveUrl:'https://prestigeride.com', githubUrl:'' },
  { _id:'2', title:'Rocoads', description:'Publisher platform with MERN dashboard to optimize website monetization through targeted ad integration and enhanced user experiences.', techStack:['React.js','Node.js','MongoDB','Express.js'], liveUrl:'', githubUrl:'' },
  { _id:'3', title:'Taurgo', description:'Platform connecting designers and clients for 3D home tours. Features order management, project assignment workflows, and Stripe payment processing.', techStack:['React.js','Node.js','MongoDB','Stripe'], liveUrl:'', githubUrl:'' },
  { _id:'4', title:'Seekthrill', description:'MERN-based tourism platform connecting travelers with local tour operators for seamless booking and discovery of curated experiences.', techStack:['React.js','Node.js','Express.js','MongoDB'], liveUrl:'', githubUrl:'' },
]

export default function ProjectsPanel() {
  const [projects, setProjects] = useState(FALLBACK)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    fetch('/api/projects').then(r => r.json()).then(d => { if (d.length > 0) setProjects(d) }).catch(() => {})
  }, [])

  const proj = selected !== null ? projects[selected] : null

  return (
    <div style={{ maxWidth: 900 }}>
      {/* Header */}
      <div className="anim-in" style={{ marginBottom: 48 }}>
        <span className="section-number">04 / PROJECTS</span>
        <h2 className="section-header gold-line">SELECTED WORK</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: proj ? '1fr 1fr' : '1fr', gap: 24, transition: 'all 0.3s' }}>
        {/* Project list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {projects.map((p, i) => (
            <div
              key={p._id}
              onClick={() => setSelected(selected === i ? null : i)}
              className={`holo-card anim-in anim-in-delay-${i + 1}`}
              style={{
                padding: '20px 24px',
                cursor: 'none',
                borderColor: selected === i ? 'rgba(250,204,21,0.4)' : undefined,
                boxShadow: selected === i ? '0 0 20px rgba(250,204,21,0.08)' : undefined,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div className="project-num">0{i + 1}</div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 24, color: selected === i ? '#FACC15' : '#fff', letterSpacing: '0.02em', transition: 'color 0.2s' }}>
                    {p.title}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                    {p.techStack.slice(0, 3).map(t => (
                      <span key={t} style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 9, color: 'rgba(250,204,21,0.6)', border: '1px solid rgba(250,204,21,0.15)', padding: '2px 8px' }}>{t}</span>
                    ))}
                    {p.techStack.length > 3 && (
                      <span style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 9, color: 'rgba(255,255,255,0.2)', padding: '2px 6px' }}>+{p.techStack.length - 3}</span>
                    )}
                  </div>
                </div>
                <span style={{ color: selected === i ? '#FACC15' : 'rgba(255,255,255,0.15)', fontSize: 18, transition: 'all 0.2s', transform: selected === i ? 'rotate(90deg)' : 'none', display: 'inline-block' }}>›</span>
              </div>

              {/* Bottom animated line */}
              <div style={{ position: 'absolute', bottom: 0, left: 0, height: 1, width: selected === i ? '100%' : '0%', background: '#FACC15', boxShadow: '0 0 8px #FACC15', transition: 'width 0.4s ease' }} />
            </div>
          ))}
        </div>

        {/* Detail panel */}
        {proj && (
          <div className="holo-card anim-in" style={{ padding: 32, position: 'relative' }}>
            {/* Close */}
            <button
              onClick={() => setSelected(null)}
              style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.3)', width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, cursor: 'none', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(250,204,21,0.4)'; e.currentTarget.style.color = '#FACC15' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.3)' }}
            >×</button>

            <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 9, color: '#FACC15', opacity: 0.6, letterSpacing: '0.2em', marginBottom: 12 }}>
              PROJECT_{String(selected + 1).padStart(2, '0')}
            </div>
            <h3 style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 36, color: '#fff', marginBottom: 16, letterSpacing: '0.02em' }}>
              {proj.title}
            </h3>
            <p style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, marginBottom: 24 }}>
              {proj.description}
            </p>

            {/* Full tech stack */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 9, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.2em', marginBottom: 10 }}>BUILT WITH</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {proj.techStack.map(t => (
                  <span key={t} style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 10, color: '#FACC15', border: '1px solid rgba(250,204,21,0.2)', padding: '4px 10px', background: 'rgba(250,204,21,0.04)' }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Links */}
            <div style={{ display: 'flex', gap: 12 }}>
              {proj.liveUrl && (
                <a href={proj.liveUrl} target="_blank" rel="noopener noreferrer" className="cyber-btn" style={{ textDecoration: 'none', display: 'inline-block', padding: '10px 20px', fontSize: 10 }}>
                  LIVE SITE ↗
                </a>
              )}
              {proj.githubUrl && (
                <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 10, color: 'rgba(255,255,255,0.4)', border: '1px solid rgba(255,255,255,0.1)', padding: '10px 20px', textDecoration: 'none', letterSpacing: '0.1em', transition: 'all 0.2s' }}>
                  GITHUB
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
