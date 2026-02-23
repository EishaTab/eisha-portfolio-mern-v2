import { verifyToken, getToken } from '@/lib/auth'
import { NextResponse } from 'next/server'
export function withAuth(handler, role = null) {
  return async (req, ctx) => {
    const token = getToken(req.headers.get('cookie'))
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const user = verifyToken(token)
    if (!user) return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
    if (role && user.role !== role) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    req.user = user
    return handler(req, ctx)
  }
}
