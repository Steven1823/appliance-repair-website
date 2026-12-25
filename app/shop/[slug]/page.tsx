import ProductDetail from '@/components/shop/ProductDetail'

export const runtime = 'edge'

export default async function ShopProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  return <ProductDetail slug={slug} />
}
