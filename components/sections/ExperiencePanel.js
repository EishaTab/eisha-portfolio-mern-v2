// components/sections/ExperiencePanel.js

const EXP = [
  {
    co: 'OPTLinkHub',
    role: 'MERN Stack Developer',
    period: 'May 2025 – Present',
    loc: 'Lahore',
    current: true,
    points: [
      'Ongoing updates & feature enhancements for car booking/management platform.',
      'Technical support, bug identification and timely fixes for smooth operations.',
      'Collaborated with product & ops team to align updates with business needs.',
    ],
  },
  {
    co: 'Freelance',
    role: 'MERN Stack Developer & Trainer',
    period: '2025 – Present',
    loc: 'Remote',
    current: true,
    points: [
      'Deliver part-time MERN stack training to aspiring developers.',
      'Provide freelance development services for full-stack web applications.',
      'Guide students in building production-ready React and Node.js projects.',
    ],
  },
  {
    co: 'Voltic Inc',
    role: 'MERN Stack Developer',
    period: 'Aug 2024 – May 2025',
    loc: 'Faisalabad',
    current: false,
    points: [
      'Developed & enhanced Cold Email Marketing platform, aligned with business goals.',
      'Built scalable, high-performance apps using React.js, Node.js, and MongoDB.',
      'Optimized UX & backend systems for seamless performance and reliability.',
    ],
  },
  {
    co: 'EWD Tech',
    role: 'MERN Stack Developer',
    period: 'Jul 2023 – Jul 2024',
    loc: 'Faisalabad',
    current: false,
    points: [
      'Deployed 15+ MERN applications with 95% on-time delivery rate.',
      'Strong emphasis on backend, RESTful API design and scalable architecture.',
      'Ensured high performance, scalability and responsive design across all apps.',
    ],
  },
  {
    co: 'Gamica Cloud',
    role: 'MERN Stack Internee',
    period: 'Jan 2023 – Jun 2023',
    loc: 'Faisalabad',
    current: false,
    points: [
      'Full Stack Development Intern — built scalable web apps end-to-end.',
      'Collaborated on front-end and back-end projects.',
      'Completed MERN certification with 10+ portfolio projects.',
    ],
  },
]

export default function ExperiencePanel() {
  return (
    <div style={{ maxWidth: 780 }}>
      {/* Header */}
      <div className="anim-in" style={{ marginBottom: 48 }}>
        <span className="section-number">03 / EXPERIENCE</span>
        <h2 className="section-header gold-line">WORK HISTORY</h2>
      </div>

      {/* Timeline */}
      <div style={{ position: 'relative', paddingLeft: 32 }}>
        <div className="timeline-line" />

        {EXP.map((e, i) => (
          <div
            key={e.co}
            className={`anim-in anim-in-delay-${i + 1}`}
            style={{ position: 'relative', marginBottom: i < EXP.length - 1 ? 36 : 0 }}
          >
            {/* Dot */}
            <div style={{ position: 'absolute', left: -38, top: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div className={`timeline-dot ${e.current ? 'current' : ''}`} />
            </div>

            {/* Card */}
            <div className="holo-card" style={{ padding: '20px 24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 22, color: '#fff', letterSpacing: '0.03em', lineHeight: 1 }}>
                    {e.role}
                  </div>
                  <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 11, color: '#FACC15', marginTop: 4, opacity: 0.9 }}>
                    {e.co}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 9, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.1em' }}>
                    {e.period}
                  </div>
                  <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 9, color: 'rgba(255,255,255,0.2)', marginTop: 2 }}>
                    {e.loc}
                  </div>
                  {e.current && (
                    <span style={{ display: 'inline-block', marginTop: 4, background: 'rgba(250,204,21,0.1)', border: '1px solid rgba(250,204,21,0.3)', color: '#FACC15', fontFamily: '"JetBrains Mono",monospace', fontSize: 8, padding: '2px 8px', letterSpacing: '0.1em' }}>
                      CURRENT
                    </span>
                  )}
                </div>
              </div>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                {e.points.map((p, j) => (
                  <li key={j} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <span style={{ color: '#FACC15', opacity: 0.6, flexShrink: 0, marginTop: 1, fontSize: 10 }}>▹</span>
                    <span style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
