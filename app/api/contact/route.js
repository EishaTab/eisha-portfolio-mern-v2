import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req) {
  try {
    const { name, email, subject, message } = await req.json()

    if (!name || !email || !subject || !message) {
      console.log('❌ Missing required fields')
      return NextResponse.json({ error: 'All fields required' }, { status: 400 })
    }

    console.log('📩 New contact request received')

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })

    console.log('⏳ Sending email...')

    const info = await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: 'eishatabassum21@gmail.com',
      subject: `New Contact: ${subject}`,
      html: `
        <h3>New Message from Portfolio</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
    })

    console.log('✅ Email sent successfully!')
    console.log('📨 Message ID:', info.messageId)

    return NextResponse.json({ ok: true }, { status: 200 })

  } catch (error) {
    console.error('❌ Email sending failed:')
    console.error(error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}