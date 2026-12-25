'use client'

import { useState, type FormEvent, type ReactNode } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  Award,
  Check,
  Clock,
  ChevronRight,
  ClipboardCheck,
  Copy,
  MessageCircle,
  Wrench,
} from 'lucide-react'
import {
  appliances,
  brands,
  counties,
  experienceOptions,
  trainingOptions,
  transportOptions,
} from '@/lib/technician-application-options'

type FormErrors = Record<string, string>

const inputClass =
  'mt-2 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-100'

const sectionCardClass = 'rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8'

function FieldError({ children }: { children?: ReactNode }) {
  if (!children) return null
  return <p className="mt-2 text-sm text-red-700" role="alert">{children}</p>
}

export default function TechnicianApplication({
  mode = 'full',
}: {
  mode?: 'full' | 'form-only'
}) {
  const [errors, setErrors] = useState<FormErrors>({})
  const [applicationMessage, setApplicationMessage] = useState('')
  const [whatsAppUrl, setWhatsAppUrl] = useState('')
  const [copyStatus, setCopyStatus] = useState('')
  const [submissionStatus, setSubmissionStatus] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const nextErrors: FormErrors = {}
    const fullName = String(data.get('fullName') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const normalizedPhone = phone.replace(/[\s()-]/g, '')
    const phoneDigits = normalizedPhone.startsWith('+')
      ? normalizedPhone.slice(1)
      : normalizedPhone
    const county = String(data.get('county') ?? '')
    const town = String(data.get('town') ?? '').trim()
    const selectedAppliances = data.getAll('appliances').map(String)
    const selectedBrands = data.getAll('brands').map(String)
    const experience = String(data.get('experience') ?? '')
    const consent = data.get('consent') === 'on'

    if (!fullName) nextErrors.fullName = 'Enter your full name.'
    if (!phone) {
      nextErrors.phone = 'Enter your phone or WhatsApp number.'
    } else if (!/^(?:254|0)(?:7\d{8}|1\d{8})$/.test(phoneDigits)) {
      nextErrors.phone = 'Enter a valid Kenyan mobile number, such as 0712 345 678 or +254 712 345 678.'
    }
    if (!county) nextErrors.county = 'Select the county where you work.'
    if (!town) nextErrors.town = 'Enter your town or area.'
    if (selectedAppliances.length === 0) {
      nextErrors.appliances = 'Select at least one type of appliance you repair.'
    }
    if (!experience) nextErrors.experience = 'Select your years of experience.'
    if (!consent) nextErrors.consent = 'Consent is required before you can continue.'

    setErrors(nextErrors)
    setCopyStatus('')
    setSubmissionStatus('')
    if (Object.keys(nextErrors).length > 0) {
      setApplicationMessage('')
      setWhatsAppUrl('')
      return
    }

    const training = String(data.get('training') ?? '')
    const transport = String(data.get('transport') ?? '')
    const otherBrands = String(data.get('otherBrands') ?? '').trim()
    const otherCounties = String(data.get('otherCounties') ?? '').trim()
    const nationalId = String(data.get('nationalId') ?? '').trim()
    const tools = String(data.get('tools') ?? '').trim()
    const application = [
      '*APPLICARE TECHNICIAN NETWORK APPLICATION*',
      '',
      `*Full name:* ${fullName}`,
      `*Phone / WhatsApp:* ${phone}`,
      ...(nationalId ? [`*National ID number:* ${nationalId}`] : []),
      '',
      `*County:* ${county}`,
      `*Town / area:* ${town}`,
      `*Other counties covered:* ${otherCounties || 'Not specified'}`,
      '',
      `*Appliances repaired:* ${selectedAppliances.join(', ')}`,
      `*Brands worked on:* ${[...selectedBrands, ...(otherBrands ? [`Other: ${otherBrands}`] : [])].join(', ') || 'Not specified'}`,
      '',
      `*Years of experience:* ${experience}`,
      `*Training / certificate:* ${training || 'Not specified'}`,
      `*Transport:* ${transport || 'Not specified'}`,
      `*Tools owned:* ${tools || 'Not specified'}`,
      '',
      'I agree that Applicare may contact me about technician work and verify the details I have given.',
    ].join('\n')
    const encodedMessage = new URLSearchParams({ text: application }).toString()
    const url = `https://wa.me/254704118177?${encodedMessage}`

    setApplicationMessage(application)
    setWhatsAppUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')

    setIsSubmitting(true)
    try {
      const response = await fetch('/api/technician-applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          phone,
          county,
          town,
          otherCounties,
          appliances: selectedAppliances,
          brands: selectedBrands,
          otherBrands,
          experience,
          training,
          transport,
          tools,
          consent,
        }),
      })
      const payload = await response.json() as { message?: string }
      if (!response.ok) {
        throw new Error(payload.message || 'Email could not be sent.')
      }
      setSubmissionStatus(payload.message || 'Your application was emailed to Applicare.')
    } catch (error) {
      setSubmissionStatus(
        error instanceof Error
          ? error.message
          : 'Email could not be sent. You can still send the application in WhatsApp.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  async function copyApplication() {
    try {
      await navigator.clipboard.writeText(applicationMessage)
      setCopyStatus('Application message copied. Paste it into the WhatsApp conversation if needed.')
    } catch {
      setCopyStatus('Could not copy automatically. Select and copy the message below, then paste it into WhatsApp.')
    }
  }

  function openWhatsApp() {
    if (whatsAppUrl) window.open(whatsAppUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <>
      {mode === 'full' && (
        <>
      <section className="relative flex min-h-[520px] items-center overflow-hidden bg-[#1a1a2e] py-16 text-white sm:py-20">
        <Image
          src="/image10.jpeg"
          alt="Applicare technician repairing a home appliance"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-950/90 via-purple-900/80 to-black/65" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 lg:grid-cols-[1.12fr_.88fr] lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-5 inline-block bg-white px-3 py-1 text-sm font-semibold text-gray-800">
              For appliance repair technicians
            </p>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              <span className="text-yellow-400">Join the Applicare</span>
              <br />
              Technician Network
            </h1>
            <p className="mt-6 max-w-xl border-l-4 border-yellow-400 pl-4 text-lg leading-relaxed text-gray-200 sm:text-xl">
              Turn your technical skills into more opportunities. Join a growing network of appliance repair professionals and receive job referrals from Applicare.
            </p>
            <a
              href="#technician-application"
              onClick={(event) => {
                event.preventDefault()
                document.getElementById('technician-application')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-orange-500 px-8 py-4 text-lg font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-orange-300"
            >
              Apply to Join Our Network
              <ChevronRight size={20} aria-hidden="true" />
            </a>
            <p className="mt-4 text-sm text-gray-200">
              Referrals depend on customer demand, location and technician availability.
            </p>
          </div>
          <div className="w-full max-w-md rounded-lg bg-black/90 p-6 shadow-2xl sm:p-8 lg:ml-auto">
            <h2 className="mb-2 text-xl font-bold">Why work with Applicare?</h2>
            <p className="mb-6 text-sm text-gray-300">Join a growing network of appliance repair professionals.</p>
            <ul className="space-y-4">
              {[
                'Consistent job referrals',
                'Flexible, on-call work',
                'No marketing costs',
                'Grow with a recognised brand',
              ].map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 border-b border-gray-700 pb-4 last:border-0 last:pb-0">
                  <Check className="shrink-0 text-yellow-400" size={20} aria-hidden="true" />
                  <span className="font-semibold text-white">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-purple-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-wider text-orange-600">Why join Applicare?</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">More opportunities to do what you do best</h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              We are building a trusted network of appliance repair technicians across Kenya. Share your skills with us and we can connect you with relevant customer requests when they arise.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-4">
            {[
              { icon: MessageCircle, title: 'Consistent referrals', text: 'Hear about suitable jobs as customer requests come in.' },
              { icon: Clock, title: 'Flexible, on-call work', text: 'Let us know where you work and what you can take on.' },
              { icon: Wrench, title: 'No marketing costs', text: 'Focus on your work while Applicare connects with customers.' },
              { icon: Award, title: 'Grow with a recognised brand', text: 'Build your professional network with Applicare.' },
            ].map((item) => (
              <article key={item.title} className="rounded-xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="mb-4 inline-flex rounded-xl bg-orange-100 p-3 text-orange-600">
                  <item.icon size={24} aria-hidden="true" />
                </div>
                <h3 className="font-bold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 lg:px-8">
          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-wider text-orange-600">Simple and transparent</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">How it works</h2>
          </div>
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Apply', 'Submit your technician profile using the form below.'],
              ['Verification', 'Applicare reviews your experience and qualifications.'],
              ['Join the network', 'Approved technicians become part of the network.'],
              ['Receive referrals', 'We contact you when relevant repair opportunities become available.'],
            ].map(([title, description], index) => (
              <li key={title} className="relative rounded-xl border border-gray-200 p-6">
                <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700">{index + 1}</span>
                <h3 className="font-bold text-gray-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{description}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-center text-sm text-gray-500">
            Applications are reviewed by Applicare. Joining the network does not guarantee work or earnings; referrals depend on demand, location and availability.
          </p>
        </div>
      </section>
        </>
      )}

      <section id="technician-application" className="scroll-mt-24 bg-gray-50 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-wider text-orange-600">Take the next step</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">Technician application</h2>
            <p className="mt-4 text-gray-600">Complete your profile to email your application to Applicare. WhatsApp will also open as a backup.</p>
            <p className="mt-2 text-sm text-gray-500"><span className="text-red-600">*</span> Required fields</p>
          </div>

          <form noValidate onSubmit={handleSubmit} className="space-y-6">
            <fieldset className={sectionCardClass}>
              <legend className="px-2 text-xl font-bold text-gray-900">01. About you</legend>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="font-semibold text-gray-800">Full name <span className="text-red-600">*</span></label>
                  <input id="fullName" name="fullName" autoComplete="name" className={inputClass} aria-invalid={Boolean(errors.fullName)} aria-describedby={errors.fullName ? 'fullName-error' : undefined} />
                  <FieldError>{errors.fullName && <span id="fullName-error">{errors.fullName}</span>}</FieldError>
                </div>
                <div>
                  <label htmlFor="phone" className="font-semibold text-gray-800">Phone / WhatsApp number <span className="text-red-600">*</span></label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="0712 345 678" className={inputClass} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} />
                  <FieldError>{errors.phone && <span id="phone-error">{errors.phone}</span>}</FieldError>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="nationalId" className="font-semibold text-gray-800">National ID number <span className="font-normal text-gray-500">(optional)</span></label>
                  <input id="nationalId" name="nationalId" autoComplete="off" className={inputClass} />
                  <p className="mt-2 text-xs text-gray-500">Share a photo of your ID in the WhatsApp conversation after you send your application.</p>
                </div>
              </div>
            </fieldset>

            <fieldset className={sectionCardClass}>
              <legend className="px-2 text-xl font-bold text-gray-900">02. Where you work</legend>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="county" className="font-semibold text-gray-800">County <span className="text-red-600">*</span></label>
                  <select id="county" name="county" defaultValue="" className={inputClass} aria-invalid={Boolean(errors.county)} aria-describedby={errors.county ? 'county-error' : undefined}>
                    <option value="" disabled>Select your county</option>
                    {counties.map((county) => <option key={county} value={county}>{county}</option>)}
                  </select>
                  <FieldError>{errors.county && <span id="county-error">{errors.county}</span>}</FieldError>
                </div>
                <div>
                  <label htmlFor="town" className="font-semibold text-gray-800">Town / area <span className="text-red-600">*</span></label>
                  <input id="town" name="town" autoComplete="address-level2" className={inputClass} aria-invalid={Boolean(errors.town)} aria-describedby={errors.town ? 'town-error' : undefined} />
                  <FieldError>{errors.town && <span id="town-error">{errors.town}</span>}</FieldError>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="otherCounties" className="font-semibold text-gray-800">Other counties you can cover <span className="font-normal text-gray-500">(optional)</span></label>
                  <input id="otherCounties" name="otherCounties" placeholder="List any other counties" className={inputClass} />
                </div>
              </div>
            </fieldset>

            <fieldset className={sectionCardClass} aria-describedby={errors.appliances ? 'appliances-error' : undefined}>
              <legend className="px-2 text-xl font-bold text-gray-900">03. What you repair <span className="text-red-600">*</span></legend>
              <p className="mb-4 text-sm text-gray-600">Select all that apply.</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {appliances.map((appliance) => (
                  <label key={appliance} className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-3 transition hover:border-purple-300 hover:bg-purple-50">
                    <input type="checkbox" name="appliances" value={appliance} className="h-4 w-4 accent-purple-700" />
                    <span className="text-sm text-gray-800">{appliance}</span>
                  </label>
                ))}
              </div>
              <FieldError>{errors.appliances && <span id="appliances-error">{errors.appliances}</span>}</FieldError>
            </fieldset>

            <fieldset className={sectionCardClass}>
              <legend className="px-2 text-xl font-bold text-gray-900">04. Brands you have worked on</legend>
              <p className="mb-4 text-sm text-gray-600">Select all that apply.</p>
              <div className="grid gap-3 sm:grid-cols-2">
                {brands.map((brand) => (
                  <label key={brand} className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 p-3 transition hover:border-purple-300 hover:bg-purple-50">
                    <input type="checkbox" name="brands" value={brand} className="h-4 w-4 accent-purple-700" />
                    <span className="text-sm text-gray-800">{brand}</span>
                  </label>
                ))}
              </div>
              <div className="mt-5">
                <label htmlFor="otherBrands" className="font-semibold text-gray-800">Other brands <span className="font-normal text-gray-500">(optional)</span></label>
                <input id="otherBrands" name="otherBrands" className={inputClass} />
              </div>
            </fieldset>

            <fieldset className={sectionCardClass}>
              <legend className="px-2 text-xl font-bold text-gray-900">05. Experience &amp; tools</legend>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="experience" className="font-semibold text-gray-800">Years of experience <span className="text-red-600">*</span></label>
                  <select id="experience" name="experience" defaultValue="" className={inputClass} aria-invalid={Boolean(errors.experience)} aria-describedby={errors.experience ? 'experience-error' : undefined}>
                    <option value="" disabled>Select experience</option>
                    {experienceOptions.map((option) => <option key={option}>{option}</option>)}
                  </select>
                  <FieldError>{errors.experience && <span id="experience-error">{errors.experience}</span>}</FieldError>
                </div>
                <div>
                  <label htmlFor="training" className="font-semibold text-gray-800">Training / certificate</label>
                  <select id="training" name="training" defaultValue="" className={inputClass}>
                    <option value="">Select an option (optional)</option>
                    {trainingOptions.map((option) => <option key={option}>{option}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="transport" className="font-semibold text-gray-800">Transport</label>
                  <select id="transport" name="transport" defaultValue="" className={inputClass}>
                    <option value="">Select an option (optional)</option>
                    {transportOptions.map((option) => <option key={option}>{option}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="tools" className="font-semibold text-gray-800">Tools owned</label>
                  <textarea id="tools" name="tools" rows={3} placeholder="List tools you own (optional)" className={inputClass} />
                </div>
              </div>
            </fieldset>

            <fieldset className={sectionCardClass}>
              <legend className="px-2 text-xl font-bold text-gray-900">06. Consent</legend>
              <label className="flex cursor-pointer items-start gap-3 rounded-lg bg-purple-50 p-4">
                <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-purple-700" aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} />
                <span className="text-sm leading-relaxed text-gray-800">
                  I agree that Applicare may receive this application, contact me about technician work and verify the details I&apos;ve given. <span className="text-red-600">*</span>
                </span>
              </label>
              <FieldError>{errors.consent && <span id="consent-error">{errors.consent}</span>}</FieldError>
            </fieldset>

            <div className="rounded-xl border border-blue-200 bg-blue-50 p-5 text-sm leading-relaxed text-blue-950">
              <p className="font-bold">Before you apply</p>
              <p className="mt-1">Your application details will be emailed to Applicare. WhatsApp also opens as a backup; use it to share clear photos of your ID and certificates.</p>
              <p className="mt-2">Questions? Call 0704 118 177 or 0716 029 811.</p>
            </div>

            {submissionStatus && (
              <p className="rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-950" role="status" aria-live="polite">
                {submissionStatus}
              </p>
            )}

            <button type="submit" disabled={isSubmitting} className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-4 font-bold text-white shadow-md transition hover:bg-green-700 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-green-200 disabled:cursor-wait disabled:opacity-60">
              <MessageCircle size={20} aria-hidden="true" />
              {isSubmitting ? 'Emailing application...' : 'Email application and open WhatsApp backup'}
            </button>
          </form>

          {applicationMessage && (
            <section className="mt-8 rounded-2xl border border-green-300 bg-green-50 p-5 sm:p-7" aria-live="polite">
              <div className="flex items-start gap-3">
                <ClipboardCheck className="mt-1 shrink-0 text-green-700" size={24} aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-bold text-green-950">Your application message is ready</h3>
                  <p className="mt-2 text-sm leading-relaxed text-green-900">
                    Your application is emailed to Applicare. WhatsApp opens as a backup to share ID and certificate photos. If it did not open, use the button below.
                  </p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <button type="button" onClick={openWhatsApp} className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 font-bold text-white hover:bg-green-700">
                      <MessageCircle size={18} aria-hidden="true" /> Open WhatsApp
                    </button>
                    <button type="button" onClick={copyApplication} className="inline-flex items-center justify-center gap-2 rounded-lg border border-green-700 px-5 py-3 font-bold text-green-900 hover:bg-green-100">
                      <Copy size={18} aria-hidden="true" /> Copy application message
                    </button>
                  </div>
                  {copyStatus && <p className="mt-3 text-sm text-green-900" role="status">{copyStatus}</p>}
                  <details className="mt-5">
                    <summary className="cursor-pointer text-sm font-semibold text-green-900">View your prepared message</summary>
                    <pre className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-white p-4 text-xs text-gray-800">{applicationMessage}</pre>
                  </details>
                </div>
              </div>
            </section>
          )}
        </div>
      </section>

      {mode === 'full' && (
        <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 lg:px-8">
          <div className="mb-8 text-center">
            <p className="font-bold uppercase tracking-wider text-orange-600">Good to know</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900">Frequently asked questions</h2>
          </div>
          <div className="space-y-3">
            {[
              ['Who can apply?', 'Appliance repair technicians with skills and experience in one or more of the repair categories listed in the application can apply.'],
              ['Do I need a TVET certificate?', 'A TVET certificate is welcome, but it is not the only qualification considered. Manufacturer training, apprenticeship experience and practical skills are also relevant.'],
              ['Can I apply if I am self-taught?', 'Yes. Select “Self-taught” under training and share your relevant repair experience and skills.'],
              ['Can I cover multiple counties?', 'Yes. Choose your main county and list any other counties you can cover in the location section.'],
              ['How will I receive job referrals?', 'Applicare may contact you using the phone or WhatsApp number you provide when relevant opportunities arise. Referrals depend on customer demand, location and your availability; work is not guaranteed.'],
              ['How do I submit my identification documents?', 'After you send your application in WhatsApp, send clear photos of your ID and certificates in the same conversation.'],
            ].map(([question, answer]) => (
              <details key={question} className="group rounded-xl border border-gray-200 bg-white p-5">
                <summary className="cursor-pointer list-none pr-6 font-semibold text-gray-900 marker:content-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-600">
                  <span className="flex items-center justify-between gap-4">{question}<ChevronRight size={18} className="shrink-0 text-purple-700 transition group-open:rotate-90" aria-hidden="true" /></span>
                </summary>
                <p className="mt-3 leading-relaxed text-gray-600">{answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-gray-600">
            Also interested in a staff role? Visit <Link href="/careers" className="font-semibold text-purple-700 underline hover:text-purple-900">Applicare Careers</Link>.
          </p>
        </div>
        </section>
      )}
    </>
  )
}
