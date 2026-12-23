import type { Metadata } from 'next'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import HvacCalculator from '@/components/hvac/HvacCalculator'
import { HVAC, waLink } from '@/lib/hvacConfig'
import { Check, Snowflake, Wind, Building2, Fan, RefreshCw, Wrench, Phone } from 'lucide-react'

const URL = `${HVAC.siteUrl}/services/hvac-installation`
const TITLE = 'AC & HVAC Installation in Kenya | Nairobi, Nakuru, Eldoret | Applicare'
const DESC =
  'Professional air conditioner and HVAC installation in Nairobi, Nakuru and Eldoret. Split, cassette, ducted and VRF systems sized correctly by certified technicians. Use our AC size calculator and get a quote on WhatsApp.'

export const metadata: Metadata = {
  // "absolute" stops the site-wide title template adding a second "Applicare" suffix
  title: { absolute: TITLE },
  description: DESC,
  keywords: [
    'air conditioner installation Kenya',
    'AC installation Nairobi',
    'split AC installation Nairobi',
    'HVAC installation Kenya',
    'ducted air conditioning Kenya',
    'cassette AC installation',
    'VRF system installation Kenya',
    'air conditioning installers Nakuru',
    'air conditioning installers Eldoret',
    'what size air conditioner do I need',
    'office air conditioning Nairobi',
  ],
  alternates: { canonical: '/services/hvac-installation' },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL,
    siteName: 'Applicare',
    type: 'website',
    locale: 'en_KE',
    images: [{ url: `${HVAC.siteUrl}/logo2.png`, width: 1200, height: 630, alt: 'Applicare HVAC installation' }],
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC },
}

const SERVICES = [
  { icon: Snowflake, t: 'Split AC installation', d: 'Wall-mounted inverter and standard split units for bedrooms, living rooms, shops and offices.' },
  { icon: Building2, t: 'Cassette and ducted systems', d: 'Concealed or ceiling-mounted cooling for open-plan offices, restaurants, clinics and larger homes.' },
  { icon: Wind, t: 'Multi-split and VRF', d: 'One outdoor unit serving many rooms, ideal for hotels, apartments, schools and multi-floor offices.' },
  { icon: Fan, t: 'Ventilation and extraction', d: 'Fresh-air and extraction solutions for kitchens, bathrooms, workshops and enclosed spaces.' },
  { icon: RefreshCw, t: 'Replacement and relocation', d: 'Remove an old unit, upgrade to an efficient one, or move your AC to a new room or premises.' },
  { icon: Wrench, t: 'Servicing and maintenance', d: 'Cleaning, gas checks and inspections so your system keeps cooling efficiently for years.' },
]

const SYSTEMS = [
  { n: 'Wall-mounted split', best: 'Single rooms, bedrooms, small shops', size: '9,000 to 24,000 BTU', note: 'Most affordable and easiest to install. Choose inverter models to save power.' },
  { n: 'Cassette', best: 'Offices, restaurants, open-plan spaces', size: '12,000 to 60,000 BTU', note: 'Ceiling-mounted with even air spread. Needs ceiling space.' },
  { n: 'Ducted', best: 'Larger homes, clinics, boardrooms', size: '24,000 BTU and above', note: 'Hidden units with vents. Cleanest look, needs careful design.' },
  { n: 'Multi-split and VRF', best: 'Hotels, apartments, schools, multi-floor buildings', size: 'Custom', note: 'One outdoor unit for many rooms with individual control. Best designed professionally.' },
]

const PROCESS = [
  { t: 'Tell us about your space', d: 'Share room sizes and use through the calculator, WhatsApp or a call.' },
  { t: 'Site survey and sizing', d: 'We check the layout, power supply, pipe route and heat sources, then size the system correctly.' },
  { t: 'Clear written quote', d: 'Itemised pricing for equipment, installation materials and any electrical work.' },
  { t: 'Professional installation', d: 'Mounting, pipework, drainage, electrical connection, vacuum and leak testing.' },
  { t: 'Commissioning and handover', d: 'We test performance, show you how to use and care for the system, and explain your warranty.' },
  { t: 'After-sales support', d: 'Servicing, repairs and maintenance from the same team that installed it.' },
]

const STANDARDS = [
  'Sized by room, sun exposure and use, not guessed',
  'Pipework insulated, with neat routing and a proper condensate drain',
  'Dedicated electrical supply with correct protection',
  'System vacuumed and leak-tested before it is switched on',
  'Refrigerant handled responsibly and never vented',
  'Performance tested and a handover walkthrough',
]

const FAQS = [
  {
    q: 'How much does air conditioner installation cost in Kenya?',
    a: 'The cost depends on the unit type and size, the distance between the indoor and outdoor units, the wall or ceiling type, and any electrical work needed. Share your room sizes using our calculator or on WhatsApp and we will give you an itemised quote after a site survey.',
  },
  {
    q: 'What size air conditioner do I need?',
    a: 'It depends on the room size, ceiling height, sun exposure, number of people and heat from equipment. As a rough guide, a 12,000 BTU unit suits an average bedroom or small living room. Our calculator gives an instant estimate, and we confirm the right size at the survey.',
  },
  {
    q: 'Should I buy an inverter or a non-inverter AC?',
    a: 'Inverter units adjust their power to the room’s needs, so they use less electricity and are quieter. They usually cost more upfront but cost less to run, which matters if you use the AC for many hours a day.',
  },
  {
    q: 'What is the difference between split, cassette, ducted and VRF systems?',
    a: 'A wall split cools one room and is the most common choice. Cassette units sit in the ceiling and suit open spaces. Ducted systems hide the unit and send air through vents. VRF and multi-split systems connect many indoor units to one outdoor unit, which suits hotels, apartments and large offices.',
  },
  {
    q: 'How long does installation take?',
    a: 'A single split unit is often installed in a few hours to a day. Cassette, ducted and VRF projects take longer depending on the building, and we give you a timeline in your quote.',
  },
  {
    q: 'Does the technician need a licence to handle refrigerant?',
    a: 'Kenya’s environmental regulations on controlled substances cover refrigerants and provide for licensing of refrigeration and air-conditioning technicians and companies. Ask any installer for their licence details, and ask what they do with the refrigerant when relocating or removing a unit.',
  },
  {
    q: 'What should I look for on the energy label?',
    a: 'Kenya has minimum energy performance standards and energy labels for room air conditioners. A more efficient unit costs less to run each month, so compare the label and ask for inverter models when you request quotes.',
  },
  {
    q: 'How often should an air conditioner be serviced?',
    a: 'Clean the filters regularly, and have a professional service at least once a year, or more often in dusty areas or with heavy use. Regular servicing keeps cooling strong, lowers power use and prevents breakdowns.',
  },
  {
    q: 'Can I run an air conditioner on solar power?',
    a: 'Yes, but the solar system must be sized for the AC’s power draw, including its starting load. Inverter air conditioners work best with solar. We also install solar systems, so ask us to design both together.',
  },
  {
    q: 'Do you replace or relocate existing air conditioners?',
    a: 'Yes. We can remove an old unit, upgrade you to a more efficient one, or relocate your AC to a new room or premises, including recovering the refrigerant properly.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      name: 'Air Conditioning and HVAC Installation',
      serviceType: 'Air conditioner and HVAC installation',
      description: DESC,
      url: URL,
      areaServed: HVAC.areas.map((a) => ({ '@type': 'City', name: a })),
      provider: {
        '@type': 'LocalBusiness',
        name: 'Applicare',
        url: HVAC.siteUrl,
        telephone: `+254${HVAC.phone.slice(1)}`,
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: HVAC.siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${HVAC.siteUrl}/services` },
        { '@type': 'ListItem', position: 3, name: 'HVAC Installation', item: URL },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}

const RELATED = [
  { href: '/services/air-conditioner-repair', t: 'Air conditioner repair', d: 'Not cooling, leaking or noisy? Our technicians fix all AC types and brands.' },
  { href: '/services/solar', t: 'Solar system installation', d: 'Power your air conditioning with solar and cut your electricity bill.' },
  { href: '/services/maintenance', t: 'Maintenance plans', d: 'Regular servicing for your AC and other appliances to prevent breakdowns.' },
]

const h2 = 'text-3xl font-bold text-gray-800 mb-3'
const sub = 'text-lg text-gray-600 mb-8 max-w-3xl'
const card = 'bg-white rounded-lg shadow-lg p-6'

export default function HvacInstallationPage() {
  const quoteMsg = 'Hello Applicare, I need an air conditioner installation quote.'
  const warranties = HVAC.warranties.filter((w) => w.value)

  return (
    <main className="min-h-screen bg-gray-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Header />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-900 to-cyan-700 py-16 text-white">
        <div className="relative z-10 mx-auto max-w-7xl px-4">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-cyan-200">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="hover:text-white">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-white">HVAC Installation</span>
          </nav>
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-cyan-500">
              <Snowflake className="h-10 w-10 text-white" />
            </div>
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-cyan-200">Cooling and ventilation</p>
              <h1 className="mb-3 text-4xl font-bold lg:text-5xl">Air Conditioning &amp; HVAC Installation in Kenya</h1>
              <p className="max-w-3xl text-xl text-cyan-100">
                Split, cassette, ducted and VRF systems, sized correctly and installed by certified
                technicians. Stay cool, cut your power use and get support that lasts after the install.
              </p>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#calculator" className="rounded-lg bg-orange-500 px-6 py-3 text-center font-bold text-white shadow-lg transition-colors hover:bg-orange-600">
              Find the right AC size
            </a>
            <a href={waLink(quoteMsg)} target="_blank" rel="noopener noreferrer"
              className="rounded-lg bg-green-500 px-6 py-3 text-center font-bold text-white shadow-lg transition-colors hover:bg-green-600">
              Get a quote on WhatsApp
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2 text-sm">
            {['Certified technicians', 'Transparent pricing', 'Installation and after-sales service', HVAC.areas.join(' · ')].map((c) => (
              <li key={c} className="rounded-full bg-white/15 px-4 py-1.5">{c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className={h2}>HVAC services for homes and businesses</h2>
          <p className={sub}>
            From a single bedroom unit to a full office or hotel system, we design, supply, install and
            maintain your cooling.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(({ icon: Icon, t, d }) => (
              <article key={t} className={card}>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-cyan-100">
                  <Icon className="h-6 w-6 text-cyan-700" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-gray-800">{t}</h3>
                <p className="text-gray-600">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CALCULATOR */}
      <section id="calculator" className="scroll-mt-24 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className={h2}>What size air conditioner do I need?</h2>
          <p className={sub}>
            Enter your room details for an instant estimate of the cooling capacity, the best system type
            and the monthly running cost.
          </p>
          <HvacCalculator />
        </div>
      </section>

      {/* SYSTEM TYPES */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className={h2}>Choose the right type of system</h2>
          <p className={sub}>Not sure which fits your space? We’ll recommend one after the survey.</p>
          <div className="overflow-x-auto rounded-lg bg-white shadow-lg">
            <table className="w-full min-w-[640px] text-left">
              <thead className="bg-blue-900 text-white">
                <tr>
                  <th className="px-4 py-3">System</th>
                  <th className="px-4 py-3">Best for</th>
                  <th className="px-4 py-3">Typical size</th>
                  <th className="px-4 py-3">Good to know</th>
                </tr>
              </thead>
              <tbody>
                {SYSTEMS.map((s) => (
                  <tr key={s.n} className="border-t border-gray-100 align-top">
                    <td className="px-4 py-3 font-bold text-gray-800">{s.n}</td>
                    <td className="px-4 py-3 text-gray-600">{s.best}</td>
                    <td className="px-4 py-3 text-gray-600">{s.size}</td>
                    <td className="px-4 py-3 text-gray-600">{s.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* INSTALLATION STANDARDS */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className={h2}>Installation done properly</h2>
          <p className={sub}>
            A poor installation causes weak cooling, leaks and high power bills. This is what you should
            expect from us, and from any installer.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STANDARDS.map((s) => (
              <div key={s} className="flex items-start gap-3 rounded-lg bg-gray-50 p-5">
                <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-green-100">
                  <Check className="h-4 w-4 text-green-600" />
                </div>
                <span className="text-gray-700">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className={h2}>How it works</h2>
          <p className={sub}>From first message to a cool room, with no surprises.</p>
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROCESS.map((s, i) => (
              <li key={s.t} className={`${card} flex gap-4`}>
                <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-orange-500 font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="mb-1 text-lg font-bold text-gray-800">{s.t}</h3>
                  <p className="text-gray-600">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* BRANDS (hidden until configured in lib/hvacConfig.ts) */}
      {HVAC.brands.length > 0 && (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className={h2}>Brands we install</h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {HVAC.brands.map((b) => (
                <li key={b} className="rounded-lg border border-gray-200 bg-gray-50 px-5 py-2.5 font-bold text-gray-700">{b}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* QUALITY, LICENCE, WARRANTY */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className={h2}>Quality and compliance you can check</h2>
          <p className={sub}>Ask every installer for these, including us.</p>
          <div className="flex flex-wrap gap-3">
            {[
              ...(HVAC.nemaLicence ? [`RAC licence: ${HVAC.nemaLicence}`] : []),
              'Certified technicians',
              'Itemised written quotes',
              'Servicing and support',
            ].map((b) => (
              <span key={b} className="rounded-full bg-orange-100 px-4 py-2 font-semibold text-orange-700">{b}</span>
            ))}
          </div>
          {warranties.length > 0 && (
            <div className="mt-6 max-w-2xl overflow-hidden rounded-lg bg-white shadow-lg">
              <table className="w-full text-left">
                <thead className="bg-blue-900 text-white">
                  <tr><th className="px-4 py-3">Item</th><th className="px-4 py-3">Warranty</th></tr>
                </thead>
                <tbody>
                  {warranties.map((w) => (
                    <tr key={w.item} className="border-t border-gray-100">
                      <td className="px-4 py-3 font-bold text-gray-800">{w.item}</td>
                      <td className="px-4 py-3 text-gray-600">{w.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* PROJECTS (hidden until you add some in lib/hvacConfig.ts) */}
      {HVAC.projects.length > 0 && (
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4">
            <h2 className={h2}>Recent installations</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {HVAC.projects.map((p) => (
                <article key={p.title} className="overflow-hidden rounded-lg bg-gray-50 shadow-lg">
                  {p.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="h-48 w-full object-cover" src={p.image} alt={`${p.title} in ${p.location}`} loading="lazy" />
                  )}
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-gray-800">{p.title}</h3>
                    <p className="text-gray-600">{p.location} · {p.size}</p>
                    {p.note && <p className="mt-2 text-gray-600">{p.note}</p>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* RELATED SERVICES (internal links) */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className={h2}>More from Applicare</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {RELATED.map((r) => (
              <Link key={r.href} href={r.href} className="group rounded-lg border border-gray-200 bg-gray-50 p-6 transition-shadow hover:shadow-lg">
                <h3 className="mb-2 text-lg font-bold text-gray-800 group-hover:text-orange-500">{r.t} →</h3>
                <p className="text-gray-600">{r.d}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className={h2}>Air conditioning questions, answered</h2>
          <p className={sub}>Can’t find yours? Call or WhatsApp us.</p>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-lg bg-white p-5 shadow">
                <summary className="cursor-pointer list-none font-semibold text-gray-800 marker:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {f.q}
                    <span className="text-xl text-orange-500 transition-transform group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-gray-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-400 py-14 text-center text-white">
        <div className="mx-auto max-w-3xl px-4">
          <h2 className="mb-3 text-3xl font-bold">Ready for proper cooling?</h2>
          <p className="mb-8 text-lg text-orange-50">
            Tell us about your space and get a clear, itemised installation quote from certified technicians.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <a href={waLink(quoteMsg)} target="_blank" rel="noopener noreferrer"
              className="rounded-lg bg-green-500 px-6 py-3 font-bold text-white shadow-lg transition-colors hover:bg-green-600">
              Get a quote on WhatsApp
            </a>
            <a href={`tel:${HVAC.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 font-bold text-orange-600 shadow-lg transition-colors hover:bg-orange-50">
              <Phone className="h-5 w-5" /> Call {HVAC.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
