// components/sections/SkillsPanel.js

const CATS = [
  { cat: 'Frontend', skills: [{ name: 'React.js', pct: 98 }, { name: 'Next.js', pct: 90 }, { name: 'JavaScript', pct: 95 }, { name: 'HTML5 / CSS3', pct: 95 }, { name: 'Tailwind CSS', pct: 90 }, { name: 'Bootstrap', pct: 88 }, { name: 'Material UI', pct: 85 }] },
  { cat: 'Backend', skills: [{ name: 'Node.js', pct: 95 }, { name: 'Express.js', pct: 95 }, { name: 'REST API Design', pct: 95 }, { name: 'JWT Auth', pct: 90 }, { name: 'Stripe / PayPal', pct: 80 }] },
  { cat: 'Database & Tools', skills: [{ name: 'MongoDB / Mongoose', pct: 90 }, { name: 'Firebase', pct: 70 }, { name: 'GitHub / Git', pct: 90 }, { name: 'VS Code', pct: 95 }] },
]

const BADGES = ['React.js','Next.js','Node.js','Express.js','MongoDB','Mongoose','JavaScript','REST APIs','Tailwind CSS','Bootstrap','Material UI','Stripe','PayPal','Firebase','GitHub','JWT','HTML5','CSS3']

export default function SkillsPanel() {
  return (
    <div style={{ maxWidth: 900 }}>
      <div className="anim-in" style={{ marginBottom: 48 }}>
        <span className="section-number">02 / SKILLS</span>
        <h2 className="section-header gold-line">TECH STACK</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginBottom: 40 }}>
        {CATS.map((cat, ci) => (
          <div key={cat.cat} className={`holo-card anim-in anim-in-delay-${ci + 1}`} style={{ padding: 24 }}>
            <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 9, color: '#FACC15', letterSpacing: '0.25em', marginBottom: 20, opacity: 0.7, textTransform: 'uppercase' }}>{cat.cat}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {cat.skills.map(s => (
                <div key={s.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.7)' }}>{s.name}</span>
                    <span style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 9, color: 'rgba(250,204,21,0.5)' }}>{s.pct}</span>
                  </div>
                  <div className="skill-bar">
                    <div className="skill-bar-fill" style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="anim-in anim-in-delay-4">
        <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 9, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.3em', marginBottom: 16, textTransform: 'uppercase' }}>FULL STACK ARSENAL</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {BADGES.map(b => (
            <span key={b}
              style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 10, color: 'rgba(255,255,255,0.4)', border: '1px solid rgba(250,204,21,0.1)', padding: '5px 12px', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(250,204,21,0.5)'; e.currentTarget.style.color = '#FACC15'; e.currentTarget.style.boxShadow = '0 0 10px rgba(250,204,21,0.1)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(250,204,21,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; e.currentTarget.style.boxShadow = 'none' }}
            >{b}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
