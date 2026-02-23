import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import Project from '@/models/Project'
import { withAuth } from '@/middleware/withAuth'

async function update(req, { params }) {
  await connectDB()
  const p = await Project.findByIdAndUpdate(params.id, await req.json(), { new: true })
  return NextResponse.json(p)
}
async function del(_, { params }) {
  await connectDB(); await Project.findByIdAndDelete(params.id)
  return NextResponse.json({ ok: true })
}
export const PUT = withAuth(update, 'admin')
export const DELETE = withAuth(del, 'admin')
