'use client'
import { useState, useEffect, useRef } from 'react'
import HeroPanel from './panels/HeroPanel'
import AboutPanel from './panels/AboutPanel'
import SkillsPanel from './panels/SkillsPanel'
import ExperiencePanel from './panels/ExperiencePanel'
import ProjectsPanel from './panels/ProjectsPanel'
import ContactPanel from './panels/ContactPanel'

// Navigation items — each maps to a full-screen panel
const NAV = [
  { id: 'hero',       label: 'Home',       icon: '⬡' },
  { id: 'about',      label: 'About',      icon: '◈' },
  { id: 'skills',     label: 'Skills',     icon: '◎' },
  { id: 'experience', label: 'Experience', icon: '◆' },
  { id: 'projects',   label: 'Projects',   icon: '▣' },
  { id: 'contact',    label: 'Contact',    icon: '◉' },
]

const PANELS = {
  hero:       HeroPanel,
  about:      AboutPanel,
  skills:     SkillsPanel,
  experience: ExperiencePanel,
  projects:   ProjectsPanel,
  contact:    ContactPanel,
}

export default function Portfolio() {
  const [active, setActive] = useState('hero')
  const [prev, setPrev]     = useState(null)
  const [animKey, setAnimKey] = useState(0)
  const [time, setTime]     = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Live clock in sidebar
  useEffect(() => {
    const tick = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }))
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  // Navigate to a panel with animation
  function goTo(id) {
    if (id === active) return
    setPrev(active)
    setActive(id)
    setAnimKey(k => k + 1)
    setSidebarOpen(false)
  }

  const ActivePanel = PANELS[active]
  const activeIndex = NAV.findIndex(n => n.id === active)

  return (
    <div className="flex h-screen w-screen overflow-hidden hex-bg">

      {/* ─── VERTICAL LEFT SIDEBAR ─── */}
      <aside
        className={`
          fixed md:relative z-40 top-0 left-0 h-full
          flex flex-col
          bg-black/95 md:bg-black
          border-r border-[var(--border)]
          transition-all duration-300
          ${sidebarOpen ? 'w-64' : 'w-0 md:w-[200px]'}
          overflow-hidden
        `}
      >
        {/* Top: Logo */}
        <div className="flex flex-col items-center justify-center py-8 border-b border-[var(--border)] shrink-0">
          <div className="relative">
            <div className="w-10 h-10 border border-gold flex items-center justify-center">
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '22px', color: '#FACC15', lineHeight: 1 }}>ET</span>
            </div>
            {/* Corner accents */}
            <div className="absolute -top-1 -left-1 w-2 h-2 border-t border-l border-gold" />
            <div className="absolute -top-1 -right-1 w-2 h-2 border-t border-r border-gold" />
            <div className="absolute -bottom-1 -left-1 w-2 h-2 border-b border-l border-gold" />
            <div className="absolute -bottom-1 -right-1 w-2 h-2 border-b border-r border-gold" />
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col gap-1 py-6 flex-1">
          {NAV.map((item, i) => {
            const isActive = active === item.id
            return (
              <button
                key={item.id}
                onClick={() => goTo(item.id)}
                className={`
                  group relative flex items-center gap-4 px-5 py-3.5
                  transition-all duration-200
                  ${isActive
                    ? 'bg-gold/10 text-gold'
                    : 'text-white/30 hover:text-white/80 hover:bg-white/5'}
                `}
              >
                {/* Active indicator bar */}
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-8 bg-gold shimmer-border rounded-r" />
                )}

                {/* Icon */}
                <span
                  className={`text-lg shrink-0 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {item.icon}
                </span>

                {/* Label — only visible on expanded sidebar */}
                <span
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}
                >
                  {item.label}
                </span>

                {/* Step number */}
                <span
                  className="ml-auto text-white/20"
                  style={{ fontFamily: 'var(--font-mono)', fontSize: '10px' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
              </button>
            )
          })}
        </nav>

        {/* Bottom: Clock + Location */}
        <div className="border-t border-[var(--border)] py-5 px-5 shrink-0">
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(250,204,21,0.6)', letterSpacing: '0.1em' }}>
            {time}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.15em', marginTop: '4px', textTransform: 'uppercase' }}>
            Lahore · PKT
          </div>
          {/* Progress dots */}
          <div className="flex items-center gap-1.5 mt-4">
            {NAV.map((n, i) => (
              <div
                key={n.id}
                onClick={() => goTo(n.id)}
                className="cursor-pointer transition-all duration-300"
                style={{
                  width: active === n.id ? '16px' : '4px',
                  height: '4px',
                  borderRadius: '2px',
                  background: active === n.id ? '#FACC15' : 'rgba(255,255,255,0.15)',
                }}
              />
            ))}
          </div>
        </div>
      </aside>

      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-30 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* ─── MAIN CONTENT AREA ─── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Top bar — mobile menu + section title */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-[var(--border)] shrink-0">
          {/* Mobile hamburger */}
          <button
            onClick={() => setSidebarOpen(s => !s)}
            className="md:hidden text-white/60 hover:text-gold transition-colors"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>

          {/* Breadcrumb */}
          <div className="flex items-center gap-3">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.2em' }}>
              EISHA TABASSUM
            </span>
            <span style={{ color: 'rgba(250,204,21,0.4)', fontSize: '10px' }}>{'›'}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#FACC15', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
              {NAV.find(n => n.id === active)?.label}
            </span>
          </div>

          {/* Right: section counter */}
          <div className="flex items-center gap-2" style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(255,255,255,0.2)' }}>
            <span style={{ color: '#FACC15' }}>{String(activeIndex + 1).padStart(2, '0')}</span>
            <span>/</span>
            <span>{String(NAV.length).padStart(2, '0')}</span>
          </div>
        </header>

        {/* Panel render area */}
        <main className="flex-1 overflow-hidden relative">
          <div key={animKey} className="panel-enter h-full">
            <ActivePanel onNavigate={goTo} />
          </div>
        </main>

        {/* Bottom navigation strip */}
        <footer className="shrink-0 border-t border-[var(--border)] flex items-center justify-between px-6 py-3">
          {/* Prev */}
          {activeIndex > 0 ? (
            <button
              onClick={() => goTo(NAV[activeIndex - 1].id)}
              className="flex items-center gap-2 text-white/30 hover:text-gold transition-colors group"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase' }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:-translate-x-1 transition-transform">
                <path d="M19 12H5M12 5l-7 7 7 7"/>
              </svg>
              {NAV[activeIndex - 1].label}
            </button>
          ) : <div />}

          {/* Dot indicators */}
          <div className="flex gap-2 items-center">
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => goTo(n.id)}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: active === n.id ? '20px' : '5px',
                  height: '5px',
                  background: active === n.id ? '#FACC15' : 'rgba(255,255,255,0.12)',
                }}
                aria-label={n.label}
              />
            ))}
          </div>

          {/* Next */}
          {activeIndex < NAV.length - 1 ? (
            <button
              onClick={() => goTo(NAV[activeIndex + 1].id)}
              className="flex items-center gap-2 text-white/30 hover:text-gold transition-colors group"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase' }}
            >
              {NAV[activeIndex + 1].label}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-x-1 transition-transform">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          ) : <div />}
        </footer>
      </div>

      {/* Keyboard hint — hidden on mobile */}
      <div
        className="fixed bottom-16 right-6 hidden md:flex flex-col gap-1 items-end"
        style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', color: 'rgba(255,255,255,0.15)', letterSpacing: '0.1em' }}
      >
        <span>↑ ↓ navigate</span>
      </div>
    </div>
  )
}
