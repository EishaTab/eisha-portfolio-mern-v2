'use client'
import { useEffect, useState } from 'react'

const SKILLS = [
  { name: 'React.js',         level: 98, cat: 'Frontend' },
  { name: 'Next.js',          level: 90, cat: 'Frontend' },
  { name: 'JavaScript',       level: 95, cat: 'Frontend' },
  { name: 'Tailwind / Bootstrap / MUI', level: 90, cat: 'Frontend' },
  { name: 'Node.js',          level: 95, cat: 'Backend'  },
  { name: 'Express.js',       level: 95, cat: 'Backend'  },
  { name: 'REST API Design',  level: 93, cat: 'Backend'  },
  { name: 'Stripe / PayPal',  level: 82, cat: 'Backend'  },
  { name: 'MongoDB',          level: 90, cat: 'Database' },
  { name: 'Mongoose ODM',     level: 88, cat: 'Database' },
  { name: 'Firebase',         level: 70, cat: 'Database' },
  { name: 'Git / GitHub',     level: 90, cat: 'Tools'    },
]

const CATS = ['All', 'Frontend', 'Backend', 'Database', 'Tools']
const CAT_COLORS = { Frontend: '#FACC15', Backend: '#34d399', Database: '#60a5fa', Tools: '#f472b6' }

export default function SkillsPanel() {
  const [filter, setFilter] = useState('All')
  const [animated, setAnimated] = useState(false)

  useEffect(() => { setTimeout(() => setAnimated(true), 200) }, [])

  const visible = filter === 'All' ? SKILLS : SKILLS.filter(s => s.cat === filter)

  return (
    <div className="h-full panel-scroll py-10 px-8 md:px-16">
      <div className="max-w-5xl mx-auto">

        <div className="flex items-center gap-4 mb-10">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#FACC15', letterSpacing: '0.25em' }}>03 /</span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 6vw, 60px)', letterSpacing: '0.05em', lineHeight: 1 }}>
            SKILLS
          </h2>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(250,204,21,0.3), transparent)' }} />
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-2 mb-10">
          {CATS.map(c => (
            <button
              key={c}
              onClick={() => { setFilter(c); setAnimated(false); setTimeout(() => setAnimated(true), 100) }}
              className="px-4 py-1.5 transition-all duration-200"
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '10px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: filter === c ? '#000' : 'rgba(255,255,255,0.4)',
                background: filter === c ? '#FACC15' : 'transparent',
                border: `1px solid ${filter === c ? '#FACC15' : 'rgba(255,255,255,0.1)'}`,
              }}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-5">
          {visible.map((skill, i) => (
            <div key={skill.name} className="group">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: CAT_COLORS[skill.cat] || '#FACC15' }}
                  />
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(255,255,255,0.8)', fontWeight: 500 }}>
                    {skill.name}
                  </span>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(255,255,255,0.25)' }}>
                  {skill.level}%
                </span>
              </div>
              {/* Track */}
              <div className="relative h-[2px]" style={{ background: 'rgba(255,255,255,0.06)' }}>
                <div
                  className="grow-bar absolute top-0 left-0 h-full rounded-full"
                  style={{
                    '--w': `${skill.level}%`,
                    '--delay': `${i * 0.05}s`,
                    background: `linear-gradient(90deg, ${CAT_COLORS[skill.cat] || '#FACC15'}, ${CAT_COLORS[skill.cat] || '#FACC15'}88)`,
                    ...(animated ? { width: `${skill.level}%` } : {}),
                  }}
                />
                {/* Glow dot at tip */}
                <div
                  className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full transition-all duration-1000"
                  style={{
                    left: animated ? `calc(${skill.level}% - 3px)` : '0',
                    background: CAT_COLORS[skill.cat] || '#FACC15',
                    boxShadow: `0 0 6px ${CAT_COLORS[skill.cat] || '#FACC15'}`,
                    transitionDelay: `${i * 0.05}s`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Tech cloud */}
        <div className="mt-12 pt-8 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '16px' }}>
            Also familiar with
          </div>
          <div className="flex flex-wrap gap-2">
            {['HTML5', 'CSS3', 'JWT', 'RESTful APIs', 'Stripe', 'PayPal', 'VS Code', 'Trello', 'Postman', 'Vercel', 'Netlify'].map(t => (
              <span
                key={t}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  color: 'rgba(255,255,255,0.35)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  padding: '4px 12px',
                  letterSpacing: '0.1em',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
