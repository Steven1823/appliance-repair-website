import { NextRequest, NextResponse } from 'next/server'
import { paystackReferenceSchema } from '@/lib/security'
import {
  validatePaidBookingTransaction,
  PaystackVerificationError,
  verifyPaystackTransaction,
} from '@/lib/paystack-transaction'

export const runtime = 'edge'

export async function GET(request: NextRequest) {
  const proto = request.headers.get('x-forwarded-proto')
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host')
  const origin = proto && host ? `${proto}://${host}` : request.nextUrl.origin
  const rawReference =
    request.nextUrl.searchParams.get('reference') ||
    request.nextUrl.searchParams.get('trxref')
  const redirectUrl = new URL('/payment-status', origin)

  const parsedReference = paystackReferenceSchema.safeParse(rawReference)

  if (!parsedReference.success) {
    redirectUrl.searchParams.set('status', 'missing_reference')
    return NextResponse.redirect(redirectUrl)
  }

  const reference = parsedReference.data
  redirectUrl.searchParams.set('reference', reference)

  let transaction
  try {
    transaction = await verifyPaystackTransaction(reference)
  } catch (error) {
    const code = error instanceof PaystackVerificationError ? error.code : 'PAYSTACK_VERIFICATION_FAILED'
    console.error('[paystack] callback verification failed', { code })
    redirectUrl.searchParams.set('status', 'verification_failed')
    return NextResponse.redirect(redirectUrl)
  }

  if (transaction.status !== 'success') {
    redirectUrl.searchParams.set('status', transaction.status || 'failed')
    return NextResponse.redirect(redirectUrl)
  }

  redirectUrl.searchParams.set('status', 'success')
  try {
    validatePaidBookingTransaction(transaction, reference)
  } catch (error) {
    const code = error instanceof PaystackVerificationError ? error.code : 'PAYSTACK_BOOKING_DETAILS_INVALID'
    console.error('[paystack] verified payment details invalid', { code })
    redirectUrl.searchParams.set('status', 'verification_failed')
  }

  return NextResponse.redirect(redirectUrl)
}
