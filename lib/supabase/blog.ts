import { createClient } from '@supabase/supabase-js'
import type { BlogPost } from '@/lib/blog-data'

type BlogPostRow = Record<string, unknown>

let publicBlogClient: ReturnType<typeof createClient> | null = null

function getPublicBlogClient() {
  if (publicBlogClient) return publicBlogClient

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  if (!supabaseUrl || !publishableKey) {
    throw new Error('Supabase public configuration is missing.')
  }

  publicBlogClient = createClient(supabaseUrl, publishableKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  })
  return publicBlogClient
}

function isRecord(value: unknown): value is BlogPostRow {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function parseBlogPost(value: unknown): BlogPost | null {
  if (!isRecord(value)) return null

  const { id, title, slug, content } = value
  if (
    typeof id !== 'string' ||
    typeof title !== 'string' ||
    typeof slug !== 'string' ||
    typeof content !== 'string'
  ) {
    return null
  }

  const publishedAt = typeof value.published_at === 'string' ? value.published_at : null
  const createdAt = typeof value.created_at === 'string' ? value.created_at : new Date().toISOString()
  const excerpt =
    typeof value.excerpt === 'string' && value.excerpt.trim()
      ? value.excerpt
      : content.replace(/\s+/g, ' ').trim().slice(0, 180)
  const image = typeof value.featured_image_url === 'string' ? value.featured_image_url : '/logo2.png'
  const imageAlt = typeof value.featured_image_alt === 'string' ? value.featured_image_alt : title
  const wordCount = content.trim().split(/\s+/).filter(Boolean).length

  return {
    id,
    slug,
    title,
    excerpt,
    image,
    imageAlt,
    category: 'Applicare Updates',
    author: 'Applicare Team',
    date: publishedAt ?? createdAt,
    readTime: `${Math.max(1, Math.ceil(wordCount / 200))} min read`,
    content,
    htmlContent: false,
    metaTitle: typeof value.seo_title === 'string' ? value.seo_title : title,
    metaDescription: typeof value.seo_description === 'string' ? value.seo_description : excerpt,
    keywords: [],
  }
}

export async function listPublishedBlogPosts(): Promise<BlogPost[]> {
  const { data, error } = await getPublicBlogClient()
    .from('blog_posts')
    .select('id,title,slug,excerpt,content,featured_image_url,featured_image_alt,seo_title,seo_description,published_at,created_at')
    .eq('status', 'published')
    .lte('published_at', new Date().toISOString())
    .order('published_at', { ascending: false })
    .limit(100)

  if (error) {
    console.error('Supabase published blog query failed', error)
    throw new Error('New blog posts could not be loaded.')
  }

  const responseData: unknown = data
  return Array.isArray(responseData)
    ? responseData.flatMap((row) => {
        const post = parseBlogPost(row)
        return post ? [post] : []
      })
    : []
}

export async function getPublishedBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const { data, error } = await getPublicBlogClient()
    .from('blog_posts')
    .select('id,title,slug,excerpt,content,featured_image_url,featured_image_alt,seo_title,seo_description,published_at,created_at')
    .eq('slug', slug)
    .eq('status', 'published')
    .lte('published_at', new Date().toISOString())
    .maybeSingle()

  if (error) {
    console.error('Supabase blog detail query failed', error)
    throw new Error('The blog post could not be loaded.')
  }

  return parseBlogPost(data)
}
