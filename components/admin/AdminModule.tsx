'use client'

import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import Image from 'next/image'
import { CircleAlert, Pencil, Plus, RefreshCw, Save, Trash2, X } from 'lucide-react'
import { supabase } from '@/lib/supabase/client'
import { ACCEPTED_IMAGE_TYPES, MAX_IMAGE_SIZE_BYTES, removeAdminImage, uploadAdminImage } from '@/lib/supabase/media'

export type AdminSection = 'products' | 'orders' | 'appointments' | 'customers' | 'content' | 'settings'
type FieldType = 'text' | 'textarea' | 'number' | 'boolean' | 'select' | 'json' | 'datetime' | 'time' | 'image'
type RecordRow = Record<string, unknown>

type FieldConfig = {
  key: string
  label: string
  type: FieldType
  required?: boolean
  nullable?: boolean
  editable?: boolean
  virtual?: boolean
  altKey?: string
  options?: string[]
  defaultValue?: string | number | boolean
}

type TableConfig = {
  key: string
  label: string
  table: string
  primaryKey: string
  fields: FieldConfig[]
  canCreate?: boolean
  canUpdate?: boolean
  canDelete?: boolean
}

const field = (
  key: string,
  label: string,
  type: FieldType = 'text',
  options: Partial<Omit<FieldConfig, 'key' | 'label' | 'type'>> = {},
): FieldConfig => ({ key, label, type, ...options })

const modules: Record<AdminSection, { title: string; description: string; tables: TableConfig[] }> = {
  products: {
    title: 'Products',
    description: 'Manage the catalog, product pricing, stock counts, categories, and brands.',
    tables: [
      {
        key: 'products',
        label: 'Products',
        table: 'products',
        primaryKey: 'id',
        canCreate: true,
        canUpdate: true,
        canDelete: true,
        fields: [
          field('name', 'Name', 'text', { required: true }),
          field('sku', 'SKU', 'text', { required: true }),
          field('slug', 'URL slug', 'text', { required: true }),
          field('description', 'Description', 'textarea', { nullable: true }),
          field('short_description', 'Short description', 'textarea', { nullable: true }),
          field('price', 'Price', 'number', { required: true }),
          field('discount_price', 'Sale price', 'number', { nullable: true }),
          field('cost_price', 'Cost price', 'number', { nullable: true }),
          field('stock_quantity', 'Stock quantity', 'number', { required: true, defaultValue: 0 }),
          field('low_stock_threshold', 'Low stock threshold', 'number', { required: true, defaultValue: 0 }),
          field('manufacturer_part_number', 'Manufacturer part number', 'text', { nullable: true }),
          field('condition', 'Condition', 'select', {
            required: true,
            defaultValue: 'new',
            options: ['new', 'used', 'refurbished'],
          }),
          field('specifications', 'Specifications (JSON)', 'json', { required: true, defaultValue: '{}' }),
          field('status', 'Status', 'select', {
            required: true,
            defaultValue: 'draft',
            options: ['draft', 'active', 'archived', 'out_of_stock'],
          }),
          field('is_featured', 'Featured', 'boolean', { required: true, defaultValue: false }),
          field('image_url', 'Primary product image', 'image', { nullable: true, virtual: true, altKey: 'image_alt_text' }),
          field('image_alt_text', 'Image alt text', 'text', { nullable: true, virtual: true }),
        ],
      },
      {
        key: 'categories',
        label: 'Categories',
        table: 'categories',
        primaryKey: 'id',
        canCreate: true,
        canUpdate: true,
        canDelete: true,
        fields: [
          field('name', 'Name', 'text', { required: true }),
          field('slug', 'URL slug', 'text', { required: true }),
          field('description', 'Description', 'textarea', { nullable: true }),
          field('status', 'Status', 'select', { required: true, defaultValue: 'active', options: ['active', 'archived'] }),
        ],
      },
      {
        key: 'brands',
        label: 'Brands',
        table: 'brands',
        primaryKey: 'id',
        canCreate: true,
        canUpdate: true,
        canDelete: true,
        fields: [
          field('name', 'Name', 'text', { required: true }),
          field('slug', 'URL slug', 'text', { required: true }),
          field('status', 'Status', 'select', { required: true, defaultValue: 'active', options: ['active', 'archived'] }),
        ],
      },
    ],
  },
  orders: {
    title: 'Orders',
    description: 'Review order details and update fulfillment information. Payment status and history are protected.',
    tables: [
      {
        key: 'orders',
        label: 'Orders',
        table: 'orders',
        primaryKey: 'id',
        canUpdate: true,
        fields: [
          field('order_number', 'Order number', 'text', { editable: false }),
          field('guest_name', 'Customer', 'text', { nullable: true, editable: false }),
          field('guest_email', 'Email', 'text', { nullable: true, editable: false }),
          field('guest_phone', 'Phone', 'text', { nullable: true, editable: false }),
          field('grand_total', 'Total', 'number', { editable: false }),
          field('payment_status', 'Payment status', 'text', { editable: false }),
          field('status', 'Order status', 'select', {
            required: true,
            options: ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'returned'],
          }),
          field('delivery_method', 'Delivery method', 'text', { nullable: true }),
          field('tracking_reference', 'Tracking reference', 'text', { nullable: true }),
          field('created_at', 'Created', 'datetime', { editable: false }),
        ],
      },
    ],
  },
  appointments: {
    title: 'Appointments',
    description: 'Review booking details and update appointment status. Appointment history is retained.',
    tables: [
      {
        key: 'appointments',
        label: 'Appointments',
        table: 'appointments',
        primaryKey: 'id',
        canUpdate: true,
        fields: [
          field('service_id', 'Service ID', 'text', { editable: false }),
          field('customer_id', 'Customer ID', 'text', { nullable: true, editable: false }),
          field('guest_name', 'Guest name', 'text', { nullable: true, editable: false }),
          field('guest_email', 'Guest email', 'text', { nullable: true, editable: false }),
          field('guest_phone', 'Guest phone', 'text', { nullable: true, editable: false }),
          field('starts_at', 'Starts at', 'datetime', { editable: false }),
          field('ends_at', 'Ends at', 'datetime', { editable: false }),
          field('status', 'Status', 'select', {
            required: true,
            options: ['pending', 'confirmed', 'completed', 'cancelled', 'no_show'],
          }),
          field('timezone', 'Timezone', 'text', { editable: false }),
        ],
      },
    ],
  },
  customers: {
    title: 'Customers',
    description: 'Review and correct customer contact details. Records can be archived, not hard-deleted.',
    tables: [
      {
        key: 'customers',
        label: 'Customers',
        table: 'customers',
        primaryKey: 'id',
        canUpdate: true,
        fields: [
          field('full_name', 'Full name', 'text', { required: true }),
          field('email', 'Email', 'text', { nullable: true }),
          field('phone', 'Phone', 'text', { nullable: true }),
          field('status', 'Status', 'select', {
            required: true,
            options: ['active', 'blocked', 'archived'],
          }),
          field('created_at', 'Created', 'datetime', { editable: false }),
        ],
      },
    ],
  },
  content: {
    title: 'Content',
    description: 'Create and publish website pages, blog posts, FAQs, and testimonials.',
    tables: [
      {
        key: 'blog_posts',
        label: 'Blog posts',
        table: 'blog_posts',
        primaryKey: 'id',
        canCreate: true,
        canUpdate: true,
        canDelete: true,
        fields: [
          field('title', 'Title', 'text', { required: true }),
          field('slug', 'URL slug', 'text', { required: true }),
          field('excerpt', 'Excerpt', 'textarea', { nullable: true }),
          field('content', 'Content', 'textarea', { required: true, defaultValue: '' }),
          field('featured_image_url', 'Featured image', 'image', { nullable: true, altKey: 'featured_image_alt' }),
          field('featured_image_alt', 'Image alt text', 'text', { nullable: true }),
          field('seo_title', 'SEO title', 'text', { nullable: true }),
          field('seo_description', 'SEO description', 'textarea', { nullable: true }),
          field('status', 'Status', 'select', { required: true, defaultValue: 'draft', options: ['draft', 'scheduled', 'published', 'archived'] }),
          field('scheduled_at', 'Scheduled at', 'datetime', { nullable: true }),
          field('published_at', 'Published at', 'datetime', { nullable: true }),
        ],
      },
      {
        key: 'pages',
        label: 'Pages',
        table: 'pages',
        primaryKey: 'id',
        canCreate: true,
        canUpdate: true,
        canDelete: true,
        fields: [
          field('title', 'Title', 'text', { required: true }),
          field('slug', 'URL slug', 'text', { required: true }),
          field('status', 'Status', 'select', { required: true, defaultValue: 'draft', options: ['draft', 'published', 'archived'] }),
          field('seo_title', 'SEO title', 'text', { nullable: true }),
          field('seo_description', 'SEO description', 'textarea', { nullable: true }),
          field('published_at', 'Published at', 'datetime', { nullable: true }),
        ],
      },
      {
        key: 'page_sections',
        label: 'Page sections',
        table: 'page_sections',
        primaryKey: 'id',
        canCreate: true,
        canUpdate: true,
        canDelete: true,
        fields: [
          field('page_id', 'Page ID', 'text', { required: true }),
          field('section_type', 'Section type', 'text', { required: true }),
          field('content', 'Section content (JSON)', 'json', { required: true, defaultValue: '{}' }),
          field('sort_order', 'Display order', 'number', { required: true, defaultValue: 0 }),
        ],
      },
      {
        key: 'faqs',
        label: 'FAQs',
        table: 'faqs',
        primaryKey: 'id',
        canCreate: true,
        canUpdate: true,
        canDelete: true,
        fields: [
          field('question', 'Question', 'textarea', { required: true }),
          field('answer', 'Answer', 'textarea', { required: true }),
          field('sort_order', 'Display order', 'number', { required: true, defaultValue: 0 }),
          field('is_published', 'Published', 'boolean', { required: true, defaultValue: false }),
        ],
      },
      {
        key: 'testimonials',
        label: 'Testimonials',
        table: 'testimonials',
        primaryKey: 'id',
        canCreate: true,
        canUpdate: true,
        canDelete: true,
        fields: [
          field('customer_name', 'Customer name', 'text', { required: true }),
          field('quote', 'Quote', 'textarea', { required: true }),
          field('rating', 'Rating', 'number', { nullable: true }),
          field('is_featured', 'Featured', 'boolean', { required: true, defaultValue: false }),
          field('moderation_status', 'Moderation status', 'select', {
            required: true,
            defaultValue: 'pending',
            options: ['pending', 'approved', 'rejected'],
          }),
        ],
      },
    ],
  },
  settings: {
    title: 'Settings',
    description: 'Manage business details, service options, operating hours, social links, and site configuration.',
    tables: [
      {
        key: 'website_settings',
        label: 'Site settings',
        table: 'website_settings',
        primaryKey: 'key',
        canCreate: true,
        canUpdate: true,
        canDelete: true,
        fields: [
          field('key', 'Setting key', 'text', { required: true }),
          field('value', 'Setting value (JSON)', 'json', { required: true, defaultValue: '{}' }),
        ],
      },
      {
        key: 'services',
        label: 'Services',
        table: 'services',
        primaryKey: 'id',
        canCreate: true,
        canUpdate: true,
        canDelete: true,
        fields: [
          field('name', 'Name', 'text', { required: true }),
          field('description', 'Description', 'textarea', { nullable: true }),
          field('duration_minutes', 'Duration (minutes)', 'number', { required: true }),
          field('buffer_minutes', 'Buffer (minutes)', 'number', { required: true, defaultValue: 0 }),
          field('status', 'Status', 'select', {
            required: true,
            defaultValue: 'active',
            options: ['active', 'inactive'],
          }),
        ],
      },
      {
        key: 'business_hours',
        label: 'Business hours',
        table: 'business_hours',
        primaryKey: 'id',
        canCreate: true,
        canUpdate: true,
        canDelete: true,
        fields: [
          field('weekday', 'Weekday (0–6)', 'number', { required: true }),
          field('opens_at', 'Opens at', 'time', { required: true }),
          field('closes_at', 'Closes at', 'time', { required: true }),
          field('timezone', 'Timezone', 'text', { required: true, defaultValue: 'Africa/Nairobi' }),
          field('is_closed', 'Closed', 'boolean', { required: true, defaultValue: false }),
        ],
      },
      {
        key: 'contact_information',
        label: 'Contact information',
        table: 'contact_information',
        primaryKey: 'id',
        canCreate: true,
        canUpdate: true,
        canDelete: true,
        fields: [
          field('label', 'Label', 'text', { required: true }),
          field('email', 'Email', 'text', { nullable: true }),
          field('phone', 'Phone', 'text', { nullable: true }),
          field('address', 'Address (JSON)', 'json', { required: true, defaultValue: '{}' }),
          field('opening_hours', 'Opening hours (JSON)', 'json', { required: true, defaultValue: '{}' }),
          field('is_public', 'Public', 'boolean', { required: true, defaultValue: true }),
        ],
      },
      {
        key: 'social_links',
        label: 'Social links',
        table: 'social_links',
        primaryKey: 'id',
        canCreate: true,
        canUpdate: true,
        canDelete: true,
        fields: [
          field('platform', 'Platform', 'text', { required: true }),
          field('url', 'URL', 'text', { required: true }),
          field('sort_order', 'Display order', 'number', { required: true, defaultValue: 0 }),
          field('is_active', 'Active', 'boolean', { required: true, defaultValue: true }),
        ],
      },
    ],
  },
}

function toInputValue(fieldConfig: FieldConfig, value: unknown): string | boolean {
  if (fieldConfig.type === 'boolean') return value === true
  if (value === null || value === undefined) return ''
  if (fieldConfig.type === 'json') return JSON.stringify(value, null, 2)
  if (fieldConfig.type === 'datetime' && typeof value === 'string') {
    const date = new Date(value)
    if (!Number.isNaN(date.getTime())) {
      const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000)
      return local.toISOString().slice(0, 16)
    }
  }
  return String(value)
}

function initialValues(config: TableConfig, row?: RecordRow): Record<string, string | boolean> {
  return Object.fromEntries(config.fields.map((item) => [
    item.key,
    row
      ? toInputValue(item, row[item.key])
      : item.type === 'boolean'
        ? item.defaultValue === true
        : String(item.defaultValue ?? ''),
  ]))
}

function displayValue(value: unknown): string {
  if (value === null || value === undefined) return '—'
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}

function isRecordRow(value: unknown): value is RecordRow {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export default function AdminModule({ section }: { section: AdminSection }) {
  const moduleConfig = modules[section]
  const [selectedKey, setSelectedKey] = useState(moduleConfig.tables[0].key)
  const tableConfig = useMemo(
    () => moduleConfig.tables.find((item) => item.key === selectedKey) ?? moduleConfig.tables[0],
    [moduleConfig.tables, selectedKey],
  )
  const [rows, setRows] = useState<RecordRow[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploadingImage, setUploadingImage] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [editing, setEditing] = useState<RecordRow | null>(null)
  const [isCreating, setIsCreating] = useState(false)
  const [values, setValues] = useState<Record<string, string | boolean>>({})
  const [pendingImageUrls, setPendingImageUrls] = useState<string[]>([])

  const loadRows = useCallback(async () => {
    setLoading(true)
    setError('')
    const persistedFields = tableConfig.fields.filter((item) => !item.virtual)
    const columns = Array.from(new Set([tableConfig.primaryKey, ...persistedFields.map((item) => item.key)]))
    const { data, error: loadError } = await supabase
      .from(tableConfig.table)
      .select(columns.join(','))
      .limit(100)

    if (loadError) {
      console.error(`Admin ${tableConfig.table} load failed`, loadError)
      setError(`Could not load ${tableConfig.label.toLowerCase()}. Check that the admin database migration has been applied, then try again.`)
      setRows([])
    } else {
      const responseData: unknown = data
      let loadedRows = Array.isArray(responseData) ? responseData.filter(isRecordRow) : []

      if (tableConfig.table === 'products' && loadedRows.length > 0) {
        const productIds = loadedRows.flatMap((row) =>
          typeof row.id === 'string' ? [row.id] : [],
        )
        const { data: imageData, error: imageError } = await supabase
          .from('product_images')
          .select('product_id,url,alt_text')
          .eq('is_primary', true)
          .in('product_id', productIds)

        if (imageError) {
          console.error('Admin product images load failed', imageError)
          setError('Products loaded, but their images could not be loaded.')
        } else {
          const imageRows: unknown = imageData
          const imageByProduct = new Map(
            (Array.isArray(imageRows) ? imageRows.filter(isRecordRow) : [])
              .flatMap((image) =>
                typeof image.product_id === 'string'
                  ? [[image.product_id, image] as const]
                  : [],
              ),
          )
          loadedRows = loadedRows.map((row) => {
            const image = typeof row.id === 'string' ? imageByProduct.get(row.id) : undefined
            return {
              ...row,
              image_url: image?.url ?? null,
              image_alt_text: image?.alt_text ?? null,
            }
          })
        }
      }

      setRows(loadedRows)
    }
    setLoading(false)
  }, [tableConfig])

  useEffect(() => {
    void loadRows()
  }, [loadRows])

  async function discardPendingImages() {
    const pending = pendingImageUrls
    setPendingImageUrls([])
    const cleanupResults = await Promise.allSettled(pending.map(removeAdminImage))
    const failedCleanup = cleanupResults.filter((result) => result.status === 'rejected')
    if (failedCleanup.length) {
      console.error('Some unlinked image uploads could not be removed', failedCleanup)
      setError('An unused uploaded image could not be cleaned up. Please contact support if it remains in media storage.')
    }
  }

  function startCreate() {
    closeForm()
    setEditing(null)
    setIsCreating(true)
    setValues(initialValues(tableConfig))
    setError('')
    setNotice('')
  }

  function startEdit(row: RecordRow) {
    closeForm()
    setEditing(row)
    setIsCreating(false)
    setValues(initialValues(tableConfig, row))
    setError('')
    setNotice('')
  }

  function closeForm(discardUploads = true) {
    if (discardUploads && pendingImageUrls.length) void discardPendingImages()
    setEditing(null)
    setIsCreating(false)
    setValues({})
  }

  async function handleImageUpload(item: FieldConfig, file: File | undefined) {
    if (!file) return
    setUploadingImage(true)
    setError('')
    try {
      const folder = tableConfig.table === 'blog_posts' ? 'blogs' : 'products'
      const publicUrl = await uploadAdminImage(file, folder)
      setPendingImageUrls((current) => [...current, publicUrl])
      setValues((current) => {
        const nextValues = { ...current, [item.key]: publicUrl }
        const altKey = item.altKey
        if (altKey && !String(current[altKey] ?? '').trim()) {
          const title = current.title ?? current.name
          nextValues[altKey] = String(title ?? '')
        }
        return nextValues
      })
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'The image could not be uploaded.')
    } finally {
      setUploadingImage(false)
    }
  }

  async function savePrimaryProductImage(productId: string): Promise<string | null> {
    const imageUrl = String(values.image_url ?? '').trim()
    const altText = String(values.image_alt_text ?? '').trim() || null
    const { data, error: lookupError } = await supabase
      .from('product_images')
      .select('id,url')
      .eq('product_id', productId)
      .eq('is_primary', true)
      .maybeSingle()

    if (lookupError) throw new Error(`The product image could not be checked: ${lookupError.message}`)
    const imageRow: unknown = data
    const existing = isRecordRow(imageRow) ? imageRow : null
    const previousUrl = typeof existing?.url === 'string' ? existing.url : null

    if (imageUrl && existing && typeof existing.id === 'string') {
      const { error } = await supabase
        .from('product_images')
        .update({ url: imageUrl, alt_text: altText })
        .eq('id', existing.id)
      if (error) throw new Error(`The product image could not be updated: ${error.message}`)
    } else if (imageUrl) {
      const { error } = await supabase.from('product_images').insert({
        product_id: productId,
        url: imageUrl,
        alt_text: altText,
        sort_order: 0,
        is_primary: true,
      })
      if (error) throw new Error(`The product image could not be linked: ${error.message}`)
    } else if (existing && typeof existing.id === 'string') {
      const { error } = await supabase.from('product_images').delete().eq('id', existing.id)
      if (error) throw new Error(`The product image could not be removed: ${error.message}`)
    }

    return previousUrl
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setNotice('')

    const payload: Record<string, unknown> = {}
    let recordSaved = false
    try {
      for (const item of tableConfig.fields) {
        if (item.editable === false || item.virtual) continue
        const value = values[item.key]
        if (item.required && (value === '' || value === undefined)) {
          throw new Error(`${item.label} is required.`)
        }
        if (item.type === 'boolean') {
          payload[item.key] = value === true
        } else if (item.type === 'json') {
          const jsonText = String(value ?? '').trim()
          payload[item.key] = jsonText ? JSON.parse(jsonText) : item.nullable ? null : {}
        } else if (item.type === 'number') {
          const numberText = String(value ?? '').trim()
          if (numberText === '' && item.nullable) {
            payload[item.key] = null
          } else {
            const numberValue = Number(numberText)
            if (!Number.isFinite(numberValue)) throw new Error(`${item.label} must be a valid number.`)
            payload[item.key] = numberValue
          }
        } else if (item.type === 'datetime') {
          const dateText = String(value ?? '')
          payload[item.key] = dateText ? new Date(dateText).toISOString() : null
        } else {
          const text = String(value ?? '').trim()
          payload[item.key] = text === '' && item.nullable ? null : text || null
        }
      }

      if (tableConfig.table === 'blog_posts' && payload.status === 'published' && !payload.published_at) {
        payload.published_at = new Date().toISOString()
      }

      let savedRecordId = editing ? String(editing[tableConfig.primaryKey]) : ''
      if (editing) {
        const result = await supabase
          .from(tableConfig.table)
          .update(payload)
          .eq(tableConfig.primaryKey, savedRecordId)
          .select(tableConfig.primaryKey)
          .single()
        if (result.error) {
          console.error(`Admin ${tableConfig.table} save failed`, result.error)
          throw new Error(result.error.message)
        }
      } else {
        const result = await supabase
          .from(tableConfig.table)
          .insert(payload)
          .select(tableConfig.primaryKey)
          .single()
        if (result.error) {
          console.error(`Admin ${tableConfig.table} save failed`, result.error)
          throw new Error(result.error.message)
        }
        const insertedRow: unknown = result.data
        const insertedId = isRecordRow(insertedRow) ? insertedRow[tableConfig.primaryKey] : undefined
        if (typeof insertedId !== 'string') {
          throw new Error('The saved record ID could not be read.')
        }
        savedRecordId = insertedId
      }

      recordSaved = true
      if (!editing) {
        setEditing({
          ...payload,
          [tableConfig.primaryKey]: savedRecordId,
          image_url: values.image_url,
          image_alt_text: values.image_alt_text,
        })
        setIsCreating(false)
      }
      let previousImageUrl = ''
      if (tableConfig.table === 'products') {
        previousImageUrl = (await savePrimaryProductImage(savedRecordId)) ?? ''
      } else if (tableConfig.table === 'blog_posts') {
        const existingImageUrl = editing?.featured_image_url
        previousImageUrl = typeof existingImageUrl === 'string' ? existingImageUrl : ''
      }

      const imageField = tableConfig.fields.find((item) => item.type === 'image')
      const nextImageUrl = imageField ? String(values[imageField.key] ?? '').trim() : ''
      let cleanupWarning = ''
      if (previousImageUrl && previousImageUrl !== nextImageUrl) {
        try {
          await removeAdminImage(previousImageUrl)
        } catch (cleanupError) {
          console.error('Previous image cleanup failed after saving the record', cleanupError)
          cleanupWarning = ' The previous image file could not be cleaned up.'
        }
      }

      setPendingImageUrls([])
      closeForm(false)
      setNotice(`${tableConfig.label} saved.${cleanupWarning}`)
      await loadRows()
    } catch (saveError) {
      const detail = saveError instanceof Error ? saveError.message : 'The record could not be saved.'
      setError(
        recordSaved
          ? `The record was saved, but its image could not be linked: ${detail}`
          : `Could not save this ${tableConfig.label.toLowerCase()}: ${detail}`,
      )
    }
    setSaving(false)
  }

  async function handleDelete(row: RecordRow) {
    const key = String(row[tableConfig.primaryKey] ?? '')
    if (!window.confirm(`Permanently delete this ${tableConfig.label.toLowerCase().replace(/s$/, '')}?`)) return
    setError('')
    setNotice('')
    const imageToRemove =
      tableConfig.table === 'products'
        ? row.image_url
        : tableConfig.table === 'blog_posts'
          ? row.featured_image_url
          : null
    const { error: deleteError } = await supabase
      .from(tableConfig.table)
      .delete()
      .eq(tableConfig.primaryKey, key)
    if (deleteError) {
      console.error(`Admin ${tableConfig.table} delete failed`, deleteError)
      setError(`Could not delete this record: ${deleteError.message}`)
      return
    }
    if (typeof imageToRemove === 'string') {
      try {
        await removeAdminImage(imageToRemove)
      } catch (cleanupError) {
        console.error('Image cleanup failed after deleting the record', cleanupError)
        setNotice('Record deleted, but its image could not be cleaned up.')
        await loadRows()
        return
      }
    }
    setNotice('Record deleted.')
    await loadRows()
  }

  const editable = isCreating || (editing && tableConfig.canUpdate)
  const visibleFields = tableConfig.fields
  const showPrimaryKey = !visibleFields.some((item) => item.key === tableConfig.primaryKey)

  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-xl font-semibold text-slate-950">{moduleConfig.title} management</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">{moduleConfig.description}</p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label={`${moduleConfig.title} data tables`} className="flex flex-wrap gap-2">
          {moduleConfig.tables.map((item) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={selectedKey === item.key}
              onClick={() => {
                closeForm()
                setSelectedKey(item.key)
                setNotice('')
                setError('')
              }}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                selectedKey === item.key
                  ? 'bg-[#17182b] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => void loadRows()}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw aria-hidden="true" className="h-4 w-4" />
            Refresh
          </button>
          {tableConfig.canCreate && (
            <button
              type="button"
              onClick={startCreate}
              className="inline-flex items-center gap-2 rounded-lg bg-orange-600 px-3 py-2 text-sm font-semibold text-white hover:bg-orange-700"
            >
              <Plus aria-hidden="true" className="h-4 w-4" />
              Add {tableConfig.label.replace(/s$/, '')}
            </button>
          )}
        </div>
      </div>

      {error && (
        <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {notice && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{notice}</p>}

      {editable && (
        <form onSubmit={handleSave} className="rounded-2xl border border-orange-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex items-center justify-between gap-3">
            <h3 className="font-semibold text-slate-900">{isCreating ? `Add ${tableConfig.label.replace(/s$/, '')}` : `Edit ${tableConfig.label.replace(/s$/, '')}`}</h3>
            <button type="button" onClick={() => closeForm()} aria-label="Close form" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {visibleFields.map((item) => (
              <div key={item.key} className={`block text-sm font-medium text-slate-700 ${item.type === 'textarea' || item.type === 'json' || item.type === 'image' ? 'sm:col-span-2' : ''}`}>
                <label htmlFor={`${tableConfig.key}-${item.key}`}>
                  {item.label}{item.required && <span className="text-red-600"> *</span>}
                </label>
                {item.type === 'image' ? (
                  <div className="mt-2 space-y-3">
                    {typeof values[item.key] === 'string' && values[item.key] && (
                      <div className="relative aspect-video w-full max-w-xl overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
                        <Image
                          src={String(values[item.key])}
                          alt={String(item.altKey ? values[item.altKey] ?? '' : '')}
                          fill
                          sizes="(max-width: 640px) 100vw, 576px"
                          unoptimized
                          className="object-contain"
                        />
                      </div>
                    )}
                    <div className="flex flex-wrap items-center gap-3">
                      <label
                        htmlFor={`${tableConfig.key}-${item.key}`}
                        className="inline-flex cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                      >
                        {uploadingImage ? 'Uploading image…' : values[item.key] ? 'Replace image' : 'Choose image'}
                      </label>
                      <input
                        id={`${tableConfig.key}-${item.key}`}
                        type="file"
                        accept={ACCEPTED_IMAGE_TYPES.join(',')}
                        disabled={uploadingImage}
                        onChange={(event) => {
                          const file = event.currentTarget.files?.[0]
                          event.currentTarget.value = ''
                          void handleImageUpload(item, file)
                        }}
                        className="sr-only"
                      />
                      {values[item.key] && (
                        <button
                          type="button"
                          onClick={() => {
                            const imageUrl = String(values[item.key] ?? '')
                            setValues((current) => ({ ...current, [item.key]: '' }))
                            if (pendingImageUrls.includes(imageUrl)) {
                              setPendingImageUrls((current) => current.filter((url) => url !== imageUrl))
                              void removeAdminImage(imageUrl).catch((cleanupError) => {
                                console.error('Unused image cleanup failed', cleanupError)
                                setError('The removed image could not be cleaned up from storage.')
                              })
                            }
                          }}
                          className="rounded-lg px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
                        >
                          Remove image
                        </button>
                      )}
                    </div>
                    <p className="text-xs font-normal text-slate-500">JPG, PNG, WebP, or AVIF; up to {MAX_IMAGE_SIZE_BYTES / 1024 / 1024} MB.</p>
                  </div>
                ) : item.type === 'boolean' ? (
                  <span className="mt-2 flex items-center gap-2">
                    <input
                      id={`${tableConfig.key}-${item.key}`}
                      type="checkbox"
                      checked={values[item.key] === true}
                      onChange={(event) => setValues((current) => ({ ...current, [item.key]: event.target.checked }))}
                      className="h-4 w-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                    />
                    <span className="text-sm font-normal text-slate-600">{values[item.key] ? 'Yes' : 'No'}</span>
                  </span>
                ) : item.type === 'textarea' || item.type === 'json' ? (
                  <textarea
                    id={`${tableConfig.key}-${item.key}`}
                    value={String(values[item.key] ?? '')}
                    required={item.required}
                    rows={item.type === 'json' ? 5 : 3}
                    onChange={(event) => setValues((current) => ({ ...current, [item.key]: event.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-normal text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  />
                ) : item.type === 'select' ? (
                  <select
                    id={`${tableConfig.key}-${item.key}`}
                    value={String(values[item.key] ?? '')}
                    required={item.required}
                    onChange={(event) => setValues((current) => ({ ...current, [item.key]: event.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-normal text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                  >
                    <option value="">Select…</option>
                    {item.options?.map((option) => <option key={option} value={option}>{option}</option>)}
                  </select>
                ) : (
                  <input
                    id={`${tableConfig.key}-${item.key}`}
                    type={item.type === 'number' ? 'number' : item.type === 'datetime' ? 'datetime-local' : item.type}
                    value={String(values[item.key] ?? '')}
                    required={item.required}
                    step={item.type === 'number' ? 'any' : undefined}
                    readOnly={!isCreating && (item.key === tableConfig.primaryKey || item.editable === false)}
                    onChange={(event) => setValues((current) => ({ ...current, [item.key]: event.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-normal text-slate-900 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 read-only:bg-slate-100"
                  />
                )}
              </div>
            ))}
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <button type="button" onClick={() => closeForm()} className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
            <button type="submit" disabled={saving || uploadingImage} className="inline-flex items-center gap-2 rounded-lg bg-[#17182b] px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60">
              <Save aria-hidden="true" className="h-4 w-4" />
              {saving ? 'Saving…' : 'Save'}
            </button>
          </div>
        </form>
      )}

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {loading ? (
          <p role="status" className="p-8 text-sm text-slate-600">Loading {tableConfig.label.toLowerCase()}…</p>
        ) : rows.length === 0 ? (
          <div className="p-8 text-center">
            <p className="font-medium text-slate-800">No {tableConfig.label.toLowerCase()} yet</p>
            <p className="mt-1 text-sm text-slate-500">{tableConfig.canCreate ? 'Create the first record to get started.' : 'Records will appear here when they are created by customers.'}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  {showPrimaryKey && <th scope="col" className="px-4 py-3 font-semibold">{tableConfig.primaryKey}</th>}
                  {visibleFields.map((item) => <th scope="col" key={item.key} className="px-4 py-3 font-semibold">{item.label}</th>)}
                  {(tableConfig.canUpdate || tableConfig.canDelete) && <th scope="col" className="px-4 py-3 font-semibold">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr key={String(row[tableConfig.primaryKey])} className="align-top hover:bg-slate-50/70">
                    {showPrimaryKey && <td className="max-w-40 truncate px-4 py-3 font-mono text-xs text-slate-500" title={String(row[tableConfig.primaryKey])}>{String(row[tableConfig.primaryKey])}</td>}
                    {visibleFields.map((item) => (
                      <td key={item.key} className="max-w-56 truncate px-4 py-3 text-slate-700" title={displayValue(row[item.key])}>
                        {item.type === 'image' && typeof row[item.key] === 'string' ? (
                          <Image
                            src={row[item.key] as string}
                            alt={String(item.altKey ? row[item.altKey] ?? '' : '')}
                            width={96}
                            height={72}
                            unoptimized
                            className="h-16 w-24 rounded-md object-cover"
                          />
                        ) : (
                          displayValue(row[item.key])
                        )}
                      </td>
                    ))}
                    {(tableConfig.canUpdate || tableConfig.canDelete) && (
                      <td className="whitespace-nowrap px-4 py-3">
                        <div className="flex items-center gap-1">
                          {tableConfig.canUpdate && (
                            <button type="button" onClick={() => startEdit(row)} className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100">
                              <Pencil aria-hidden="true" className="h-3.5 w-3.5" /> Edit
                            </button>
                          )}
                          {tableConfig.canDelete && (
                            <button type="button" onClick={() => void handleDelete(row)} className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-red-700 hover:bg-red-50">
                              <Trash2 aria-hidden="true" className="h-3.5 w-3.5" /> Delete
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
          Showing up to 100 records. High-impact payment and customer records are protected from deletion.
        </div>
      </div>
    </section>
  )
}
