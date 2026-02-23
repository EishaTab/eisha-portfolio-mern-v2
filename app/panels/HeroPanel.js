'use client';
import { useEffect, useState } from 'react';

// Typewriter hook
function useTypewriter(text, speed = 60, startDelay = 400) {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    setDisplayed('');
    const timeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, ++i));
        if (i >= text.length) clearInterval(interval);
      }, speed);
      return () => clearInterval(interval);
    }, startDelay);
    return () => clearTimeout(timeout);
  }, [text]);
  return displayed;
}

export default function HeroPanel({ onNavigate }) {
  const typed = useTypewriter('MERN Stack Developer', 55, 800);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setTimeout(() => setMounted(true), 100);
  }, []);

  return (
    <div className="h-full panel-scroll relative flex items-center overflow-hidden">
      {/* Animated grid lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#FACC15 1px, transparent 1px), linear-gradient(90deg, #FACC15 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Diagonal accent line */}
        <div
          className="absolute top-0 right-0 w-px h-full opacity-10"
          style={{
            background:
              'linear-gradient(180deg, transparent, #FACC15 50%, transparent)',
            left: '72%',
          }}
        />
        <div
          className="absolute top-0 right-0 w-px h-full opacity-5"
          style={{
            background:
              'linear-gradient(180deg, transparent, #FACC15 50%, transparent)',
            left: '50%',
          }}
        />
      </div>

      {/* Large decorative number */}
      <div
        className="absolute right-0 bottom-0 select-none pointer-events-none"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(200px, 35vw, 420px)',
          lineHeight: 0.85,
          color: 'rgba(250,204,21,0.03)',
          letterSpacing: '-0.05em',
          userSelect: 'none',
        }}
      >
        01
      </div>

      <div className="relative z-10 px-8 md:px-16 w-full max-w-5xl">
        {/* Status */}
        <div
          className={`flex items-center gap-3 mb-8 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '0.1s' }}
        >
          <div
            className="flex items-center gap-2 border border-gold/20 px-3 py-1.5"
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              letterSpacing: '0.2em',
              color: 'rgba(250,204,21,0.7)',
              textTransform: 'uppercase',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-green-400"
              style={{
                boxShadow: '0 0 6px #4ade80',
                animation: 'pulse 2s ease-in-out infinite',
              }}
            />
            Open to Work
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              color: 'rgba(255,255,255,0.2)',
              letterSpacing: '0.15em',
            }}
          >
            PKR · Lahore, Pakistan
          </div>
        </div>

        {/* Name */}
        <div
          className={`transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ transitionDelay: '0.25s' }}
        >
          <h1
            className="glitch"
            data-text="EISHA"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(42px, 10vw, 120px)', // ✅ better scaling
              lineHeight: 1,
              letterSpacing: '-0.03em',
              color: '#fff',
              wordBreak: 'break-word',
            }}
          >
            EISHA
          </h1>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(42px, 10vw, 120px)', // ✅ same scaling
              lineHeight: 1,
              letterSpacing: '-0.03em',
              background: 'linear-gradient(90deg, #FACC15, #b8940f)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              wordBreak: 'break-word',
            }}
          >
            TABASSUM
          </h1>
        </div>

        {/* Typewriter role */}
        <div
          className={`flex items-center gap-3 mt-6 mb-10 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '0.45s' }}
        >
          <div className="h-px w-12" style={{ background: '#FACC15' }} />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '14px',
              letterSpacing: '0.2em',
              color: '#FACC15',
              textTransform: 'uppercase',
            }}
          >
            {typed}
            <span
              className="cursor"
              style={{ borderRight: '2px solid #FACC15', marginLeft: '2px' }}
            >
              &nbsp;
            </span>
          </span>
        </div>

        {/* Bio */}
        <p
          className={`max-w-xl mb-12 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{
            transitionDelay: '0.55s',
            fontFamily: 'var(--font-body)',
            fontSize: '15px',
            color: 'rgba(255,255,255,0.5)',
            lineHeight: 1.75,
          }}
        >
          3+ years crafting robust, scalable web applications. React expert.
          Node.js craftsman. MongoDB architect. Building systems that matter.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-wrap gap-4 mb-12 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '0.65s' }}
        >
          <button
            onClick={() => onNavigate('projects')}
            className="group relative overflow-hidden px-8 py-3.5 font-bold text-black text-sm"
            style={{
              background: '#FACC15',
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              fontSize: '11px',
            }}
          >
            <span className="relative z-10 flex items-center gap-2">
              View Projects
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="group-hover:translate-x-1 transition-transform"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300" />
          </button>

          <button
            onClick={() => onNavigate('contact')}
            className="px-8 py-3.5 border text-white/60 hover:text-gold hover:border-gold/50 transition-all duration-200"
            style={{
              borderColor: 'rgba(255,255,255,0.15)',
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.15em',
              fontSize: '11px',
              textTransform: 'uppercase',
            }}
          >
            Hire Me
          </button>
        </div>

        {/* Social links */}
        <div
          className={`flex items-center gap-5 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: '0.75s' }}
        >
          {[
            {
              href: 'https://github.com/EishaTab',
              label: 'GitHub',
              icon: (
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              ),
              fill: true,
            },
            {
              href: 'https://linkedin.com/in/eishatab',
              label: 'LinkedIn',
              icon: (
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              ),
              fill: true,
            },
            {
              href: 'mailto:EishaTabassum0@gmail.com',
              label: 'Email',
              icon: (
                <>
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </>
              ),
              fill: false,
            },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="text-white/25 hover:text-gold transition-colors duration-200"
              aria-label={s.label}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill={s.fill ? 'currentColor' : 'none'}
                stroke={s.fill ? 'none' : 'currentColor'}
                strokeWidth="1.5"
              >
                {s.icon}
              </svg>
            </a>
          ))}

          <div
            className="h-px w-12 ml-2"
            style={{ background: 'rgba(255,255,255,0.1)' }}
          />
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              color: 'rgba(255,255,255,0.2)',
              letterSpacing: '0.1em',
            }}
          >
            EishaTabassum0@gmail.com
          </span>
        </div>
      </div>
    </div>
  );
}
