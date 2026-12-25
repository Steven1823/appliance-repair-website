import type { Metadata } from 'next'
import ProductCatalog from '@/components/shop/ProductCatalog'

export const metadata: Metadata = {
  title: 'Appliance Spare Parts',
  description: 'Browse appliance spare parts and accessories from Applicare in Kenya.',
  alternates: {
    canonical: '/shop',
  },
}

export default function ShopPage() {
  return <ProductCatalog />
}
