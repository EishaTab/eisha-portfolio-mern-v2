import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import User from '@/models/User'
import { createToken, setCookie } from '@/lib/auth'
export async function POST(req) {
  try {
    const { email, password } = await req.json()
    if (!email || !password) return NextResponse.json({ error: 'Email and password required' }, { status: 400 })
    await connectDB()
    const user = await User.findOne({ email })
    if (!user || !(await user.comparePassword(password)) || user.role !== 'admin')
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    const token = createToken({ id: user._id.toString(), email: user.email, role: user.role })
    const res = NextResponse.json({ ok: true })
    setCookie(res, token)
    return res
  } catch (e) { return NextResponse.json({ error: 'Server error' }, { status: 500 }) }
}
