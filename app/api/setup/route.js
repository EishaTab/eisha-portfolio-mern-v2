import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import User from '@/models/User'
import Project from '@/models/Project'

const SEED_PROJECTS = [
  { title: 'Prestige Ride', description: 'Maintained and updated PrestigeRide.com — backend improvements, bug fixes, new module integrations. Optimized database operations and ensured seamless booking, auth, and admin panel features.', techStack: ['React.js','Node.js','Express.js','MongoDB'], liveUrl: 'https://prestigeride.com', order: 1, featured: true },
  { title: 'Rocoads', description: 'Publisher platform with MERN stack dashboard to optimize website monetization through targeted ad integration and enhanced user experiences.', techStack: ['React.js','Node.js','MongoDB','Express.js'], order: 2, featured: true },
  { title: 'Taurgo', description: 'Platform connecting designers and clients for 3D home tours — order management, project assignment, and payment processing via Stripe.', techStack: ['React.js','Node.js','MongoDB','Stripe'], order: 3, featured: true },
  { title: 'Seekthrill', description: 'MERN-based tourism platform connecting travelers with local tour operators for seamless booking and discovery.', techStack: ['React.js','Node.js','Express.js','MongoDB'], order: 4, featured: true },
]

export async function POST(req) {
  try {
    const { email, password, setupKey } = await req.json()
    if (setupKey !== 'setup123' && setupKey !== process.env.SETUP_KEY)
      return NextResponse.json({ error: 'Invalid setup key' }, { status: 401 })
    await connectDB()
    if (await User.findOne({ role: 'admin' }))
      return NextResponse.json({ error: 'Admin already exists' }, { status: 400 })
    const admin = await User.create({ email: email || 'EishaTabassum0@gmail.com', password: password || 'Admin@12345', role: 'admin' })
    if (!(await Project.countDocuments())) await Project.insertMany(SEED_PROJECTS)
    return NextResponse.json({ ok: true, email: admin.email, note: 'DELETE /app/api/setup/route.js now!' })
  } catch (e) { return NextResponse.json({ error: e.message }, { status: 500 }) }
}
