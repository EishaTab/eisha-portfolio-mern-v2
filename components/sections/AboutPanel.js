// components/sections/AboutPanel.js

export default function AboutPanel() {
  return (
    <div style={{ maxWidth: 900 }}>
      <div className="anim-in" style={{ marginBottom: 48 }}>
        <span className="section-number">01 / ABOUT</span>
        <h2 className="section-header gold-line">ABOUT ME</h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
        {/* Bio */}
        <div className="anim-in anim-in-delay-1">
          <p style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 15, color: 'rgba(255,255,255,0.55)', lineHeight: 1.9, marginBottom: 20 }}>
            I&apos;m a <span style={{ color: '#FACC15', fontWeight: 600 }}>MERN Stack Developer</span> with over 3 years of production experience. Based in Lahore, Pakistan, I specialize in end-to-end JavaScript solutions — React frontends to Node.js APIs and MongoDB databases.
          </p>
          <p style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 15, color: 'rgba(255,255,255,0.55)', lineHeight: 1.9, marginBottom: 20 }}>
            I&apos;ve worked across cold email marketing platforms (Voltic Inc), car booking systems (OPTLinkHub), and high-output dev agencies (EWD Tech) — delivering 15+ apps with a 95% on-time rate.
          </p>
          <p style={{ fontFamily: '"DM Sans",sans-serif', fontSize: 15, color: 'rgba(255,255,255,0.55)', lineHeight: 1.9 }}>
            My degree from UoAF came with a <span style={{ color: '#FACC15' }}>Gold Medal</span> — I bring that same standard to every line of code.
          </p>

          <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { k: 'Location', v: 'Lahore, Pakistan' },
              { k: 'Email', v: 'EishaTabassum0@gmail.com' },
              { k: 'Phone', v: '+92 344 1919904' },
              { k: 'Status', v: 'Open to work' },
            ].map(({ k, v }) => (
              <div key={k} style={{ display: 'flex', gap: 16 }}>
                <span style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 10, color: '#FACC15', width: 80, opacity: 0.7, letterSpacing: '0.1em', flexShrink: 0, paddingTop: 1 }}>{k}</span>
                <span style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 11, color: 'rgba(255,255,255,0.45)' }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="anim-in anim-in-delay-2 holo-card" style={{ padding: 24 }}>
            <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 9, color: '#FACC15', letterSpacing: '0.25em', marginBottom: 16, opacity: 0.7 }}>EDUCATION</div>
            {[
              { deg: 'BSc Software Engineering', inst: 'University of Agriculture, Faisalabad', note: '🥇 Gold Medalist · GPA 3.6' },
              { deg: 'FSc Pre-Engineering', inst: 'Laboratory Girls Higher Secondary School', note: '🏆 1st Position · Grade A+' },
            ].map((e, i) => (
              <div key={i} style={{ marginBottom: i === 0 ? 16 : 0, paddingBottom: i === 0 ? 16 : 0, borderBottom: i === 0 ? '1px solid rgba(250,204,21,0.06)' : 'none' }}>
                <div style={{ fontWeight: 600, color: '#fff', fontSize: 13 }}>{e.deg}</div>
                <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 10, color: 'rgba(255,255,255,0.3)', marginTop: 2 }}>{e.inst}</div>
                <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 10, color: '#FACC15', opacity: 0.8, marginTop: 6 }}>{e.note}</div>
              </div>
            ))}
          </div>

          <div className="anim-in anim-in-delay-3 holo-card" style={{ padding: 24 }}>
            <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 9, color: '#FACC15', letterSpacing: '0.25em', marginBottom: 16, opacity: 0.7 }}>CERTIFICATION</div>
            <div style={{ fontWeight: 600, color: '#fff', fontSize: 13 }}>MERN Stack Developer</div>
            <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 10, color: 'rgba(255,255,255,0.3)', marginTop: 2 }}>Gamica Cloud · Jul–Dec 2022</div>
            <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 10, color: 'rgba(255,255,255,0.25)', marginTop: 8, lineHeight: 1.6 }}>10+ projects · Full MERN stack certified</div>
          </div>

          <div className="anim-in anim-in-delay-4" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[{ n: '3+', l: 'Years Experience' }, { n: '15+', l: 'Projects Shipped' }, { n: '95%', l: 'On-Time Delivery' }, { n: '3.6', l: 'GPA / Gold Medal' }].map(({ n, l }) => (
              <div key={l} className="holo-card" style={{ padding: '16px 20px' }}>
                <div style={{ fontFamily: '"Bebas Neue",sans-serif', fontSize: 36, color: '#FACC15', lineHeight: 1 }}>{n}</div>
                <div style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: 9, color: 'rgba(255,255,255,0.3)', marginTop: 4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
