'use client'

import { useState, type FormEvent } from 'react'
import { MessageCircle } from 'lucide-react'

const inputClass =
  'mt-2 w-full min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-100'

type Props = {
  programs: string[]
}

export default function TrainingEnquiryForm({ programs }: Props) {
  const [error, setError] = useState('')
  const [status, setStatus] = useState('')
  const [whatsAppUrl, setWhatsAppUrl] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const fullName = String(formData.get('fullName') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const program = String(formData.get('program') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()
    const normalizedPhone = phone.replace(/[\s()-]/g, '')
    const phoneDigits = normalizedPhone.startsWith('+')
      ? normalizedPhone.slice(1)
      : normalizedPhone

    if (fullName.length < 2) {
      setError('Enter your name so we know who to contact.')
      return
    }
    if (!/^(?:254|0)(?:7\d{8}|1\d{8})$/.test(phoneDigits)) {
      setError('Enter a valid Kenyan mobile number, such as 0712 345 678.')
      return
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address or leave it blank.')
      return
    }
    if (!program) {
      setError('Choose the training program you are interested in.')
      return
    }

    setError('')
    setStatus('')
    const enquiry = [
      '*APPLICARE TRAINING ENQUIRY*',
      '',
      `*Name:* ${fullName}`,
      `*Phone / WhatsApp:* ${phone}`,
      ...(email ? [`*Email:* ${email}`] : []),
      `*Program:* ${program}`,
      `*Question:* ${message || 'Please share more information about schedules and fees.'}`,
    ].join('\n')
    const url = `https://wa.me/254704118177?${new URLSearchParams({ text: enquiry }).toString()}`
    setWhatsAppUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
    setStatus('WhatsApp opened with your enquiry. Review it and press Send to contact Applicare.')
  }

  return (
    <section id="training-enquiry" className="scroll-mt-24 bg-gray-50 py-14 sm:py-18">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <p className="font-bold uppercase tracking-wider text-orange-600">Ask us directly</p>
          <h2 className="mt-2 text-3xl font-bold text-gray-900">Training enquiry</h2>
          <p className="mt-3 text-gray-600">
            Share a few details and we&apos;ll help with program information, schedules and fees.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="training-full-name" className="font-semibold text-gray-800">Your name <span className="text-red-600">*</span></label>
              <input id="training-full-name" name="fullName" autoComplete="name" required maxLength={120} className={inputClass} />
            </div>
            <div>
              <label htmlFor="training-phone" className="font-semibold text-gray-800">Phone / WhatsApp <span className="text-red-600">*</span></label>
              <input id="training-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="0712 345 678" required maxLength={24} className={inputClass} />
            </div>
            <div>
              <label htmlFor="training-email" className="font-semibold text-gray-800">Email <span className="font-normal text-gray-500">(optional)</span></label>
              <input id="training-email" name="email" type="email" autoComplete="email" maxLength={254} className={inputClass} />
            </div>
            <div>
              <label htmlFor="training-program" className="font-semibold text-gray-800">Program of interest <span className="text-red-600">*</span></label>
              <select id="training-program" name="program" required defaultValue="" className={inputClass}>
                <option value="" disabled>Select a program</option>
                {programs.map((program) => <option key={program}>{program}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="training-question" className="font-semibold text-gray-800">What would you like to know? <span className="font-normal text-gray-500">(optional)</span></label>
            <textarea id="training-question" name="message" rows={3} maxLength={2000} placeholder="Ask about fees, dates, location or course requirements" className={inputClass} />
          </div>

          {error && <p className="text-sm text-red-700" role="alert">{error}</p>}
          {status && (
            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-950" aria-live="polite">
              <p>{status}</p>
              {whatsAppUrl && (
                <a className="mt-3 inline-flex min-h-11 items-center justify-center rounded-lg bg-green-700 px-5 py-2 font-semibold text-white hover:bg-green-800" href={whatsAppUrl} target="_blank" rel="noopener noreferrer">
                  Reopen WhatsApp enquiry
                </a>
              )}
            </div>
          )}

          <button type="submit" className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 font-bold text-white transition hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-200">
            <MessageCircle size={20} aria-hidden="true" />
            Send training enquiry in WhatsApp
          </button>
          <p className="text-center text-xs leading-relaxed text-gray-500">
            WhatsApp opens with your enquiry ready. Review it and press Send to submit it to Applicare.
          </p>
        </form>
      </div>
    </section>
  )
}
