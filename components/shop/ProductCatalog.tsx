'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { ArrowDownUp, PackageSearch, Search, ShoppingBag, Star } from 'lucide-react'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { useCart } from '@/components/CartProvider'
import {
  listPublicCategories,
  listPublicProducts,
  type CatalogProduct,
  type ProductCategory,
} from '@/lib/supabase/catalog'

type SortOrder = 'newest' | 'price-ascending' | 'price-descending'

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    maximumFractionDigits: 0,
  }).format(price)
}

function ProductCard({ product }: { product: CatalogProduct }) {
  const { addItem } = useCart()
  const [cartMessage, setCartMessage] = useState('')
  const image = product.images[0]
  const displayedPrice = product.discountPrice ?? product.price

  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-lg">
      <Link href={`/shop/${product.slug}`} className="group block">
        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gray-100">
          {image ? (
            <Image
              src={image.url}
              alt={image.altText}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              unoptimized
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <ShoppingBag aria-hidden="true" className="h-14 w-14 text-gray-300" />
          )}
          {product.featured && (
            <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white">
              Featured
            </span>
          )}
        </div>
        <div className="p-4">
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-purple-700">
            {product.categories[0]?.name ?? product.brand ?? 'Spare part'}
          </p>
          <h2 className="line-clamp-2 min-h-12 font-semibold text-gray-900 group-hover:text-purple-700">
            {product.name}
          </h2>
          <div className="mt-2 flex items-center gap-1 text-sm text-gray-600">
            <Star aria-hidden="true" className="h-4 w-4 fill-amber-400 text-amber-500" />
            {product.reviews.length
              ? `${(product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length).toFixed(1)} (${product.reviews.length})`
              : 'No reviews yet'}
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-lg font-bold text-gray-900">{formatPrice(displayedPrice)}</span>
            {product.discountPrice !== null && product.discountPrice < product.price && (
              <span className="text-sm text-gray-500 line-through">{formatPrice(product.price)}</span>
            )}
          </div>
          <p className={`mt-2 text-sm ${product.stockQuantity > 0 ? 'text-green-700' : 'text-red-600'}`}>
            {product.stockQuantity > 0 ? 'In stock' : 'Out of stock'}
          </p>
        </div>
      </Link>
      <div className="px-4 pb-4">
        <Link
          href={`/shop/${product.slug}`}
          className="inline-flex w-full items-center justify-center rounded-md bg-[#1a1a2e] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-purple-700"
        >
          View details
        </Link>
        <button
          type="button"
          disabled={product.stockQuantity < 1}
          onClick={() => {
            const added = addItem({
              productId: product.id,
              slug: product.slug,
              name: product.name,
              sku: product.sku,
              unitPrice: displayedPrice,
              stockQuantity: product.stockQuantity,
              imageUrl: image?.url ?? null,
            })
            setCartMessage(added ? 'Added to cart.' : 'The requested quantity is not available.')
          }}
          className="mt-2 inline-flex w-full items-center justify-center rounded-md bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          {product.stockQuantity > 0 ? 'Add to cart' : 'Out of stock'}
        </button>
        {cartMessage && <p role="status" className="mt-2 text-center text-xs text-gray-600">{cartMessage}</p>}
      </div>
    </article>
  )
}

export default function ProductCatalog() {
  const [products, setProducts] = useState<CatalogProduct[]>([])
  const [categories, setCategories] = useState<ProductCategory[]>([])
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    Promise.all([listPublicProducts(), listPublicCategories()])
      .then(([loadedProducts, loadedCategories]) => {
        if (!active) return
        setProducts(loadedProducts)
        setCategories(loadedCategories)
      })
      .catch((loadError: unknown) => {
        if (!active) return
        setError(
          loadError instanceof Error
            ? loadError.message
            : 'The shop could not be loaded. Please try again.',
        )
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    const matching = products.filter((product) => {
      const matchesSearch =
        !query ||
        `${product.name} ${product.sku} ${product.shortDescription} ${product.description}`
          .toLocaleLowerCase()
          .includes(query)
      const matchesCategory =
        !selectedCategory || product.categories.some((category) => category.slug === selectedCategory)
      return matchesSearch && matchesCategory
    })

    return [...matching].sort((left, right) => {
      if (sortOrder === 'price-ascending') {
        return (left.discountPrice ?? left.price) - (right.discountPrice ?? right.price)
      }
      if (sortOrder === 'price-descending') {
        return (right.discountPrice ?? right.price) - (left.discountPrice ?? left.price)
      }
      return Number(right.featured) - Number(left.featured)
    })
  }, [products, search, selectedCategory, sortOrder])

  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      <section className="bg-[#1a1a2e] px-4 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-orange-400">
            Applicare spare parts
          </p>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Find the right part for your appliance
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-300">
            Browse our live catalog of genuine parts and accessories.
          </p>
          <label className="mt-8 flex max-w-2xl items-center gap-3 rounded-lg bg-white px-4 py-3 text-gray-600 shadow-lg">
            <Search aria-hidden="true" className="h-5 w-5 shrink-0" />
            <span className="sr-only">Search spare parts</span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by part name, SKU or description"
              className="w-full bg-transparent text-gray-900 outline-none placeholder:text-gray-500"
            />
          </label>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Spare parts</h2>
            {!loading && !error && (
              <p className="mt-1 text-sm text-gray-600">
                {visibleProducts.length} {visibleProducts.length === 1 ? 'product' : 'products'}
              </p>
            )}
          </div>
          <label className="flex items-center gap-2 text-sm text-gray-700">
            <ArrowDownUp aria-hidden="true" className="h-4 w-4" />
            <span>Sort by</span>
            <select
              value={sortOrder}
              onChange={(event) => setSortOrder(event.target.value as SortOrder)}
              className="rounded-md border border-gray-300 bg-white px-3 py-2"
            >
              <option value="newest">Featured</option>
              <option value="price-ascending">Price: low to high</option>
              <option value="price-descending">Price: high to low</option>
            </select>
          </label>
        </div>

        {categories.length > 0 && (
          <div className="mb-8 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('')}
              aria-pressed={!selectedCategory}
              className={`rounded-full border px-4 py-2 text-sm font-medium ${
                !selectedCategory
                  ? 'border-purple-700 bg-purple-700 text-white'
                  : 'border-gray-300 bg-white text-gray-700 hover:border-purple-500'
              }`}
            >
              All parts
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category.slug)}
                aria-pressed={selectedCategory === category.slug}
                className={`rounded-full border px-4 py-2 text-sm font-medium ${
                  selectedCategory === category.slug
                    ? 'border-purple-700 bg-purple-700 text-white'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-purple-500'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-label="Loading products">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="h-80 animate-pulse rounded-xl bg-gray-200" />
            ))}
          </div>
        ) : error ? (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-5 text-red-800">
            {error}
          </div>
        ) : visibleProducts.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center">
            <PackageSearch aria-hidden="true" className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-4 text-xl font-semibold text-gray-900">
              {products.length ? 'No matching parts' : 'Our catalog is being prepared'}
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-gray-600">
              {products.length
                ? 'Try another search or choose a different category.'
                : 'There are no published products yet. Please check back soon.'}
            </p>
          </div>
        )}
      </section>
      <Footer />
    </main>
  )
}
