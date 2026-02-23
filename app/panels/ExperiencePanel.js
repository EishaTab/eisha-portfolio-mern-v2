'use client'
import { useState } from 'react'

const EXP = [
  {
    company: 'OPTLinkHub',
    role: 'MERN Stack Developer',
    period: 'May 2025 – Present',
    location: 'Lahore',
    current: true,
    color: '#FACC15',
    points: [
      'Ongoing updates and feature enhancements for the company\'s car booking & management platform.',
      'Technical support: bug identification and timely resolution to ensure smooth live operations.',
      'Collaborated with product and ops team to align platform updates with business objectives.',
    ],
  },
  {
    company: 'Voltic Inc',
    role: 'MERN Stack Developer',
    period: 'Aug 2024 – May 2025',
    location: 'Faisalabad',
    current: false,
    color: '#34d399',
    points: [
      'Developed & enhanced Cold Email Marketing platform aligned with business goals.',
      'Built scalable, high-performance apps using React.js, Node.js, and MongoDB.',
      'Optimized UX and backend systems for reliability and seamless performance.',
    ],
  },
  {
    company: 'EWD Tech',
    role: 'MERN Stack Developer',
    period: 'Jul 2023 – Jul 2024',
    location: 'Faisalabad',
    current: false,
    color: '#60a5fa',
    points: [
      'Deployed 15+ MERN stack applications with 95% consistent on-time delivery.',
      'Strong focus on backend: RESTful API design, scalable architecture, problem-solving.',
      'Ensured high performance, responsive design, and production-grade code quality.',
    ],
  },
  {
    company: 'Gamica Cloud',
    role: 'MERN Stack Internee',
    period: 'Jan 2023 – Jun 2023',
    location: 'Faisalabad',
    current: false,
    color: '#f472b6',
    points: [
      'Full Stack Development Intern — hands-on with scalable web app architecture.',
      'Contributed to front-end and back-end features across multiple client projects.',
      'Gained MERN certification; completed 10+ portfolio projects.',
    ],
  },
]

export default function ExperiencePanel() {
  const [selected, setSelected] = useState(0)
  const exp = EXP[selected]

  return (
    <div className="h-full panel-scroll py-10 px-8 md:px-16">
      <div className="max-w-5xl mx-auto">

        <div className="flex items-center gap-4 mb-12">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#FACC15', letterSpacing: '0.25em' }}>04 /</span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 6vw, 60px)', letterSpacing: '0.05em', lineHeight: 1 }}>
            EXPERIENCE
          </h2>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(250,204,21,0.3), transparent)' }} />
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Left: company selector */}
          <div className="flex flex-col gap-2">
            {EXP.map((e, i) => (
              <button
                key={e.company}
                onClick={() => setSelected(i)}
                className="text-left px-4 py-3 transition-all duration-200 relative border-l-2"
                style={{
                  borderColor: selected === i ? e.color : 'rgba(255,255,255,0.1)',
                  background: selected === i ? `${e.color}10` : 'transparent',
                }}
              >
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600, color: selected === i ? '#fff' : 'rgba(255,255,255,0.45)' }}>
                  {e.company}
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: selected === i ? e.color : 'rgba(255,255,255,0.2)', marginTop: '2px', letterSpacing: '0.1em' }}>
                  {e.period}
                </div>
                {e.current && (
                  <span className="ml-2 inline-block" style={{ fontFamily: 'var(--font-mono)', fontSize: '8px', color: '#4ade80', letterSpacing: '0.15em', background: 'rgba(74,222,128,0.1)', padding: '1px 6px' }}>
                    NOW
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Right: detail */}
          <div className="md:col-span-2 border p-8 relative" style={{ borderColor: `${exp.color}25` }}>
            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t border-l" style={{ borderColor: exp.color }} />
            <div className="absolute top-0 right-0 w-4 h-4 border-t border-r" style={{ borderColor: exp.color }} />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l" style={{ borderColor: exp.color }} />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r" style={{ borderColor: exp.color }} />

            <div className="mb-6">
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '28px', color: '#fff', letterSpacing: '0.05em', lineHeight: 1 }}>
                {exp.role}
              </h3>
              <div className="flex items-center gap-3 mt-2">
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: exp.color, fontWeight: 600 }}>
                  @ {exp.company}
                </span>
                <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '10px' }}>·</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.1em' }}>
                  {exp.location}
                </span>
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(255,255,255,0.25)', marginTop: '4px', letterSpacing: '0.15em' }}>
                {exp.period}
              </div>
            </div>

            <ul className="space-y-4">
              {exp.points.map((p, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span style={{ color: exp.color, marginTop: '3px', flexShrink: 0, fontSize: '14px' }}>▹</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.7 }}>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
