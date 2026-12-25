'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCallback, useEffect, useState, type FormEvent } from 'react'
import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  FileText,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Package,
  Settings2,
  ShieldCheck,
  ShoppingCart,
  Store,
  Users,
} from 'lucide-react'
import AdminModule, { type AdminSection } from '@/components/admin/AdminModule'
import { supabase } from '@/lib/supabase/client'

type AccessState = 'loading' | 'signed-out' | 'checking-role' | 'denied' | 'error' | 'admin'

type CatalogSummary = {
  products: number
  categories: number
}

async function checkAdminRole(): Promise<boolean> {
  const { data, error } = await supabase.rpc('has_app_role', { required_code: 'admin' })
  if (error) {
    console.error('Supabase admin role check failed', error)
    throw new Error('Admin access could not be verified. Please try again.')
  }
  return data === true
}

async function getCatalogSummary(): Promise<CatalogSummary> {
  const [products, categories] = await Promise.all([
    supabase
      .from('products')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'active')
      .is('archived_at', null),
    supabase
      .from('categories')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'active'),
  ])

  if (products.error || categories.error) {
    console.error('Supabase admin catalog summary failed', {
      products: products.error,
      categories: categories.error,
    })
    throw new Error('Catalog metrics could not be loaded. Please refresh to try again.')
  }

  return {
    products: products.count ?? 0,
    categories: categories.count ?? 0,
  }
}

const navigation = [
  { label: 'Overview', href: '/admin', section: 'overview', icon: LayoutDashboard },
  { label: 'Products', href: '/admin/products', section: 'products', icon: Package },
  { label: 'Orders', href: '/admin/orders', section: 'orders', icon: ShoppingCart },
  { label: 'Appointments', href: '/admin/appointments', section: 'appointments', icon: CalendarDays },
  { label: 'Customers', href: '/admin/customers', section: 'customers', icon: Users },
  { label: 'Content', href: '/admin/content', section: 'content', icon: FileText },
  { label: 'Settings', href: '/admin/settings', section: 'settings', icon: Settings2 },
]

function StatCard({
  label,
  value,
  note,
  icon: Icon,
  muted = false,
}: {
  label: string
  value: string
  note: string
  icon: typeof Package
  muted?: boolean
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{label}</p>
          <p className={`mt-3 text-3xl font-semibold tracking-tight ${muted ? 'text-slate-400' : 'text-slate-900'}`}>
            {value}
          </p>
        </div>
        <span className="rounded-xl bg-orange-50 p-3 text-orange-600">
          <Icon aria-hidden="true" className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-4 text-xs text-slate-500">{note}</p>
    </article>
  )
}

export default function AdminDashboard({ section = 'overview' }: { section?: AdminSection | 'overview' }) {
  const [access, setAccess] = useState<AccessState>('loading')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [summary, setSummary] = useState<CatalogSummary | null>(null)

  const authorize = useCallback(async (userEmail: string) => {
    setEmail(userEmail)
    setAccess('checking-role')
    setMessage('')

    try {
      const isAdmin = await checkAdminRole()
      if (!isAdmin) {
        setAccess('denied')
        return
      }

      setAccess('admin')
      const catalogSummary = await getCatalogSummary()
      setSummary(catalogSummary)
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : 'Dashboard data could not be loaded. Please try again.',
      )
      setAccess('error')
    }
  }, [])

  useEffect(() => {
    let active = true

    void (async () => {
      const { data, error } = await supabase.auth.getSession()
      if (!active) return

      if (error) {
        console.error('Supabase session check failed', error)
        setMessage('Your session could not be checked. Please refresh and try again.')
        setAccess('error')
        return
      }

      const session = data.session
      if (!session) {
        setAccess('signed-out')
        return
      }

      await authorize(session.user.email ?? '')
    })()

    return () => {
      active = false
    }
  }, [authorize])

  async function handleSignIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setMessage('')

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })

    if (error) {
      console.error('Supabase admin sign-in failed', error)
      setMessage('Sign-in failed. Check your email and password, then try again.')
      setAccess('signed-out')
      setBusy(false)
      return
    }

    setPassword('')
    await authorize(data.user.email ?? email.trim())
    setBusy(false)
  }

  async function handleSignOut() {
    setBusy(true)
    const { error } = await supabase.auth.signOut()
    if (error) {
      console.error('Supabase admin sign-out failed', error)
      setMessage('You could not be signed out. Please try again.')
      setBusy(false)
      return
    }

    setSummary(null)
    setPassword('')
    setMessage('')
    setAccess('signed-out')
    setBusy(false)
  }

  const isAuthenticated = access === 'admin' || access === 'denied' || access === 'error'
  const currentLabel = navigation.find((item) => item.section === section)?.label ?? 'Overview'

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-[#17182b] text-white md:flex">
        <Link href="/" className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
          <Image
            src="/logo2.png"
            alt="Applicare"
            width={42}
            height={42}
            className="h-[42px] w-[42px] rounded-lg bg-white p-1 object-contain"
          />
          <span>
            <span className="block text-base font-semibold tracking-wide">Applicare</span>
            <span className="block text-xs text-slate-400">Admin workspace</span>
          </span>
        </Link>

        <div className="px-4 pt-7">
          <p className="px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Workspace
          </p>
          <nav aria-label="Admin navigation" className="mt-3 space-y-1">
            {navigation.map(({ label, href, section: navSection, icon: Icon }) => (
              <Link
                key={label}
                href={href}
                aria-current={section === navSection ? 'page' : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                  section === navSection ? 'bg-white/10 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon aria-hidden="true" className={`h-4 w-4 ${section === navSection ? 'text-orange-400' : ''}`} />
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
          >
            <Store aria-hidden="true" className="h-4 w-4" />
            View public website
            <ArrowUpRight aria-hidden="true" className="ml-auto h-4 w-4" />
          </Link>
          <div className="mt-3 flex items-center gap-2 rounded-xl bg-white/5 px-3 py-3 text-xs text-slate-400">
            <span className={`h-2 w-2 rounded-full ${access === 'admin' ? 'bg-emerald-400' : 'bg-slate-500'}`} />
            {access === 'admin' ? 'Signed in with admin access' : 'Secure admin access required'}
          </div>
        </div>
      </aside>

      <div className="min-h-screen md:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-7">
          <Link href="/" className="flex items-center gap-2 md:hidden">
            <Image
              src="/logo2.png"
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 rounded bg-white object-contain"
            />
            <span className="font-semibold">Applicare Admin</span>
          </Link>
          <p className="hidden text-sm text-slate-500 md:block">Management console</p>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden max-w-56 truncate text-sm text-slate-600 sm:block">
              {access === 'admin' ? email : 'Administrator access'}
            </span>
            {isAuthenticated && (
              <button
                type="button"
                onClick={handleSignOut}
                disabled={busy}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
              >
                <LogOut aria-hidden="true" className="h-4 w-4" />
                Sign out
              </button>
            )}
          </div>
        </header>

        <nav aria-label="Admin sections" className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2 md:hidden">
          {navigation.map(({ label, href, section: navSection }) => (
            <Link
              key={label}
              href={href}
              aria-current={section === navSection ? 'page' : undefined}
              className={`shrink-0 rounded-lg px-3 py-2 text-xs font-medium ${
                section === navSection ? 'bg-[#17182b] text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-7 lg:py-10">
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-orange-600">Applicare / {currentLabel}</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                {currentLabel === 'Overview' ? 'Dashboard' : currentLabel}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                A clear view of your shop and operations, with access protected by your Supabase admin role.
              </p>
            </div>
            {access === 'admin' && (
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800">
                <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                Admin access verified
              </span>
            )}
          </div>

          {access === 'loading' || access === 'checking-role' ? (
            <div role="status" className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-600 shadow-sm">
              Checking your secure admin access…
            </div>
          ) : (
            <>
              {(access === 'signed-out' || access === 'denied' || access === 'error') && (
                <section className="mb-8 grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[1fr_0.85fr] lg:p-8">
                  <div className="flex flex-col justify-center">
                    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                      <ShieldCheck aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <h2 className="text-xl font-semibold text-slate-950">
                      {access === 'denied' ? 'Admin role required' : 'Sign in to manage Applicare'}
                    </h2>
                    <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">
                      {access === 'denied'
                        ? 'This account is signed in, but it is not assigned the admin role. Ask the project owner to grant access.'
                        : 'Use your existing Supabase administrator account. There is no public sign-up for the admin workspace.'}
                    </p>
                    <div className="mt-6 flex items-start gap-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                      <LockKeyhole aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                      <span>
                        Protected records and management actions are available only to accounts with the Supabase admin role.
                      </span>
                    </div>
                  </div>

                  {access === 'denied' ? (
                    <div className="flex flex-col justify-center rounded-xl bg-slate-50 p-6">
                      <p className="text-sm font-medium text-slate-800">Signed in as</p>
                      <p className="mt-1 break-all text-sm text-slate-600">{email}</p>
                      <button
                        type="button"
                        onClick={handleSignOut}
                        disabled={busy}
                        className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
                      >
                        <LogOut aria-hidden="true" className="h-4 w-4" />
                        Sign out
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSignIn} className="rounded-xl bg-slate-50 p-5 sm:p-6">
                      <label htmlFor="admin-email" className="block text-sm font-medium text-slate-700">
                        Email address
                      </label>
                      <input
                        id="admin-email"
                        type="email"
                        autoComplete="username"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                        placeholder="you@example.com"
                      />
                      <label htmlFor="admin-password" className="mt-4 block text-sm font-medium text-slate-700">
                        Password
                      </label>
                      <input
                        id="admin-password"
                        type="password"
                        autoComplete="current-password"
                        required
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                        placeholder="Enter your password"
                      />
                      {message && access !== 'error' && (
                        <p role="alert" className="mt-3 flex items-start gap-2 text-sm text-red-700">
                          <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                          {message}
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={busy}
                        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#17182b] px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {busy ? 'Signing in…' : 'Sign in securely'}
                        {!busy && <ChevronRight aria-hidden="true" className="h-4 w-4" />}
                      </button>
                      <p className="mt-3 text-center text-xs text-slate-500">
                        Authentication is handled by Supabase.
                      </p>
                    </form>
                  )}
                </section>
              )}

              {access === 'error' && message && (
                <div role="alert" className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                  <CircleAlert aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
                  {message}
                </div>
              )}

              {access === 'admin' && section !== 'overview' ? (
                <AdminModule section={section} />
              ) : (
                <>
              <section aria-label="Store overview" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                  label="Active products"
                  value={access === 'admin' && summary ? String(summary.products) : '—'}
                  note={access === 'admin' ? 'Public catalog count' : 'Sign in to load live metrics'}
                  icon={Package}
                  muted={access !== 'admin'}
                />
                <StatCard
                  label="Categories"
                  value={access === 'admin' && summary ? String(summary.categories) : '—'}
                  note={access === 'admin' ? 'Active shop categories' : 'Sign in to load live metrics'}
                  icon={Store}
                  muted={access !== 'admin'}
                />
                <StatCard
                  label="Orders"
                  value="—"
                  note={access === 'admin' ? 'Orders visible to admins' : 'Sign in to load order data'}
                  icon={ShoppingCart}
                  muted
                />
                <StatCard
                  label="Appointments"
                  value="—"
                  note={access === 'admin' ? 'Appointment records protected by RLS' : 'Sign in to load appointment data'}
                  icon={CalendarDays}
                  muted
                />
              </section>

              <section className="mt-8 grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
                <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">Workspace setup</h2>
                      <p className="mt-1 text-sm text-slate-500">Admin tools are protected by your Supabase role and database row-level security.</p>
                    </div>
                    <span className="rounded-xl bg-purple-50 p-3 text-purple-700">
                      <ShieldCheck aria-hidden="true" className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
                      <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0 text-emerald-600" />
                      <div>
                        <p className="text-sm font-medium text-slate-800">Supabase connection</p>
                        <p className="mt-0.5 text-xs text-slate-500">Public catalog metrics are read from the live database.</p>
                      </div>
                      <span className="ml-auto text-xs font-semibold text-emerald-700">Connected</span>
                    </div>
                    <div className="flex items-center gap-3 rounded-xl border border-amber-100 bg-amber-50/60 p-4">
                      <LockKeyhole aria-hidden="true" className="h-5 w-5 shrink-0 text-amber-600" />
                      <div>
                        <p className="text-sm font-medium text-slate-800">Orders and customer records</p>
                        <p className="mt-0.5 text-xs text-slate-500">Operational records are protected and available to admins.</p>
                      </div>
                      <span className="ml-auto text-xs font-semibold text-emerald-700">Protected</span>
                    </div>
                  </div>
                </article>

                <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="text-lg font-semibold text-slate-900">Quick links</h2>
                  <p className="mt-1 text-sm text-slate-500">Jump to the live public experience.</p>
                  <div className="mt-5 space-y-2">
                    <Link
                      href="/shop"
                      className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-sm font-medium text-slate-700 transition hover:border-orange-200 hover:bg-orange-50/50"
                    >
                      Browse the shop
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-slate-400" />
                    </Link>
                    <Link
                      href="/"
                      className="flex items-center justify-between rounded-xl border border-slate-200 p-4 text-sm font-medium text-slate-700 transition hover:border-orange-200 hover:bg-orange-50/50"
                    >
                      Open public website
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-slate-400" />
                    </Link>
                  </div>
                </article>
              </section>
                </>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  )
}
