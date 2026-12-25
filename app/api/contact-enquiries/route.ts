import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { escapeEmailHtml, sendEmail } from '@/lib/email'
import { isAllowedRequestOrigin, noStoreHeaders } from '@/lib/security'

export const runtime = 'edge'

const contactEnquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254).optional().or(z.literal('')),
  phone: z.string().trim().min(7).max(30),
  subject: z.string().trim().min(2).max(100),
  message: z.string().trim().min(5).max(5000),
})

function getRequestOrigin(request: NextRequest): string {
  const proto = request.headers.get('x-forwarded-proto')
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host')
  return proto && host ? `${proto}://${host}` : request.nextUrl.origin
}

export async function POST(request: NextRequest) {
  const requestOrigin = request.headers.get('origin')
  if (!isAllowedRequestOrigin(requestOrigin, getRequestOrigin(request))) {
    return NextResponse.json(
      { message: 'Forbidden origin' },
      { status: 403, headers: noStoreHeaders() },
    )
  }

  const contentType = request.headers.get('content-type') || ''
  if (!contentType.toLowerCase().includes('application/json')) {
    return NextResponse.json(
      { message: 'Invalid content type' },
      { status: 415, headers: noStoreHeaders() },
    )
  }

  const parsed = contactEnquirySchema.safeParse(await request.json())
  if (!parsed.success) {
    return NextResponse.json(
      { message: 'Please check the contact form details.' },
      { status: 400, headers: noStoreHeaders() },
    )
  }

  const enquiry = parsed.data
  const staffEmail = process.env.RESEND_TO_EMAIL
  if (!staffEmail) {
    console.error('[email] Missing RESEND_TO_EMAIL')
    return NextResponse.json(
      { message: 'Email is temporarily unavailable. Please use WhatsApp instead.' },
      { status: 503, headers: noStoreHeaders() },
    )
  }

  const name = escapeEmailHtml(enquiry.name)
  const email = escapeEmailHtml(enquiry.email || 'Not provided')
  const phone = escapeEmailHtml(enquiry.phone)
  const subject = escapeEmailHtml(enquiry.subject)
  const message = escapeEmailHtml(enquiry.message).replace(/\n/g, '<br>')

  try {
    await sendEmail({
      to: staffEmail,
      subject: `Website enquiry: ${enquiry.subject}`,
      replyTo: enquiry.email || undefined,
      html: `
        <h2>New Applicare website enquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong><br>${message}</p>
      `,
    })

    if (enquiry.email) {
      await sendEmail({
        to: enquiry.email,
        subject: 'We received your Applicare enquiry',
        html: `
          <p>Hello ${name},</p>
          <p>Thank you for contacting Applicare. We have received your enquiry and will respond within 24 hours.</p>
          <p><strong>Your subject:</strong> ${subject}</p>
          <p>Best regards,<br>The Applicare Team</p>
        `,
      })
    }

    return NextResponse.json(
      { message: 'Your enquiry was sent by email.' },
      { status: 200, headers: noStoreHeaders() },
    )
  } catch (error) {
    console.error('[email] Contact enquiry failed', {
      message: error instanceof Error ? error.message : 'Unknown email error',
    })
    return NextResponse.json(
      { message: 'Email could not be sent. Please use WhatsApp instead.' },
      { status: 502, headers: noStoreHeaders() },
    )
  }
}
