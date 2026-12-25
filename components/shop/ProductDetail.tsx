'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowLeft, Package, ShieldCheck, Star } from 'lucide-react'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { useCart } from '@/components/CartProvider'
import { getPublicProductBySlug, type CatalogProduct } from '@/lib/supabase/catalog'

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(price)
}

export default function ProductDetail({ slug }: { slug: string }) {
  const { addItem } = useCart()
  const [product, setProduct] = useState<CatalogProduct | null>(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [cartMessage, setCartMessage] = useState('')

  useEffect(() => {
    let active = true

    getPublicProductBySlug(slug)
      .then((loadedProduct) => {
        if (active) setProduct(loadedProduct)
      })
      .catch((loadError: unknown) => {
        if (active) {
          setError(
            loadError instanceof Error
              ? loadError.message
              : 'This product could not be loaded. Please try again.',
          )
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [slug])

  const image = product?.images[selectedImage]

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <section className="mx-auto max-w-7xl px-4 py-8 sm:py-12">
        <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-medium text-purple-700 hover:text-purple-900">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to spare parts
        </Link>

        {loading ? (
          <div className="mt-8 grid animate-pulse gap-8 lg:grid-cols-2">
            <div className="aspect-square rounded-xl bg-gray-200" />
            <div className="h-96 rounded-xl bg-gray-200" />
          </div>
        ) : error ? (
          <div role="alert" className="mt-8 rounded-lg border border-red-200 bg-red-50 p-5 text-red-800">
            {error}
          </div>
        ) : !product ? (
          <div className="mt-8 rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
            <Package aria-hidden="true" className="mx-auto h-12 w-12 text-gray-400" />
            <h1 className="mt-4 text-2xl font-bold text-gray-900">Product not found</h1>
            <p className="mt-2 text-gray-600">This product may be unavailable or unpublished.</p>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div>
              <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-white">
                {image ? (
                  <Image
                    src={image.url}
                    alt={image.altText}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    unoptimized
                    priority
                    className="object-contain"
                  />
                ) : (
                  <Package aria-hidden="true" className="h-24 w-24 text-gray-300" />
                )}
              </div>
              {product.images.length > 1 && (
                <div className="mt-3 flex gap-3 overflow-x-auto">
                  {product.images.map((productImage, index) => (
                    <button
                      key={`${productImage.url}-${index}`}
                      type="button"
                      onClick={() => setSelectedImage(index)}
                      aria-label={`View product image ${index + 1}`}
                      aria-pressed={selectedImage === index}
                      className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-md border-2 ${
                        selectedImage === index ? 'border-purple-700' : 'border-transparent'
                      }`}
                    >
                      <Image
                        src={productImage.url}
                        alt={productImage.altText}
                        fill
                        sizes="80px"
                        unoptimized
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap gap-2">
                {product.categories.map((category) => (
                  <span key={category.slug} className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
                    {category.name}
                  </span>
                ))}
              </div>
              <h1 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">{product.name}</h1>
              <p className="mt-2 text-sm text-gray-500">SKU: {product.sku}</p>
              {product.manufacturerPartNumber && (
                <p className="mt-1 text-sm text-gray-600">
                  Part number: {product.manufacturerPartNumber}
                </p>
              )}
              {product.brand && <p className="mt-1 text-sm text-gray-600">Brand: {product.brand}</p>}

              <div className="mt-6 flex items-baseline gap-3">
                <span className="text-3xl font-bold text-gray-900">
                  {formatPrice(product.discountPrice ?? product.price)}
                </span>
                {product.discountPrice !== null && product.discountPrice < product.price && (
                  <span className="text-lg text-gray-500 line-through">{formatPrice(product.price)}</span>
                )}
              </div>

              <p className={`mt-4 text-sm font-semibold ${product.stockQuantity > 0 ? 'text-green-700' : 'text-red-600'}`}>
                {product.stockQuantity > 0
                  ? `${product.stockQuantity} available`
                  : 'Currently out of stock'}
              </p>

              {product.shortDescription && (
                <p className="mt-6 text-lg leading-relaxed text-gray-700">{product.shortDescription}</p>
              )}
              {product.description && (
                <div className="mt-6 border-t border-gray-200 pt-6">
                  <h2 className="text-lg font-semibold text-gray-900">Description</h2>
                  <p className="mt-3 whitespace-pre-line leading-relaxed text-gray-700">{product.description}</p>
                </div>
              )}

              {Object.keys(product.specifications).length > 0 && (
                <div className="mt-6 border-t border-gray-200 pt-6">
                  <h2 className="text-lg font-semibold text-gray-900">Specifications</h2>
                  <dl className="mt-3 divide-y divide-gray-100">
                    {Object.entries(product.specifications).map(([label, value]) => (
                      <div key={label} className="flex justify-between gap-4 py-2 text-sm">
                        <dt className="font-medium text-gray-600">{label}</dt>
                        <dd className="text-right text-gray-900">{String(value)}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              <div className="mt-6 border-t border-gray-200 pt-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-semibold text-gray-900">Customer reviews</h2>
                  <span className="inline-flex items-center gap-1 text-sm text-gray-600">
                    <Star aria-hidden="true" className="h-4 w-4 fill-amber-400 text-amber-500" />
                    {product.reviews.length
                      ? (product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length).toFixed(1)
                      : '—'}
                    <span>({product.reviews.length})</span>
                  </span>
                </div>
                {product.reviews.length ? (
                  <ul className="mt-4 space-y-4">
                    {product.reviews.map((review, index) => (
                      <li key={`${review.createdAt}-${index}`} className="border-t border-gray-100 pt-4">
                        <div className="flex items-center gap-2 text-amber-500" aria-label={`${review.rating} out of 5 stars`}>
                          {Array.from({ length: review.rating }, (_, star) => (
                            <Star key={star} aria-hidden="true" className="h-4 w-4 fill-current" />
                          ))}
                          {review.verifiedPurchase && (
                            <span className="ml-1 text-xs font-medium text-green-700">Verified purchase</span>
                          )}
                        </div>
                        {review.title && <h3 className="mt-2 font-semibold text-gray-900">{review.title}</h3>}
                        {review.body && <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-gray-700">{review.body}</p>}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-gray-600">No approved reviews yet.</p>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  Quantity
                  <input
                    type="number"
                    min={1}
                    max={product.stockQuantity}
                    value={quantity}
                    onChange={(event) => {
                      const nextQuantity = Number(event.target.value)
                      if (Number.isInteger(nextQuantity) && nextQuantity >= 1 && nextQuantity <= product.stockQuantity) {
                        setQuantity(nextQuantity)
                      }
                    }}
                    disabled={product.stockQuantity < 1}
                    className="w-20 rounded-md border border-gray-300 px-3 py-2 disabled:bg-gray-100"
                  />
                </label>
                <button
                  type="button"
                  disabled={product.stockQuantity < 1}
                  onClick={() => {
                    const added = addItem({
                      productId: product.id,
                      slug: product.slug,
                      name: product.name,
                      sku: product.sku,
                      unitPrice: product.discountPrice ?? product.price,
                      stockQuantity: product.stockQuantity,
                      imageUrl: image?.url ?? null,
                    }, quantity)
                    setCartMessage(added ? 'Added to cart.' : 'The requested quantity is not available.')
                  }}
                  className="rounded-md bg-orange-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-gray-300"
                >
                  Add to cart
                </button>
              </div>
              {cartMessage && <p role="status" className="mt-3 text-sm text-gray-600">{cartMessage}</p>}

              <div className="mt-8 flex items-start gap-3 rounded-lg bg-gray-50 p-4 text-sm text-gray-700">
                <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-green-700" />
                <p>Product availability and details are provided directly from Applicare&apos;s catalog.</p>
              </div>
            </div>
          </div>
        )}
      </section>
      <Footer />
    </main>
  )
}
