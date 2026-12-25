import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import AdminDashboard from '@/components/admin/AdminDashboard'
import type { AdminSection } from '@/components/admin/AdminModule'

export const metadata: Metadata = {
  title: 'Admin workspace',
  robots: {
    index: false,
    follow: false,
  },
}

const sections: string[] = ['products', 'orders', 'appointments', 'customers', 'content', 'settings']

function isAdminSection(section: string): section is AdminSection {
  return sections.includes(section)
}

export default async function AdminSectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  if (!isAdminSection(section)) notFound()
  return <AdminDashboard section={section} />
}
