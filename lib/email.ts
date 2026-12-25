interface SendEmailOptions {
  to: string
  subject: string
  html: string
  replyTo?: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export function escapeEmailHtml(value: string): string {
  return escapeHtml(value)
}

export async function sendEmail(options: SendEmailOptions): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM_EMAIL

  if (!apiKey) {
    throw new Error('Email is not configured: missing RESEND_API_KEY')
  }
  if (!from) {
    throw new Error('Email is not configured: missing RESEND_FROM_EMAIL')
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [options.to],
      subject: options.subject,
      html: options.html,
      ...(options.replyTo ? { reply_to: options.replyTo } : {}),
    }),
    cache: 'no-store',
  })

  if (!response.ok) {
    const responseText = await response.text()
    console.error('[email] Resend rejected an email', {
      status: response.status,
      response: responseText.slice(0, 500),
    })
    throw new Error('The email provider rejected the request.')
  }
}
