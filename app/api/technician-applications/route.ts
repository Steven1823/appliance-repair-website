import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import { escapeEmailHtml, sendEmail } from '@/lib/email'
import { isAllowedRequestOrigin, noStoreHeaders } from '@/lib/security'

export const runtime = 'edge'

const technicianApplicationSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(30),
  county: z.string().trim().min(2).max(80),
  town: z.string().trim().min(2).max(120),
  otherCounties: z.string().trim().max(300).optional(),
  appliances: z.array(z.string().trim().min(1).max(100)).min(1).max(20),
  brands: z.array(z.string().trim().min(1).max(100)).max(30),
  otherBrands: z.string().trim().max(300).optional(),
  experience: z.string().trim().min(1).max(80),
  training: z.string().trim().max(120).optional(),
  transport: z.string().trim().max(120).optional(),
  tools: z.string().trim().max(1000).optional(),
  consent: z.literal(true),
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

  let rawBody: unknown
  try {
    rawBody = await request.json()
  } catch {
    return NextResponse.json(
      { message: 'Invalid application data.' },
      { status: 400, headers: noStoreHeaders() },
    )
  }

  const parsed = technicianApplicationSchema.safeParse(rawBody)
  if (!parsed.success) {
    return NextResponse.json(
      { message: 'Please check the application details and try again.' },
      { status: 400, headers: noStoreHeaders() },
    )
  }

  const staffEmail = process.env.RESEND_TO_EMAIL
  if (!staffEmail) {
    console.error('[email] Missing RESEND_TO_EMAIL')
    return NextResponse.json(
      { message: 'Email is temporarily unavailable. You can still send the application in WhatsApp.' },
      { status: 503, headers: noStoreHeaders() },
    )
  }

  const application = parsed.data
  const html = [
    '<h2>New Applicare technician application</h2>',
    `<p><strong>Full name:</strong> ${escapeEmailHtml(application.fullName)}</p>`,
    `<p><strong>Phone / WhatsApp:</strong> ${escapeEmailHtml(application.phone)}</p>`,
    `<p><strong>County:</strong> ${escapeEmailHtml(application.county)}</p>`,
    `<p><strong>Town / area:</strong> ${escapeEmailHtml(application.town)}</p>`,
    `<p><strong>Other counties:</strong> ${escapeEmailHtml(application.otherCounties || 'Not specified')}</p>`,
    `<p><strong>Appliances repaired:</strong> ${application.appliances.map(escapeEmailHtml).join(', ')}</p>`,
    `<p><strong>Brands worked on:</strong> ${[...application.brands, ...(application.otherBrands ? [`Other: ${application.otherBrands}`] : [])].map(escapeEmailHtml).join(', ') || 'Not specified'}</p>`,
    `<p><strong>Years of experience:</strong> ${escapeEmailHtml(application.experience)}</p>`,
    `<p><strong>Training / certificate:</strong> ${escapeEmailHtml(application.training || 'Not specified')}</p>`,
    `<p><strong>Transport:</strong> ${escapeEmailHtml(application.transport || 'Not specified')}</p>`,
    `<p><strong>Tools owned:</strong><br>${escapeEmailHtml(application.tools || 'Not specified').replace(/\n/g, '<br>')}</p>`,
    '<p>The applicant consented to be contacted about technician work and verification of their details.</p>',
  ].join('')

  try {
    await sendEmail({
      to: staffEmail,
      subject: `Technician application: ${application.fullName}`,
      html,
    })

    return NextResponse.json(
      { message: 'Your application was emailed to Applicare.' },
      { status: 200, headers: noStoreHeaders() },
    )
  } catch (error) {
    console.error('[email] Technician application failed', {
      message: error instanceof Error ? error.message : 'Unknown email error',
    })
    return NextResponse.json(
      { message: 'Email could not be sent. You can still send the application in WhatsApp.' },
      { status: 502, headers: noStoreHeaders() },
    )
  }
}
