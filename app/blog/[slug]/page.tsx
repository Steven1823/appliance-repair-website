import { getBlogPost, getRelatedPosts, getAllBlogSlugs } from '@/lib/blog-data'
import BlogPostContent from '@/components/BlogPostContent'
import { Metadata } from 'next'
import { getPublishedBlogPostBySlug } from '@/lib/supabase/blog'

export const dynamicParams = true

async function loadBlogPost(slug: string) {
  try {
    const managedPost = await getPublishedBlogPostBySlug(slug)
    if (managedPost) return managedPost
  } catch (error) {
    console.error('Managed blog post lookup failed; checking static articles', error)
  }

  return getBlogPost(slug) ?? null
}

// Generate static params for all blog posts at build time
export function generateStaticParams() {
  const slugs = getAllBlogSlugs()
  return slugs.map((slug) => ({ slug }))
}

// Generate metadata for each blog post
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await loadBlogPost(slug)
  
  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }
  
  const description = post.metaDescription ?? post.excerpt
  const title = post.metaTitle ?? post.title
  const image = post.image.startsWith('http') ? post.image : `https://applicare.co.ke${post.image}`
  const publishedTime =
    post.htmlContent === false || /^\d{4}-\d{2}-\d{2}$/.test(post.date) ? post.date : undefined

  return {
    title,
    description,
    keywords: post.keywords,
    alternates: {
      canonical: `https://applicare.co.ke/blog/${post.slug}`,
    },
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime,
      authors: [post.author],
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  }
}

interface PageProps {
  params: Promise<{ slug: string }>
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await loadBlogPost(slug)
  const relatedPosts = post && post.htmlContent !== false ? getRelatedPosts(post.category, post.id) : []
  const isSolarArticle = post?.slug === 'solar-installation-in-kenya-2026'
  const articleSchema = isSolarArticle && post
    ? {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.metaDescription ?? post.excerpt,
        image: `https://applicare.co.ke${post.image}`,
        author: { '@type': 'Organization', name: post.author },
        publisher: { '@type': 'Organization', name: 'Applicare' },
        dateModified: post.date,
        articleSection: post.category,
        inLanguage: 'en-KE',
        mainEntityOfPage: `https://applicare.co.ke/blog/${post.slug}`,
      }
    : null
  const breadcrumbSchema = isSolarArticle && post
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://applicare.co.ke/' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://applicare.co.ke/blog' },
          { '@type': 'ListItem', position: 3, name: post.title, item: `https://applicare.co.ke/blog/${post.slug}` },
        ],
      }
    : null

  return (
    <>
      {articleSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }}
        />
      )}
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
        />
      )}
      <BlogPostContent post={post || null} relatedPosts={relatedPosts} />
    </>
  )
}
