'use client'

import { useMemo, useState } from 'react'
import { HVAC, formatKsh, waLink } from '@/lib/hvacConfig'

const SIZES = [9000, 12000, 18000, 24000, 30000, 36000, 48000, 60000]

const ROOMS: { id: string; label: string; add: number }[] = [
  { id: 'bedroom', label: 'Bedroom', add: 0 },
  { id: 'living', label: 'Living room', add: 0 },
  { id: 'office', label: 'Office', add: 1200 },
  { id: 'shop', label: 'Shop or retail space', add: 1500 },
  { id: 'kitchen', label: 'Kitchen or restaurant', add: 4000 },
]

const SUN = [
  { id: 'shade', label: 'Shaded or ground floor', f: 0.9 },
  { id: 'avg', label: 'Average', f: 1.0 },
  { id: 'hot', label: 'Very sunny, or top floor under iron sheets', f: 1.15 },
]

const CLIMATE = [
  { id: 'high', label: 'Highland (Nairobi, Nakuru, Eldoret)', f: 0.95 },
  { id: 'hot', label: 'Hot and humid (coast, Kisumu)', f: 1.15 },
]

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

function systemFor(btu: number): string {
  if (btu <= 24000) return 'Wall-mounted split (inverter recommended)'
  if (btu <= 36000) return 'Cassette, ducted or a large split unit'
  return 'Ducted, multi-split or VRF system'
}

const inputCls =
  'mt-1 w-full rounded-lg border border-gray-300 bg-gray-50 px-3 py-2.5 text-gray-800 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200'
const labelCls = 'block text-sm font-semibold text-gray-700'

export default function HvacCalculator() {
  const [len, setLen] = useState(5)
  const [wid, setWid] = useState(4)
  const [height, setHeight] = useState(2.7)
  const [room, setRoom] = useState('bedroom')
  const [sun, setSun] = useState('avg')
  const [climate, setClimate] = useState('high')
  const [people, setPeople] = useState(2)
  const [hours, setHours] = useState(8)

  const r = useMemo(() => {
    const l = clamp(len || 0, 1, 50)
    const w = clamp(wid || 0, 1, 50)
    const h = clamp(height || 2.4, 2.2, 6)
    const areaM2 = l * w
    const areaFt2 = areaM2 * 10.764

    const roomAdd = ROOMS.find((x) => x.id === room)?.add ?? 0
    const sunF = SUN.find((x) => x.id === sun)?.f ?? 1
    const climF = CLIMATE.find((x) => x.id === climate)?.f ?? 1
    const peopleAdd = Math.max(0, clamp(people || 1, 1, 100) - 2) * 600

    const load = areaFt2 * 20 * (h / 2.4) * sunF * climF + roomAdd + peopleAdd
    const size = SIZES.find((s) => s >= load) ?? null
    const units = size ? 1 : Math.ceil(load / 24000)

    const shownSize = size ?? Math.ceil(load / 1000) * 1000
    const kwInput = shownSize / 3412 / 3.2 // approx. electrical input at COP 3.2
    const monthlyKwh = kwInput * 0.65 * clamp(hours || 1, 1, 24) * 30 // average ~65% load
    const cost = monthlyKwh * HVAC.tariffPerKwh

    return {
      areaM2,
      load: Math.round(load / 100) * 100,
      size,
      units,
      tons: shownSize / 12000,
      kw: shownSize * 0.000293,
      cost,
      type: systemFor(shownSize),
    }
  }, [len, wid, height, room, sun, climate, people, hours])

  const roomLabel = ROOMS.find((x) => x.id === room)?.label
  const message = [
    'Hello Applicare, I need an air conditioner installation quote.',
    `Space: ${roomLabel}, ${r.areaM2.toFixed(0)} m² (${len} m x ${wid} m), ceiling ${height} m`,
    `Calculator result: about ${r.load.toLocaleString('en-KE')} BTU/h` +
      (r.size ? `, suggested ${r.size.toLocaleString('en-KE')} BTU unit` : ', needs a larger or multi-unit system'),
    'My location: ',
  ].join('\n')

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Inputs */}
      <div className="space-y-5 rounded-lg bg-white p-6 shadow-lg md:p-8">
        <fieldset>
          <legend className={labelCls}>Room size</legend>
          <div className="mt-1 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <label className="text-sm text-gray-600">
              Length (m)
              <input className={inputCls} type="number" inputMode="decimal" min={1} max={50} step={0.5}
                value={len} onChange={(e) => setLen(Number(e.target.value))} />
            </label>
            <label className="text-sm text-gray-600">
              Width (m)
              <input className={inputCls} type="number" inputMode="decimal" min={1} max={50} step={0.5}
                value={wid} onChange={(e) => setWid(Number(e.target.value))} />
            </label>
            <label className="text-sm text-gray-600">
              Ceiling (m)
              <input className={inputCls} type="number" inputMode="decimal" min={2.2} max={6} step={0.1}
                value={height} onChange={(e) => setHeight(Number(e.target.value))} />
            </label>
          </div>
        </fieldset>

        <div>
          <label htmlFor="hvac-room" className={labelCls}>Type of space</label>
          <select id="hvac-room" className={inputCls} value={room} onChange={(e) => setRoom(e.target.value)}>
            {ROOMS.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor="hvac-sun" className={labelCls}>Sun exposure</label>
          <select id="hvac-sun" className={inputCls} value={sun} onChange={(e) => setSun(e.target.value)}>
            {SUN.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor="hvac-climate" className={labelCls}>Climate</label>
          <select id="hvac-climate" className={inputCls} value={climate} onChange={(e) => setClimate(e.target.value)}>
            {CLIMATE.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="hvac-people" className={labelCls}>Usual number of people</label>
            <input id="hvac-people" className={inputCls} type="number" inputMode="numeric" min={1} max={100}
              value={people} onChange={(e) => setPeople(Number(e.target.value))} />
          </div>
          <div>
            <label htmlFor="hvac-hours" className={labelCls}>Hours used per day</label>
            <input id="hvac-hours" className={inputCls} type="number" inputMode="numeric" min={1} max={24}
              value={hours} onChange={(e) => setHours(Number(e.target.value))} />
          </div>
        </div>
      </div>

      {/* Result */}
      <div className="flex flex-col rounded-lg bg-gradient-to-br from-blue-900 to-cyan-700 p-6 text-white shadow-lg md:p-8" aria-live="polite">
        <p className="text-sm font-semibold uppercase tracking-wide text-cyan-200">Your indicative cooling need</p>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="rounded-lg bg-white/10 p-4">
            <span className="block text-2xl font-bold">{r.load.toLocaleString('en-KE')}</span>
            <span className="text-sm text-cyan-100">BTU/h required</span>
          </div>
          <div className="rounded-lg bg-white/10 p-4">
            <span className="block text-2xl font-bold">{r.areaM2.toFixed(0)} m²</span>
            <span className="text-sm text-cyan-100">Floor area</span>
          </div>
          <div className="rounded-lg bg-white/10 p-4">
            <span className="block text-2xl font-bold">
              {r.size ? r.size.toLocaleString('en-KE') : `${r.units} units`}
            </span>
            <span className="text-sm text-cyan-100">{r.size ? 'Suggested unit (BTU)' : 'Suggested number of units'}</span>
          </div>
          <div className="rounded-lg bg-white/10 p-4">
            <span className="block text-2xl font-bold">{r.tons.toFixed(1)} ton</span>
            <span className="text-sm text-cyan-100">About {r.kw.toFixed(1)} kW cooling</span>
          </div>
        </div>

        <div className="mt-4 rounded-lg bg-white/10 p-4">
          <span className="block text-sm text-cyan-100">Suggested system type</span>
          <span className="text-lg font-bold">{r.type}</span>
        </div>
        <div className="mt-3 rounded-lg bg-white/10 p-4">
          <span className="block text-sm text-cyan-100">Estimated running cost (inverter unit)</span>
          <span className="text-lg font-bold">about {formatKsh(Math.round(r.cost / 100) * 100)} per month</span>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            className="flex-1 rounded-lg bg-green-500 px-5 py-3 text-center font-bold text-white transition-colors hover:bg-green-600"
            href={waLink(message)} target="_blank" rel="noopener noreferrer"
          >
            Get an installation quote on WhatsApp
          </a>
          <a
            className="rounded-lg border-2 border-white px-5 py-3 text-center font-bold text-white transition-colors hover:bg-white hover:text-blue-900"
            href={`tel:${HVAC.phone}`}
          >
            Call {HVAC.phoneDisplay}
          </a>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-cyan-100">
          Rule-of-thumb sizing for planning only. Insulation, windows, appliances and layout change the real
          need, so we confirm the correct size at a site survey. Running cost assumes an inverter unit at about
          65% average load and KSh {HVAC.tariffPerKwh} per kWh.
        </p>
      </div>
    </div>
  )
}
