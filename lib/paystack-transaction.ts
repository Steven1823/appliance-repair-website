import { z } from 'zod'

interface PaystackTransaction {
  status?: string
  reference?: string
  amount?: number
  currency?: string
  metadata?: Record<string, unknown>
}

interface PaystackResponse {
  status?: boolean
  message?: string
  data?: PaystackTransaction
}

export class PaystackVerificationError extends Error {
  constructor(
    readonly code:
      | 'PAYSTACK_CONFIGURATION_MISSING'
      | 'PAYSTACK_VERIFICATION_FAILED'
      | 'PAYSTACK_NOT_PAID'
      | 'PAYSTACK_BOOKING_DETAILS_INVALID',
    message: string,
  ) {
    super(message)
    this.name = 'PaystackVerificationError'
  }
}

const bookingMetadataSchema = z.object({
  customerName: z.string().trim().min(2).max(120),
  customerPhone: z.string().trim().min(7).max(30),
  serviceName: z.string().trim().min(2).max(120),
  serviceType: z.string().trim().min(2).max(100),
  appliance: z.string().trim().min(2).max(100),
  brand: z.string().trim().max(80).optional(),
  issue: z.string().trim().max(2000).optional(),
  address: z.string().trim().min(4).max(300),
  preferredDate: z.string().trim().min(4).max(40),
  preferredTime: z.string().trim().max(40).optional(),
  depositAmountKes: z.number().int().positive(),
}).passthrough()

export async function verifyPaystackTransaction(reference: string): Promise<PaystackTransaction> {
  const secretKey = process.env.PAYSTACK_SECRET_KEY
  if (!secretKey) {
    throw new PaystackVerificationError(
      'PAYSTACK_CONFIGURATION_MISSING',
      'Payment verification is not configured.',
    )
  }

  let response: Response
  try {
    response = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: { Authorization: `Bearer ${secretKey}` },
        cache: 'no-store',
      },
    )
  } catch {
    throw new PaystackVerificationError(
      'PAYSTACK_VERIFICATION_FAILED',
      'Paystack could not be reached to verify this payment.',
    )
  }

  let payload: PaystackResponse
  try {
    payload = await response.json() as PaystackResponse
  } catch {
    throw new PaystackVerificationError(
      'PAYSTACK_VERIFICATION_FAILED',
      'Paystack returned an invalid payment verification response.',
    )
  }

  if (!response.ok || payload.status !== true || !payload.data) {
    throw new PaystackVerificationError(
      'PAYSTACK_VERIFICATION_FAILED',
      'Paystack could not verify this payment.',
    )
  }

  return payload.data
}

export function validatePaidBookingTransaction(
  transaction: PaystackTransaction,
  expectedReference: string,
): void {
  if (
    transaction.status !== 'success' ||
    transaction.reference !== expectedReference ||
    transaction.currency !== 'KES' ||
    typeof transaction.amount !== 'number' ||
    !transaction.metadata
  ) {
    throw new PaystackVerificationError(
      'PAYSTACK_NOT_PAID',
      'This transaction is not a verified successful KES payment.',
    )
  }

  const metadata = bookingMetadataSchema.safeParse(transaction.metadata)
  if (
    !metadata.success ||
    transaction.amount !== metadata.data.depositAmountKes * 100
  ) {
    throw new PaystackVerificationError(
      'PAYSTACK_BOOKING_DETAILS_INVALID',
      'The verified payment is missing valid booking details.',
    )
  }
}
