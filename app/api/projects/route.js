import { NextResponse } from 'next/server'
import connectDB from '@/lib/db'
import Project from '@/models/Project'
import { withAuth } from '@/middleware/withAuth'

export async function GET() {
  await connectDB()
  return NextResponse.json(await Project.find().sort({ order: 1 }))
}
async function create(req) {
  const body = await req.json()
  await connectDB()
  const p = await Project.create({ ...body, techStack: body.techStack || [] })
  return NextResponse.json(p, { status: 201 })
}
export const POST = withAuth(create, 'admin')
