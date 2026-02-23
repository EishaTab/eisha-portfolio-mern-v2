// lib/cookies.js
export function setAuthCookie(res, token) {
  res.headers.set('Set-Cookie', `token=${token}; HttpOnly; Path=/; Max-Age=${7*24*60*60}; SameSite=Strict${process.env.NODE_ENV==='production'?'; Secure':''}`)
}
export function clearAuthCookie(res) {
  res.headers.set('Set-Cookie', 'token=; HttpOnly; Path=/; Max-Age=0; SameSite=Strict')
}
export function getTokenFromCookies(cookieHeader) {
  if (!cookieHeader) return null
  const m = cookieHeader.match(/token=([^;]+)/)
  return m ? m[1] : null
}
