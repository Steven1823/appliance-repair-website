import { NextRequest, NextResponse } from 'next/server'
import { calculateDepositAmount, pricedServices } from '@/lib/service-pricing'
import {
  initializePaymentSchema,
  isAllowedRequestOrigin,
  noStoreHeaders,
} from '@/lib/security'

export const runtime = 'edge'

function getPaystackConfig() {
  const secretKey = process.env.PAYSTACK_SECRET_KEY

  if (!secretKey) {
    throw new Error('Missing PAYSTACK_SECRET_KEY')
  }

  return {
    secretKey,
  }
}

function getRequestOrigin(request: NextRequest): string {
  const proto = request.headers.get('x-forwarded-proto')
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host')

  if (proto && host) {
    return `${proto}://${host}`
  }

  return request.nextUrl.origin
}

function resolveCallbackUrl(request: NextRequest): string {
  const fallback = `${getRequestOrigin(request)}/api/paystack/callback`
  const configured = process.env.PAYSTACK_CALLBACK_URL

  if (!configured) {
    return fallback
  }

  try {
    const callback = new URL(configured)
    const isLocalhost = callback.hostname === 'localhost' || callback.hostname === '127.0.0.1'
    const requestHost = new URL(fallback).hostname
    const requestIsLocalhost = requestHost === 'localhost' || requestHost === '127.0.0.1'

    // Ignore localhost callback config when handling non-local requests.
    if (isLocalhost && !requestIsLocalhost) {
      return fallback
    }

    return callback.toString()
  } catch {
    return fallback
  }
}

async function parsePaystackPayload(response: Response): Promise<{
  status?: boolean
  message?: string
  data?: {
    authorization_url?: string
    reference?: string
  }
}> {
  const raw = await response.text()
  if (!raw) {
    return {}
  }

  try {
    return JSON.parse(raw) as {
      status?: boolean
      message?: string
      data?: {
        authorization_url?: string
        reference?: string
      }
    }
  } catch {
    return { message: 'Paystack returned an invalid response format.' }
  }
}

export async function POST(request: NextRequest) {
  try {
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

    const rawBody = await request.json()
    const parsed = initializePaymentSchema.safeParse(rawBody)
    if (!parsed.success) {
      return NextResponse.json(
        { message: 'Invalid booking payload' },
        { status: 400, headers: noStoreHeaders() },
      )
    }
    const body = parsed.data

    const service = pricedServices.find((item) => item.id === body.serviceId)
    if (!service) {
      return NextResponse.json(
        { message: 'Invalid service selected' },
        { status: 400, headers: noStoreHeaders() },
      )
    }

    const { secretKey } = getPaystackConfig()
    const callbackUrl = resolveCallbackUrl(request)
    const amountKes = calculateDepositAmount(service.priceKes)
    const amountKobo = amountKes * 100

    const initResponse = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: body.customerEmail,
        amount: amountKobo,
        currency: 'KES',
        callback_url: callbackUrl,
        metadata: {
          customerName: body.customerName,
          customerPhone: body.phone,
          serviceId: body.serviceId,
          serviceName: service.name,
          serviceType: body.serviceType,
          appliance: body.appliance,
          brand: body.brand,
          issue: body.issue,
          address: body.address,
          preferredDate: body.preferredDate,
          preferredTime: body.preferredTime,
          depositAmountKes: amountKes,
        },
      }),
      cache: 'no-store',
    })

    const initData = await parsePaystackPayload(initResponse)

    if (!initResponse.ok || !initData.status || !initData.data?.authorization_url) {
      return NextResponse.json(
        { message: initData.message || 'Unable to initialize Paystack transaction' },
        { status: 502, headers: noStoreHeaders() },
      )
    }

    return NextResponse.json(
      {
        authorizationUrl: initData.data.authorization_url,
        reference: initData.data.reference,
        amountKes,
        service: service.name,
      },
      { headers: noStoreHeaders() },
    )
  } catch (error) {
    const message =
      error instanceof Error && error.message === 'Missing PAYSTACK_SECRET_KEY'
        ? 'Server payment configuration error'
        : 'Unexpected server error'
    return NextResponse.json({ message }, { status: 500, headers: noStoreHeaders() })
  }
}
