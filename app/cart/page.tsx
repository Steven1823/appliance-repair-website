'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { useCart } from '@/components/CartProvider'

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(price)
}

export default function CartPage() {
  const { items, isReady, subtotal, storageError, setQuantity, removeItem } = useCart()

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <section className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
        <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-medium text-purple-700 hover:text-purple-900">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Continue shopping
        </Link>
        <h1 className="mt-5 text-3xl font-bold text-gray-900">Your cart</h1>

        {storageError && (
          <p role="alert" className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-amber-900">
            {storageError}
          </p>
        )}

        {!isReady ? (
          <div role="status" className="mt-8 rounded-xl border border-gray-200 bg-white p-8 text-center text-gray-600">
            Loading your saved cart…
          </div>
        ) : items.length === 0 ? (
          <div className="mt-8 rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
            <ShoppingCart aria-hidden="true" className="mx-auto h-12 w-12 text-gray-400" />
            <h2 className="mt-4 text-xl font-semibold text-gray-900">Your cart is empty</h2>
            <p className="mt-2 text-gray-600">Browse the catalog to find spare parts for your appliance.</p>
            <Link href="/shop" className="mt-6 inline-flex rounded-md bg-purple-700 px-5 py-3 font-semibold text-white hover:bg-purple-800">
              Browse spare parts
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
            <div className="space-y-4">
              {items.map((item) => (
                <article key={item.productId} className="flex gap-4 rounded-xl border border-gray-200 bg-white p-4">
                  <Link href={`/shop/${item.slug}`} className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-md bg-gray-100">
                    {item.imageUrl ? (
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        width={96}
                        height={96}
                        unoptimized
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ShoppingCart aria-hidden="true" className="h-8 w-8 text-gray-300" />
                    )}
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link href={`/shop/${item.slug}`} className="font-semibold text-gray-900 hover:text-purple-700">
                      {item.name}
                    </Link>
                    <p className="mt-1 text-xs text-gray-500">SKU: {item.sku}</p>
                    <p className="mt-2 font-semibold text-gray-900">{formatPrice(item.unitPrice)}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        aria-label={`Decrease ${item.name} quantity`}
                        disabled={item.quantity <= 1}
                        onClick={() => setQuantity(item.productId, item.quantity - 1)}
                        className="rounded border border-gray-300 p-1.5 disabled:opacity-40"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="min-w-6 text-center text-sm" aria-label="Quantity">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label={`Increase ${item.name} quantity`}
                        disabled={item.quantity >= item.stockQuantity}
                        onClick={() => setQuantity(item.productId, item.quantity + 1)}
                        className="rounded border border-gray-300 p-1.5 disabled:opacity-40"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-red-700 hover:text-red-900"
                      >
                        <Trash2 className="h-4 w-4" />
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="hidden font-semibold text-gray-900 sm:block">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </p>
                </article>
              ))}
            </div>

            <aside className="h-fit rounded-xl border border-gray-200 bg-white p-5">
              <h2 className="text-lg font-semibold text-gray-900">Order summary</h2>
              <div className="mt-4 flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-gray-500">
                Sign in or create an account at checkout. Delivery charges are confirmed before payment.
              </p>
              <Link
                href="/checkout"
                className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600"
              >
                Proceed to checkout
              </Link>
              <p className="mt-2 text-xs text-gray-500">
                Your cart stays saved on this device while you sign in.
              </p>
            </aside>
          </div>
        )}
      </section>
      <Footer />
    </main>
  )
}
