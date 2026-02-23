import jwt from 'jsonwebtoken'
const SECRET = process.env.JWT_SECRET
export const createToken = (payload) => jwt.sign(payload, SECRET, { expiresIn: '7d' })
export const verifyToken = (token) => { try { return jwt.verify(token, SECRET) } catch { return null } }
export const getToken = (cookieHeader) => { if (!cookieHeader) return null; const m = cookieHeader.match(/token=([^;]+)/); return m ? m[1] : null }
export const setCookie = (res, token) => res.headers.set('Set-Cookie', `token=${token}; HttpOnly; Path=/; Max-Age=${7*24*3600}; SameSite=Strict${process.env.NODE_ENV==='production'?'; Secure':''}`)
export const clearCookie = (res) => res.headers.set('Set-Cookie', 'token=; HttpOnly; Path=/; Max-Age=0')
