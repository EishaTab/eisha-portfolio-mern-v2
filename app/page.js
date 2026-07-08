import Image from "next/image";
import LandingEffects from "./landing-effects";
import heroImage from "./images/hero.png";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#solutions", label: "Solutions" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

const heroStats = [
  { value: "4+", label: "Years engineering" },
  { value: "50+", label: "Products shipped" },
  { value: "95%", label: "On-time delivery" },
];

const aboutStats = [
  { value: "4+", label: "Years engineering" },
  { value: "50+", label: "Products shipped" },
  { value: "95%", label: "On-time delivery" },
  { value: "3.6", label: "CGPA · Gold Medal" },
];

const education = [
  {
    title: "BSc Software Engineering",
    place: "University of Agriculture, Faisalabad",
    meta: "Gold Medalist · GPA 3.6",
  },
  {
    title: "FSc Pre-Engineering",
    place: "Laboratory Girls H.S.S. Faisalabad",
    meta: "1st Position · Grade A+",
  },
  {
    title: "MERN Stack Certification",
    place: "Gamica Cloud",
    meta: "Jul – Dec 2022 · 10+ Projects",
  },
];

const skillGroups = [
  {
    title: "Problem-Solving",
    items: [
      "Requirements analysis",
      "Scoping & MVP planning",
      "Systems thinking",
      "Debugging complex issues",
      "Performance optimization",
      "Trade-off decisions",
    ],
  },
  {
    title: "Software Engineering",
    items: [
      "Full-stack architecture",
      "REST API design",
      "Data modeling",
      "Clean, maintainable code",
      "Refactoring legacy code",
      "Code review & testing",
    ],
  },
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "JavaScript (ES6+)", "Responsive UI", "Tailwind CSS", "Material UI"],
  },
  {
    title: "Backend & Data",
    items: ["Node.js", "Express.js", "MongoDB", "Firebase", "Auth & Security (JWT)", "Payment & 3rd-party APIs"],
  },
  {
    title: "Delivery & Collaboration",
    items: [
      "Agile / Scrum",
      "Git & GitHub",
      "Clear client communication",
      "Documentation & hand-off",
      "QA before ship",
      "Meeting deadlines",
    ],
  },
  {
    title: "Tools",
    items: ["VS Code", "Postman", "Stripe / PayPal", "Vercel & deployment", "Figma hand-off", "CI basics"],
  },
];

const problems = [
  {
    pain: "“We have an idea but no product to show for it.”",
    fix: "I turn concepts into a working, launchable MVP — fast enough to test with real users, solid enough to grow.",
  },
  {
    pain: "“Our app is slow, buggy, and losing users.”",
    fix: "I track down the root causes, cut load times, and make it stable enough to trust in production.",
  },
  {
    pain: "“We inherited a codebase no one wants to touch.”",
    fix: "I untangle and stabilize it, then modernize it so your team can ship with confidence again.",
  },
  {
    pain: "“My team burns hours on manual, repetitive work.”",
    fix: "I automate the busywork with the right integrations so they can focus on the business.",
  },
  {
    pain: "“We keep losing customers at signup or checkout.”",
    fix: "I fix the critical path — auth, payments, booking — so the moments that make you money just work.",
  },
  {
    pain: "“We’re growing, but the product keeps breaking.”",
    fix: "I re-architect for scale so more traffic means more revenue, not more downtime.",
  },
];

const process = [
  {
    no: "01",
    title: "Discovery & Strategy",
    summary: "I start by understanding the problem, users, and goals — before a single line of code.",
    points: [
      "Run structured discovery sessions to map requirements, user flows, and success metrics.",
      "Align on scope, priorities, and the right technical direction.",
      "Deliverable: a clear project blueprint and milestone roadmap.",
    ],
  },
  {
    no: "02",
    title: "Architecture & Planning",
    summary: "I design a scalable foundation that won't need rebuilding as the product grows.",
    points: [
      "Model the data, define API contracts, and choose the right MERN / Next.js architecture.",
      "Plan for scalability, security, and performance from day one.",
      "Deliverable: system architecture, data models, and API specifications.",
    ],
  },
  {
    no: "03",
    title: "Iterative Development",
    summary: "I build in focused, testable sprints, so you see real progress every week.",
    points: [
      "Ship full-stack features in Agile sprints — React / Next.js front end, Node / Express APIs, MongoDB.",
      "Write clean, reusable, maintainable code with regular check-ins and demos.",
      "Deliverable: working, demoable increments at the end of each sprint.",
    ],
  },
  {
    no: "04",
    title: "Testing & Optimization",
    summary: "I harden, tune, and polish until the product is fast and reliable.",
    points: [
      "Test across devices, squash bugs, and optimize API response times and load performance.",
      "Review and refactor code for long-term maintainability.",
      "Deliverable: a stable, performance-tuned, production-ready build.",
    ],
  },
  {
    no: "05",
    title: "Launch & Support",
    summary: "I deploy with confidence and stay for the long run.",
    points: [
      "Handle production deployment, monitoring, and post-launch fixes.",
      "Provide documentation plus ongoing maintenance and enhancements.",
      "Deliverable: a live product and dependable ongoing support.",
    ],
  },
];

const experience = [
  {
    role: "Software Engineer",
    company: "OPT Link Hub",
    period: "May 2025 – Present",
    location: "Lahore · Remote",
    points: [
      "Keep a live car-booking platform running reliably — diagnosing production issues and shipping fixes that directly protect bookings and revenue.",
      "Improve API performance and reliability so pages load faster and daily operations run smoothly for real users.",
      "Work directly with product and operations to turn business needs into practical, shipped changes.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Voltic Inc",
    period: "Aug 2024 – May 2025",
    location: "Faisalabad",
    points: [
      "Took a cold-email marketing platform from rough edges to a stable, usable product across campaigns, contacts, templates, and analytics.",
      "Broke complex requirements into scalable modules and shipped them without disrupting existing workflows.",
      "Focused on reliability and UX so the team could depend on the tool day to day.",
    ],
  },
  {
    role: "Software Engineer",
    company: "EWD Tech",
    period: "Jul 2023 – Jul 2024",
    location: "Faisalabad",
    points: [
      "Delivered 15+ client applications end to end at a 95% on-time rate — scoping, building, and shipping to deadline.",
      "Designed APIs and data models around real business logic, not just generic CRUD, keeping products maintainable as they grew.",
      "Owned features across frontend and backend, translating client feedback into working software.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Gamica Cloud",
    period: "Jan 2023 – Jun 2023",
    location: "Faisalabad",
    points: [
      "Built full-stack features while mastering software-engineering fundamentals — clean structure, API design, and data modeling.",
      "Completed 10+ projects, learning to turn specs into working, reviewable code.",
    ],
  },
];

const projects = [
  {
    kind: "Luxury Ride & Chauffeur Booking Platform",
    body: "A live booking business was losing time to slow pages and missing booking controls. I optimized the APIs, cut load times, and shipped reservation cancellation plus admin tooling — making daily operations faster and more reliable.",
    tech: ["React", "Node", "Express", "MongoDB", "Stripe"],
  },
  {
    kind: "URL Shortener & Link Analytics SaaS",
    body: "Marketers needed branded links and real visibility into what happens after the click. I built custom short links, QR codes, and a real-time analytics dashboard covering traffic, geography, and devices.",
    tech: ["React", "Node", "Express", "MongoDB"],
  },
  {
    kind: "Travel Discovery & Trip-Matching App",
    body: "Solo travelers wanted to find destinations and trustworthy trip partners. I built profile matching, itinerary planning, and a searchable discovery feed that turns browsing into real connections.",
    tech: ["React", "Node", "Express", "MongoDB"],
  },
  {
    kind: "3D Home Tour Marketplace",
    body: "Designers and clients had no simple way to transact around 3D home tours. I built the full marketplace — order management, project assignment, and payments — so both sides could work in one place.",
    tech: ["React", "Node", "Express", "PayPal"],
  },
  {
    kind: "Cold Email Automation Platform",
    body: "A sales team was juggling outreach across scattered tools. I built one platform for campaigns, reusable templates, contacts, scheduling, and performance tracking — outreach run from a single place.",
    tech: ["React", "Node", "MongoDB"],
  },
  {
    kind: "Tourism Booking Marketplace",
    body: "Local tour operators had no scalable way to reach travelers. I built the booking and management system — search, listings, and reservations — connecting supply and demand reliably.",
    tech: ["React", "Node", "Express", "MongoDB"],
  },
];

function SectionHeader({ index, title, id }) {
  return (
    <div className="section-header" id={id}>
      <span className="section-index">{index} /</span>
      <h2 className="section-title">{title}</h2>
      <span className="section-rule" aria-hidden="true"></span>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <div className="page">
        <header className="topbar">
          <div className="nav">
            <a className="brand" href="#home">
              <span className="brand-name">EISHA</span>
              <span className="brand-tag" data-nav-current>
                · HOME
              </span>
            </a>

            <button
              className="nav-toggle"
              type="button"
              aria-expanded="false"
              aria-label="Open menu"
            >
              <span></span>
              <span></span>
            </button>

            <nav className="nav-panel">
              {navLinks.map((link) => (
                <a href={link.href} key={link.href} data-nav-link>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <main>
          {/* ---------------- HERO ---------------- */}
          <section className="hero" id="home">
            <div className="shell hero-inner">
              <div className="hero-copy">
                <p className="hero-kicker">
                  <span className="tick" aria-hidden="true"></span>
                  Full-Stack Software Engineer · Freelance & full-time
                </p>
                <h1 className="hero-title">
                  I BUILD FAST, RELIABLE
                  <br />
                  <span className="hero-title-accent">WEB APPLICATIONS</span>
                </h1>
                <p className="hero-lead">
                  I&apos;m <strong>Eisha</strong> — a software engineer who helps founders
                  and teams turn messy requirements into clean, reliable products that ship on time.
                  4+ years across the full stack, with React, Next.js, Node, and MongoDB as my
                  toolkit.
                </p>

                <div className="hero-actions">
                  <a className="btn btn-primary" href="#projects">
                    View Projects
                  </a>
                  <a className="btn btn-ghost" href="#contact">
                    Start a Project
                  </a>
                </div>

                <div className="hero-stats">
                  {heroStats.map((stat) => (
                    <div className="hero-stat" key={stat.label}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hero-portrait">
                <div className="hero-portrait-frame">
                  <Image
                    src={heroImage}
                    alt="Eisha, Software Engineer"
                    fill
                    priority
                    sizes="(max-width: 900px) 260px, 540px"
                  />
                  <span className="hero-portrait-badge">
                    <span className="dot" aria-hidden="true"></span>
                    Open to work
                  </span>
                </div>
              </div>
            </div>
            <div className="scroll-hint" aria-hidden="true">
              <span>SCROLL</span>
              <span className="scroll-line"></span>
            </div>
          </section>

          {/* ---------------- ABOUT ---------------- */}
          <section className="section" id="about">
            <div className="shell">
              <SectionHeader index="01" title="ABOUT ME" />

              <div className="about-grid">
                <div className="about-copy">
                  <p>
                    I&apos;m a <span className="hl">software engineer</span> who cares about one
                    thing above the stack: solving the actual problem. I start from what a business
                    needs, then build the cleanest, most reliable path to it across frontend and
                    backend.
                  </p>
                  <p>
                    From cold-email marketing platforms at <span className="ink">Voltic Inc</span>{" "}
                    to live car-booking systems at <span className="ink">OPT Link Hub</span>,
                    I&apos;ve shipped real production software that businesses depend on daily — and I
                    communicate clearly the whole way through.
                  </p>
                  <p>
                    I graduated as a <span className="hl">Gold Medalist</span> in Software
                    Engineering from the University of Agriculture, Faisalabad. The fundamentals —
                    clean architecture, data modeling, and smart trade-offs — are why my work holds
                    up as it grows.
                  </p>

                  <p className="about-label">Education</p>
                  <ul className="edu-list">
                    {education.map((edu) => (
                      <li key={edu.title}>
                        <strong>{edu.title}</strong>
                        <span className="edu-place">{edu.place}</span>
                        <span className="edu-meta">{edu.meta}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="stat-grid">
                  {aboutStats.map((stat) => (
                    <div className="hud-card stat-card" key={stat.label}>
                      <strong className="stat-value">{stat.value}</strong>
                      <span className="stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ---------------- SKILLS ---------------- */}
          <section className="section" id="skills">
            <div className="shell">
              <SectionHeader index="02" title="SKILLS" />

              <div className="skills-grid">
                {skillGroups.map((group) => (
                  <article className="hud-card skill-card" key={group.title}>
                    <h3 className="skill-title">{group.title}</h3>
                    <ul className="skill-list">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ---------------- EXPERIENCE ---------------- */}
          <section className="section" id="experience">
            <div className="shell">
              <SectionHeader index="03" title="EXPERIENCE" />

              <div className="exp-list">
                {experience.map((job) => (
                  <article className="exp-item" key={job.period}>
                    <div className="exp-meta">
                      <span className="exp-period">{job.period}</span>
                      <span className="exp-location">{job.location}</span>
                    </div>
                    <div className="exp-body">
                      <h3 className="exp-role">{job.role}</h3>
                      <p className="exp-company">{job.company}</p>
                      <ul>
                        {job.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ---------------- PROJECTS ---------------- */}
          <section className="section" id="projects">
            <div className="shell">
              <SectionHeader index="04" title="SELECTED WORK" />
              <p className="section-note">
                Client and product names are kept confidential. Each one is a real business problem,
                solved end to end — from data modeling and APIs to the interfaces people actually use.
              </p>

              <div className="projects-grid">
                {projects.map((project, i) => (
                  <article className="hud-card project-card" key={project.kind}>
                    <div className="project-top">
                      <span className="project-tag">CONFIDENTIAL</span>
                      <span className="project-no">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="project-title">{project.kind}</h3>
                    <p className="project-body">{project.body}</p>
                    <ul className="project-tech">
                      {project.tech.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ---------------- SOLUTIONS ---------------- */}
          <section className="section" id="solutions">
            <div className="shell">
              <SectionHeader index="05" title="PROBLEMS I SOLVE" />
              <p className="section-note">
                The real business problems I help founders and teams solve — from getting a first
                product launched to scaling what already works.
              </p>

              <ul className="problems-list">
                {problems.map((problem) => (
                  <li className="problem-item" key={problem.pain}>
                    <span className="problem-pain">{problem.pain}</span>
                    <span className="problem-fix">{problem.fix}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ---------------- PROCESS ---------------- */}
          <section className="section" id="process">
            <div className="shell">
              <SectionHeader index="06" title="HOW I WORK" />
              <p className="section-note">
                A structured, iterative process that keeps projects predictable and transparent — and
                built to scale from the first sprint.
              </p>

              <div className="process-list">
                {process.map((step) => (
                  <article className="process-step" key={step.no}>
                    <div className="process-head">
                      <span className="process-num">{step.no} /</span>
                      <h3 className="process-title">{step.title}</h3>
                      <p className="process-summary">{step.summary}</p>
                    </div>
                    <ul className="process-points">
                      {step.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* ---------------- CONTACT ---------------- */}
          <section className="section" id="contact">
            <div className="shell">
              <SectionHeader index="07" title="GET IN TOUCH" />

              <div className="contact-grid">
                <div className="contact-copy">
                  <h3 className="contact-head">
                    Have a product to build or a codebase to rescue?
                  </h3>
                  <p>
                    I take on freelance and contract work, and I&apos;m open to full-time roles. Tell
                    me the problem you&apos;re trying to solve — I&apos;ll tell you how I&apos;d ship
                    it.
                  </p>
                  <a className="btn btn-primary" href="mailto:eishatab.dev@gmail.com">
                    eishatab.dev@gmail.com
                  </a>
                </div>

                <div className="contact-links">
                  <a
                    className="hud-card contact-card"
                    href="https://github.com/EishaTab"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-label">GitHub</span>
                    <strong>@EishaTab</strong>
                    <span className="contact-arrow" aria-hidden="true">↗</span>
                  </a>
                  <a
                    className="hud-card contact-card"
                    href="https://www.linkedin.com/in/eishatab/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-label">LinkedIn</span>
                    <strong>in/eishatab</strong>
                    <span className="contact-arrow" aria-hidden="true">↗</span>
                  </a>
                  <a
                    className="hud-card contact-card"
                    href="https://www.google.com/maps/place/Lahore,+Pakistan"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-label">Location</span>
                    <strong>Lahore, Pakistan</strong>
                    <span className="contact-arrow" aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          <footer className="site-footer">
            <div className="shell footer-inner">
              <span>© 2026 EISHA</span>
              <span>SOFTWARE ENGINEER · LAHORE, PK · AVAILABLE WORLDWIDE</span>
            </div>
          </footer>
        </main>
      </div>
      <LandingEffects />
    </>
  );
}
