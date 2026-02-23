'use client'
export default function AboutPanel() {
  const stats = [
    { n: '3+',  l: 'Years Experience' },
    { n: '30+', l: 'Apps Shipped' },
    { n: '95%', l: 'On-Time Delivery' },
    { n: '3.6', l: 'CGPA · Gold Medal' },
  ]

  return (
    <div className="h-full panel-scroll py-10 px-8 md:px-16">
      <div className="max-w-5xl mx-auto">

        {/* Section title */}
        <div className="flex items-center gap-4 mb-12">
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#FACC15', letterSpacing: '0.25em' }}>02 /</span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px, 6vw, 60px)', letterSpacing: '0.05em', lineHeight: 1 }}>
            ABOUT ME
          </h2>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(250,204,21,0.3), transparent)' }} />
        </div>

        <div className="grid lg:grid-cols-5 gap-12">

          {/* Left col */}
          <div className="lg:col-span-3 space-y-5">
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.85 }}>
              I&apos;m a <span style={{ color: '#FACC15', fontWeight: 600 }}>MERN Stack Developer</span> with 3+ years of experience turning complex requirements into clean, performant web applications. My focus is on both sides of the stack — crafting pixel-precise frontends and architecting scalable backends.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.85 }}>
              From Cold Email Marketing platforms at <span style={{ color: 'rgba(255,255,255,0.85)' }}>Voltic Inc</span> to live car-booking systems at <span style={{ color: 'rgba(255,255,255,0.85)' }}>OPTLinkHub</span>, I&apos;ve built and shipped real production software that businesses depend on daily.
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.85 }}>
              I graduated as a <span style={{ color: '#FACC15', fontWeight: 600 }}>Gold Medalist</span> in Software Engineering from the University of Agriculture, Faisalabad — proof that I pursue excellence in everything I build.
            </p>

            {/* Education */}
            <div className="mt-8 space-y-3">
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(250,204,21,0.6)', letterSpacing: '0.25em', textTransform: 'uppercase', marginBottom: '16px' }}>
                Education
              </div>

              {[
                { degree: 'BSc Software Engineering', school: 'University of Agriculture, Faisalabad', note: 'Gold Medalist · GPA 3.6' },
                { degree: 'FSc Pre-Engineering', school: 'Laboratory Girls H.S.S. Faisalabad', note: '1st Position · Grade A+' },
                { degree: 'MERN Stack Certification', school: 'Gamica Cloud', note: 'Jul – Dec 2022 · 10+ Projects' },
              ].map((e) => (
                <div key={e.degree} className="border-l-2 pl-4 py-1" style={{ borderColor: 'rgba(250,204,21,0.25)' }}>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#fff', fontWeight: 600 }}>{e.degree}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>{e.school}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#FACC15', marginTop: '2px', opacity: 0.7 }}>{e.note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right col: Stats */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4 content-start">
            {stats.map(({ n, l }) => (
              <div
                key={l}
                className="group border p-6 hover:border-gold/40 transition-all duration-300 relative overflow-hidden"
                style={{ borderColor: 'rgba(250,204,21,0.12)' }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'radial-gradient(circle at center, rgba(250,204,21,0.05) 0%, transparent 70%)' }}
                />
                <div
                  style={{ fontFamily: 'var(--font-display)', fontSize: '44px', lineHeight: 1, color: '#FACC15', letterSpacing: '-0.02em' }}
                >
                  {n}
                </div>
                <div
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.15em', textTransform: 'uppercase', marginTop: '8px' }}
                >
                  {l}
                </div>
                {/* Corner accent */}
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r opacity-30 group-hover:opacity-100 transition-opacity" style={{ borderColor: '#FACC15' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
