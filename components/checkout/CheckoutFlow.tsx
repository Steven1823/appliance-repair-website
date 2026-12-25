'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CircleAlert,
  LockKeyhole,
  LogOut,
  MapPin,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react'
import { useCart } from '@/components/CartProvider'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { supabase } from '@/lib/supabase/client'

type AuthMode = 'sign-in' | 'create-account'
type AuthState = 'loading' | 'guest' | 'signed-in'
type CheckoutStep = 'details' | 'review'
type DeliveryMethod = 'delivery' | 'pickup'

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(price)
}

export default function CheckoutFlow() {
  const { items, isReady, subtotal } = useCart()
  const [authState, setAuthState] = useState<AuthState>('loading')
  const [authMode, setAuthMode] = useState<AuthMode>('sign-in')
  const [step, setStep] = useState<CheckoutStep>('details')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('delivery')
  const [address, setAddress] = useState('')
  const [busy, setBusy] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    let active = true

    void (async () => {
      try {
        const { data, error } = await supabase.auth.getSession()
        if (!active) return

        if (error) {
          console.error('Checkout session lookup failed', error)
          setErrorMessage('We could not restore your sign-in. Please try signing in again.')
          setAuthState('guest')
          return
        }

        if (data.session) {
          setEmail(data.session.user.email ?? '')
          const savedName = data.session.user.user_metadata?.full_name
          if (typeof savedName === 'string') setFullName(savedName)
          setAuthState('signed-in')
        } else {
          setAuthState('guest')
        }
      } catch (error) {
        if (!active) return
        console.error('Unexpected checkout session lookup failure', error)
        setErrorMessage('We could not restore your sign-in. Please try signing in again.')
        setAuthState('guest')
      }
    })()

    return () => {
      active = false
    }
  }, [])

  async function handleAuthSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setErrorMessage('')
    setStatusMessage('')

    try {
      if (authMode === 'create-account') {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { full_name: fullName.trim() },
          },
        })

        if (error) {
          console.error('Shopper account creation failed', error)
          setErrorMessage('We could not create your account. Check your details or try signing in.')
          return
        }

        setPassword('')
        if (!data.session) {
          setAuthMode('sign-in')
          setStatusMessage('Account request received. If email confirmation is enabled, confirm your email before signing in. Your cart remains saved on this device.')
          return
        }

        setEmail(data.user?.email ?? email.trim())
        setAuthState('signed-in')
        setStatusMessage('')
        return
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })

      if (error) {
        console.error('Shopper sign-in failed', error)
        setErrorMessage('Sign-in failed. Check your email and password, then try again.')
        return
      }

      setPassword('')
      setEmail(data.user.email ?? email.trim())
      setAuthState('signed-in')
      setStatusMessage('')
    } catch (error) {
      console.error('Unexpected checkout authentication failure', error)
      setErrorMessage('We could not complete sign-in right now. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  async function handleSignOut() {
    setBusy(true)
    setErrorMessage('')
    try {
      const { error } = await supabase.auth.signOut()
      if (error) {
        console.error('Shopper sign-out failed', error)
        setErrorMessage('We could not sign you out. Please try again.')
        return
      }

      setAuthState('guest')
      setStep('details')
      setPassword('')
    } catch (error) {
      console.error('Unexpected shopper sign-out failure', error)
      setErrorMessage('We could not sign you out. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  function handleDetailsSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStep('review')
  }

  const cartReady = isReady && authState !== 'loading'

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <section className="bg-[#1a1a2e] px-4 py-9 text-white sm:py-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-orange-400">Applicare spare parts</p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Checkout</h1>
          <ol aria-label="Checkout progress" className="mt-6 flex flex-wrap items-center gap-2 text-sm text-slate-300">
            <li className="inline-flex items-center gap-2 text-white"><ShoppingBag aria-hidden="true" className="h-4 w-4" /> Cart</li>
            <span aria-hidden="true">/</span>
            <li className={authState === 'signed-in' ? 'text-white' : 'text-orange-300'}>Account</li>
            <span aria-hidden="true">/</span>
            <li className={step === 'review' ? 'text-white' : 'text-slate-300'}>Review</li>
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
        <Link href="/cart" className="inline-flex items-center gap-2 text-sm font-medium text-purple-700 hover:text-purple-900">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to cart
        </Link>

        {!cartReady ? (
          <div role="status" className="mt-6 rounded-xl border border-gray-200 bg-white p-8 text-center text-gray-600">
            Restoring your cart and sign-in…
          </div>
        ) : items.length === 0 ? (
          <div className="mt-6 rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
            <ShoppingBag aria-hidden="true" className="mx-auto h-12 w-12 text-gray-400" />
            <h2 className="mt-4 text-xl font-semibold text-gray-900">Your cart is empty</h2>
            <p className="mt-2 text-gray-600">Add spare parts to your cart before checkout.</p>
            <Link href="/shop" className="mt-6 inline-flex rounded-md bg-purple-700 px-5 py-3 font-semibold text-white hover:bg-purple-800">
              Browse spare parts
            </Link>
          </div>
        ) : (
          <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
            <div className="space-y-5">
              {authState === 'guest' ? (
                <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-7">
                  <div className="flex items-start gap-3">
                    <span className="rounded-lg bg-purple-50 p-2.5 text-purple-700">
                      <ShieldCheck aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">
                        {authMode === 'sign-in' ? 'Sign in to continue' : 'Create your shopper account'}
                      </h2>
                      <p className="mt-1 text-sm leading-6 text-gray-600">
                        Your cart is saved on this device and will still be here after you sign in.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 rounded-lg bg-gray-100 p-1">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('sign-in')
                        setErrorMessage('')
                        setStatusMessage('')
                      }}
                      aria-pressed={authMode === 'sign-in'}
                      className={`rounded-md px-3 py-2 text-sm font-semibold transition ${authMode === 'sign-in' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
                    >
                      Sign in
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('create-account')
                        setErrorMessage('')
                        setStatusMessage('')
                      }}
                      aria-pressed={authMode === 'create-account'}
                      className={`rounded-md px-3 py-2 text-sm font-semibold transition ${authMode === 'create-account' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
                    >
                      Create account
                    </button>
                  </div>

                  <form onSubmit={handleAuthSubmit} className="mt-5 space-y-4">
                    {authMode === 'create-account' && (
                      <div>
                        <label htmlFor="shopper-name" className="block text-sm font-medium text-gray-700">Full name</label>
                        <input
                          id="shopper-name"
                          type="text"
                          autoComplete="name"
                          minLength={2}
                          maxLength={120}
                          required
                          value={fullName}
                          onChange={(event) => setFullName(event.target.value)}
                          className="mt-1.5 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                        />
                      </div>
                    )}
                    <div>
                      <label htmlFor="shopper-email" className="block text-sm font-medium text-gray-700">Email address</label>
                      <input
                        id="shopper-email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                      />
                    </div>
                    <div>
                      <label htmlFor="shopper-password" className="block text-sm font-medium text-gray-700">Password</label>
                      <input
                        id="shopper-password"
                        type="password"
                        autoComplete={authMode === 'sign-in' ? 'current-password' : 'new-password'}
                        minLength={authMode === 'create-account' ? 8 : undefined}
                        required
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                      />
                      {authMode === 'create-account' && (
                        <p className="mt-1 text-xs text-gray-500">Use at least 8 characters.</p>
                      )}
                    </div>

                    {errorMessage && (
                      <p role="alert" className="flex items-start gap-2 text-sm text-red-700">
                        <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                        {errorMessage}
                      </p>
                    )}
                    {statusMessage && (
                      <p role="status" className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-900">
                        {statusMessage}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={busy}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1a1a2e] px-4 py-3 font-semibold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {busy
                        ? authMode === 'sign-in' ? 'Signing in…' : 'Creating account…'
                        : authMode === 'sign-in' ? 'Sign in and continue' : 'Create account and continue'}
                      {!busy && <ArrowRight aria-hidden="true" className="h-4 w-4" />}
                    </button>
                  </form>

                  <p className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
                    <LockKeyhole aria-hidden="true" className="h-3.5 w-3.5" />
                    Authentication is handled securely by Supabase.
                  </p>
                </section>
              ) : (
                <>
                  <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                    <div className="flex items-center gap-3">
                      <Check aria-hidden="true" className="h-5 w-5 text-emerald-700" />
                      <div>
                        <p className="text-sm font-semibold text-emerald-900">Signed in</p>
                        <p className="text-sm text-emerald-800">{email}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      disabled={busy}
                      className="inline-flex items-center gap-2 rounded-md border border-emerald-300 bg-white px-3 py-2 text-sm font-medium text-emerald-900 hover:bg-emerald-100 disabled:opacity-50"
                    >
                      <LogOut aria-hidden="true" className="h-4 w-4" />
                      Sign out
                    </button>
                  </section>

                  {step === 'details' ? (
                    <form onSubmit={handleDetailsSubmit} className="rounded-xl border border-gray-200 bg-white p-5 sm:p-7">
                      <h2 className="text-xl font-semibold text-gray-900">Delivery details</h2>
                      <p className="mt-1 text-sm text-gray-600">Add contact and delivery information for your order review.</p>

                      <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="checkout-name" className="block text-sm font-medium text-gray-700">Full name</label>
                          <input
                            id="checkout-name"
                            type="text"
                            autoComplete="name"
                            minLength={2}
                            maxLength={120}
                            required
                            value={fullName}
                            onChange={(event) => setFullName(event.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                          />
                        </div>
                        <div>
                          <label htmlFor="checkout-phone" className="block text-sm font-medium text-gray-700">Phone number</label>
                          <input
                            id="checkout-phone"
                            type="tel"
                            autoComplete="tel"
                            maxLength={32}
                            required
                            value={phone}
                            onChange={(event) => setPhone(event.target.value)}
                            className="mt-1.5 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                            placeholder="+254 7XX XXX XXX"
                          />
                        </div>
                      </div>
                      <p className="mt-4 text-sm text-gray-600">Email receipt: <span className="font-medium text-gray-800">{email}</span></p>

                      <fieldset className="mt-6">
                        <legend className="text-sm font-medium text-gray-700">How would you like to receive your order?</legend>
                        <div className="mt-2 grid gap-3 sm:grid-cols-2">
                          {([
                            ['delivery', 'Deliver to me'],
                            ['pickup', 'Arrange pickup'],
                          ] as const).map(([method, label]) => (
                            <label
                              key={method}
                              className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 text-sm font-medium transition ${deliveryMethod === method ? 'border-purple-600 bg-purple-50 text-purple-900' : 'border-gray-200 text-gray-700 hover:border-gray-300'}`}
                            >
                              <input
                                type="radio"
                                name="delivery-method"
                                value={method}
                                checked={deliveryMethod === method}
                                onChange={() => setDeliveryMethod(method)}
                                className="accent-purple-700"
                              />
                              <MapPin aria-hidden="true" className="h-4 w-4" />
                              {label}
                            </label>
                          ))}
                        </div>
                      </fieldset>

                      {deliveryMethod === 'delivery' && (
                        <div className="mt-4">
                          <label htmlFor="checkout-address" className="block text-sm font-medium text-gray-700">Delivery address</label>
                          <textarea
                            id="checkout-address"
                            autoComplete="street-address"
                            rows={3}
                            maxLength={500}
                            required
                            value={address}
                            onChange={(event) => setAddress(event.target.value)}
                            className="mt-1.5 w-full resize-y rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
                            placeholder="Estate, building, street, town or area"
                          />
                        </div>
                      )}

                      {errorMessage && (
                        <p role="alert" className="mt-4 flex items-start gap-2 text-sm text-red-700">
                          <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                          {errorMessage}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600"
                      >
                        Review order
                        <ArrowRight aria-hidden="true" className="h-4 w-4" />
                      </button>
                    </form>
                  ) : (
                    <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-7">
                      <div className="flex items-start gap-3">
                        <span className="rounded-lg bg-emerald-50 p-2.5 text-emerald-700">
                          <PackageCheck aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <div>
                          <h2 className="text-xl font-semibold text-gray-900">Review your order</h2>
                          <p className="mt-1 text-sm text-gray-600">Check your contact and delivery details before proceeding.</p>
                        </div>
                      </div>
                      <dl className="mt-5 space-y-3 rounded-lg bg-gray-50 p-4 text-sm">
                        <div className="flex justify-between gap-4"><dt className="text-gray-500">Name</dt><dd className="text-right font-medium text-gray-900">{fullName}</dd></div>
                        <div className="flex justify-between gap-4"><dt className="text-gray-500">Email</dt><dd className="break-all text-right font-medium text-gray-900">{email}</dd></div>
                        <div className="flex justify-between gap-4"><dt className="text-gray-500">Phone</dt><dd className="text-right font-medium text-gray-900">{phone}</dd></div>
                        <div className="flex justify-between gap-4"><dt className="text-gray-500">Fulfilment</dt><dd className="text-right font-medium capitalize text-gray-900">{deliveryMethod}</dd></div>
                        {deliveryMethod === 'delivery' && (
                          <div className="flex justify-between gap-4"><dt className="shrink-0 text-gray-500">Address</dt><dd className="whitespace-pre-line text-right font-medium text-gray-900">{address}</dd></div>
                        )}
                      </dl>
                      <div className="mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4">
                        <p className="text-sm font-semibold text-amber-900">Order placement and payment are not enabled yet.</p>
                        <p className="mt-1 text-sm leading-6 text-amber-800">
                          This is a checkout review only. No order has been sent and no payment will be taken.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep('details')}
                        className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-purple-700 hover:text-purple-900"
                      >
                        <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                        Edit delivery details
                      </button>
                    </section>
                  )}
                </>
              )}
            </div>

            <aside className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
              <h2 className="text-lg font-semibold text-gray-900">Order summary</h2>
              <div className="mt-4 space-y-4">
                {items.map((item) => (
                  <div key={item.productId} className="flex gap-3">
                    <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-gray-100">
                      {item.imageUrl ? (
                        <Image
                          src={item.imageUrl}
                          alt=""
                          width={56}
                          height={56}
                          unoptimized
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <ShoppingBag aria-hidden="true" className="h-6 w-6 text-gray-300" />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-sm font-medium text-gray-900">{item.name}</p>
                      <p className="mt-1 text-xs text-gray-500">Qty {item.quantity}</p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold text-gray-900">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-5 border-t border-gray-200 pt-4">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="mt-2 flex justify-between text-sm text-gray-600">
                  <span>Delivery</span>
                  <span>Confirmed before payment</span>
                </div>
                <div className="mt-4 flex justify-between border-t border-gray-200 pt-4 font-semibold text-gray-900">
                  <span>Estimated total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <p className="mt-3 text-xs leading-5 text-gray-500">
                  Prices and stock will need server-side verification before an order can be placed.
                </p>
              </div>
            </aside>
          </div>
        )}
      </section>
      <Footer />
    </main>
  )
}
