import { NextResponse } from 'next/server'
import { verifyToken, getToken } from './lib/auth'
export function middleware(request) {
  const { pathname } = request.nextUrl
  if (pathname.startsWith('/admin') && pathname !== '/admin/login') {
    const token = getToken(request.headers.get('cookie'))
    const user = token ? verifyToken(token) : null
    if (!user || user.role !== 'admin') return NextResponse.redirect(new URL('/admin/login', request.url))
  }
  return NextResponse.next()
}
export const config = { matcher: ['/admin/:path*'] }
