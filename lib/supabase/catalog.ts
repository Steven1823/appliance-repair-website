import { supabase } from './client'

export type CatalogProductImage = {
  url: string
  altText: string
  isPrimary: boolean
  sortOrder: number
}

export type CatalogProduct = {
  id: string
  name: string
  slug: string
  sku: string
  shortDescription: string
  description: string
  price: number
  discountPrice: number | null
  stockQuantity: number
  featured: boolean
  manufacturerPartNumber: string | null
  specifications: Record<string, string | number | boolean>
  brand: string | null
  categories: { name: string; slug: string }[]
  images: CatalogProductImage[]
  reviews: { rating: number; title: string | null; body: string | null; verifiedPurchase: boolean; createdAt: string }[]
}

export type ProductCategory = {
  id: string
  name: string
  slug: string
}

const productSelection = `
  id,
  name,
  slug,
  sku,
  short_description,
  description,
  price,
  discount_price,
  stock_quantity,
  is_featured,
  manufacturer_part_number,
  specifications,
  brand:brands(name),
  images:product_images(url,alt_text,is_primary,sort_order),
  product_categories:product_categories(categories(name,slug)),
  reviews:product_reviews(rating,title,body,verified_purchase,created_at)
`

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function records(value: unknown): Record<string, unknown>[] {
  return Array.isArray(value) ? value.filter(isRecord) : []
}

function relatedRecord(value: unknown): Record<string, unknown> | null {
  if (Array.isArray(value)) {
    return value.length > 0 && isRecord(value[0]) ? value[0] : null
  }
  return isRecord(value) ? value : null
}

function numberValue(value: unknown): number | null {
  const parsed =
    typeof value === 'number' ? value : typeof value === 'string' ? Number(value) : Number.NaN
  return Number.isFinite(parsed) ? parsed : null
}

function parseProduct(value: unknown): CatalogProduct | null {
  if (!isRecord(value)) return null

  const { id, name, slug, sku } = value
  const price = numberValue(value.price)
  const stockQuantity = numberValue(value.stock_quantity)
  if (
    typeof id !== 'string' ||
    typeof name !== 'string' ||
    typeof slug !== 'string' ||
    typeof sku !== 'string' ||
    price === null ||
    stockQuantity === null
  ) {
    return null
  }

  const brand = relatedRecord(value.brand)
  const categories = records(value.product_categories)
    .map((assignment) => relatedRecord(assignment.categories))
    .filter((category): category is Record<string, unknown> => category !== null)
    .flatMap((category) =>
      typeof category.name === 'string' && typeof category.slug === 'string'
        ? [{ name: category.name, slug: category.slug }]
        : [],
    )
  const images = records(value.images)
    .flatMap((image) => {
      const { url, alt_text: altText, is_primary: isPrimary, sort_order: sortOrder } = image
      if (typeof url !== 'string') return []
      return [{
        url,
        altText: typeof altText === 'string' ? altText : name,
        isPrimary: isPrimary === true,
        sortOrder: numberValue(sortOrder) ?? 0,
      }]
    })
    .sort((left, right) => Number(right.isPrimary) - Number(left.isPrimary) || left.sortOrder - right.sortOrder)
  const specifications = isRecord(value.specifications)
    ? Object.fromEntries(
        Object.entries(value.specifications).filter(
          (entry): entry is [string, string | number | boolean] =>
            typeof entry[1] === 'string' ||
            typeof entry[1] === 'number' ||
            typeof entry[1] === 'boolean',
        ),
      )
    : {}
  const reviews = records(value.reviews).flatMap((review) => {
    const rating = numberValue(review.rating)
    if (
      rating === null ||
      rating < 1 ||
      rating > 5 ||
      typeof review.created_at !== 'string'
    ) {
      return []
    }
    return [{
      rating,
      title: typeof review.title === 'string' ? review.title : null,
      body: typeof review.body === 'string' ? review.body : null,
      verifiedPurchase: review.verified_purchase === true,
      createdAt: review.created_at,
    }]
  })

  return {
    id,
    name,
    slug,
    sku,
    shortDescription: typeof value.short_description === 'string' ? value.short_description : '',
    description: typeof value.description === 'string' ? value.description : '',
    price,
    discountPrice: numberValue(value.discount_price),
    stockQuantity,
    featured: value.is_featured === true,
    manufacturerPartNumber:
      typeof value.manufacturer_part_number === 'string' ? value.manufacturer_part_number : null,
    specifications,
    brand: typeof brand?.name === 'string' ? brand.name : null,
    categories,
    images,
    reviews,
  }
}

export async function listPublicProducts(): Promise<CatalogProduct[]> {
  const { data, error } = await supabase
    .from('products')
    .select(productSelection)
    .eq('status', 'active')
    .is('archived_at', null)
    .order('is_featured', { ascending: false })
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Supabase product catalog query failed', error)
    throw new Error('The product catalog could not be loaded. Please try again.')
  }

  return records(data).flatMap((row) => {
    const product = parseProduct(row)
    return product ? [product] : []
  })
}

export async function getPublicProductBySlug(slug: string): Promise<CatalogProduct | null> {
  const { data, error } = await supabase
    .from('products')
    .select(productSelection)
    .eq('slug', slug)
    .eq('status', 'active')
    .is('archived_at', null)
    .maybeSingle()

  if (error) {
    console.error('Supabase product detail query failed', error)
    throw new Error('This product could not be loaded. Please try again.')
  }

  return parseProduct(data)
}

export async function listPublicCategories(): Promise<ProductCategory[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('id,name,slug')
    .eq('status', 'active')
    .order('name')

  if (error) {
    console.error('Supabase category query failed', error)
    throw new Error('Product categories could not be loaded. Please try again.')
  }

  return records(data).flatMap((category) => {
    const { id, name, slug } = category
    return typeof id === 'string' && typeof name === 'string' && typeof slug === 'string'
      ? [{ id, name, slug }]
      : []
  })
}
