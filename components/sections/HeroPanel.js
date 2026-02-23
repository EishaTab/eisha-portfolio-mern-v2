// components/sections/HeroPanel.js

export default function HeroPanel({ onNavigate }) {
  return (
    <div
      style={{
        minHeight: 'calc(100dvh - 60px)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingBottom: 48,
      }}
    >
      {/* Top tag */}
      <div
        className="anim-in"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          marginBottom: 32,
        }}
      >
        <span
          style={{ width: 28, height: 1, background: '#FACC15', opacity: 0.6 }}
        />
        <span
          style={{
            fontFamily: '"JetBrains Mono",monospace',
            fontSize: 10,
            color: '#FACC15',
            letterSpacing: '0.3em',
            opacity: 0.7,
          }}
        >
          MERN STACK DEVELOPER / LAHORE, PK
        </span>
      </div>

      {/* Main name */}
      <h1
        className="section-header glitch anim-in anim-in-delay-1"
        style={{
          fontSize: 'clamp(72px, 12vw, )',
          color: '#fff',
          marginBottom: 4,
        }}
      >
        EISHA
      </h1>
      <h1
        className="section-header anim-in anim-in-delay-2"
        style={{
          fontSize: 'clamp(72px, 12vw, )',
          color: 'transparent',
          WebkitTextStroke: '1px rgba(250,204,21,0.5)',
          marginBottom: 32,
        }}
      >
        TABASSUM
      </h1>

      {/* Tagline */}
      <p
        className="anim-in anim-in-delay-3"
        style={{
          fontFamily: '"JetBrains Mono",monospace',
          fontSize: 13,
          color: 'rgba(255,255,255,0.4)',
          maxWidth: 480,
          lineHeight: 1.8,
          marginBottom: 48,
        }}
      >
        &gt;_ 3+ years crafting scalable web applications with React, Node.js
        &amp; MongoDB. Building products that{' '}
        <span style={{ color: '#FACC15' }}>perform</span>,{' '}
        <span style={{ color: '#FACC15' }}>scale</span>, and{' '}
        <span style={{ color: '#FACC15' }}>last</span>.
      </p>

      {/* CTA row */}
      <div
        className="anim-in anim-in-delay-4"
        style={{
          display: 'flex',
          gap: 16,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <button onClick={() => onNavigate('projects')} className="cyber-btn">
          View Projects
        </button>
        <button
          onClick={() => onNavigate('contact')}
          style={{
            background: 'transparent',
            border: '1px solid rgba(250,204,21,0.25)',
            color: 'rgba(255,255,255,0.6)',
            fontFamily: '"JetBrains Mono",monospace',
            fontSize: 11,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            padding: '14px 28px',
            cursor: 'none',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = '#FACC15';
            e.currentTarget.style.color = '#FACC15';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(250,204,21,0.25)';
            e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
          }}
        >
          Hire Me
        </button>
      </div>

      {/* Stats */}
      <div
        className="anim-in anim-in-delay-5"
        style={{ display: 'flex', gap: 48, marginTop: 64, flexWrap: 'wrap' }}
      >
        {[
          { n: '3+', l: 'Years Exp' },
          { n: '15+', l: 'Projects' },
          { n: '95%', l: 'On-Time' },
          { n: '4', l: 'Companies' },
        ].map((s) => (
          <div key={s.l}>
            <div
              style={{
                fontFamily: '"Bebas Neue",sans-serif',
                fontSize: 40,
                color: '#FACC15',
                lineHeight: 1,
              }}
            >
              {s.n}
            </div>
            <div
              style={{
                fontFamily: '"JetBrains Mono",monospace',
                fontSize: 9,
                color: 'rgba(255,255,255,0.3)',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                marginTop: 4,
              }}
            >
              {s.l}
            </div>
          </div>
        ))}
      </div>

      {/* Availability */}
      <div
        className="anim-in anim-in-delay-6"
        style={{
          marginTop: 48,
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            background: '#4ADE80',
            boxShadow: '0 0 8px #4ADE80',
            display: 'inline-block',
            animation: 'pulse-gold 2s infinite',
          }}
        />
        <span
          style={{
            fontFamily: '"JetBrains Mono",monospace',
            fontSize: 10,
            color: 'rgba(255,255,255,0.3)',
            letterSpacing: '0.15em',
          }}
        >
          OPEN TO NEW OPPORTUNITIES
        </span>
      </div>
    </div>
  );
}
