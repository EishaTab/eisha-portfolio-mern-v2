# Eisha Tabassum Portfolio v2 — Cyberpunk OS Edition

Next.js 14 · Tailwind CSS · MongoDB · Custom JWT Auth · Vertical Nav · Panel-based Navigation

---

## ✨ Design Philosophy

**Cyberpunk OS / Holographic Terminal** aesthetic:
- Vertical sidebar navigation (click to switch panels — NO scroll navigation)
- Each section = a full-screen panel with slide-in transition
- Scanline overlay + grid background + corner decorations
- Live clock status bar at bottom
- Glitch animation on hero name
- Crosshair cursor throughout

---

## 🚀 Quick Start

```bash
# 1. Install
npm install

# 2. Create env file
cp .env.example .env.local
# → Fill in MONGODB_URI and JWT_SECRET

# 3. Run
npm run dev
```

---

## 📁 Folder Structure

```
app/
  page.js              # Shell: sidebar + panel switcher
  layout.js
  globals.css          # All styles + cyberpunk theme
  admin/
    page.js            # Admin dashboard
    login/page.js      # Login page
  api/
    auth/{login,logout}/route.js
    contact/route.js + [id]/route.js
    projects/route.js + [id]/route.js
    setup/route.js     # ONE-TIME admin seed

components/sections/
  HeroPanel.js
  AboutPanel.js
  SkillsPanel.js
  ExperiencePanel.js
  ProjectsPanel.js     # Click project to expand detail
  ContactPanel.js

lib/          db.js · auth.js · cookies.js
middleware/   withAuth.js (RBAC wrapper)
middleware.js Next.js edge protection for /admin
models/       User.js · Contact.js · Project.js
```

---

## 🔑 Create First Admin (One-Time)

```bash
curl -X POST http://localhost:3000/api/setup \
  -H "Content-Type: application/json" \
  -d '{"email":"EishaTabassum0@gmail.com","password":"YourPass!","setupKey":"setup123"}'
```

> ⚠️ Delete `app/api/setup/route.js` after this!

---

## 🌐 Deploy to Vercel

1. Push to GitHub
2. Import on [vercel.com](https://vercel.com)
3. Add env vars: `MONGODB_URI`, `JWT_SECRET`
4. Deploy → call setup endpoint → delete setup file → redeploy

---

## 🎨 Customize

- **Colors**: CSS variables in `globals.css` under `:root`
- **Content**: Edit arrays inside each Panel component
- **Projects**: Use Admin Dashboard (CRUD)
- **Fonts**: Change Google Fonts import in `globals.css`
