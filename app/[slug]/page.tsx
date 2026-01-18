import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { notFound } from "next/navigation"
import type { Metadata } from "next"

interface Article {
  id: number
  title: string
  content: string
  date: string
  views: number
  thumbnail: string
  slug: string
  created_at: string
  updated_at: string
}

const DOMAIN = "https://back.navas.ae"
const API_BASE_URL = "https://back.navas.ae/api/news"

async function getArticle(slug: string): Promise<Article | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/${slug}`, {
      next: { revalidate: 3600 }, // Revalidate every hour for ISR
    })
    if (!response.ok) return null
    return response.json()
  } catch (error) {
    console.error("[News] Failed to fetch article:", error)
    return null
  }
}

async function getAllArticleSlugs(): Promise<string[]> {
  try {
    const response = await fetch(`${API_BASE_URL}?page_size=1000`, {
      next: { revalidate: 3600 },
    })
    if (!response.ok) return []
    const data: { results: Article[] } = await response.json()
    return data.results.map((article) => article.slug)
  } catch (error) {
    console.error("[News] Failed to fetch article slugs:", error)
    return []
  }
}

// Generate metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticle(slug)

  if (!article) {
    return {
      title: "Article Not Found - Navas Newsroom",
      description: "The news article you're looking for doesn't exist.",
    }
  }

  const plainTextContent = article.content.replace(/<[^>]*>/g, "").substring(0, 160)
  const articleUrl = `https://newsroom.navas.ae/${article.slug}`
  const thumbnailUrl = article.thumbnail ? `${DOMAIN}${article.thumbnail}` : undefined
  const publishedDate = new Date(article.created_at).toISOString()
  const modifiedDate = new Date(article.updated_at).toISOString()

  return {
    title: article.title,
    description: plainTextContent || article.title,
    keywords: ["news", "articles", "navas newsroom", article.title],
    authors: [{ name: "Navas Newsroom" }],
    creator: "Navas Newsroom",
    publisher: "Navas Newsroom",
    category: "News",
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "article",
      url: articleUrl,
      title: article.title,
      description: plainTextContent,
      siteName: "Navas Newsroom",
      locale: "en_US",
      publishedTime: publishedDate,
      modifiedTime: modifiedDate,
      authors: ["https://navas.ae"],
      images: thumbnailUrl
        ? [
            {
              url: thumbnailUrl,
              width: 1200,
              height: 630,
              alt: article.title,
              type: "image/jpeg",
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: plainTextContent,
      creator: "@NavasNewsroom",
      images: thumbnailUrl ? [thumbnailUrl] : [],
    },
    alternates: {
      canonical: articleUrl,
    },
    other: {
      "article:published_time": publishedDate,
      "article:modified_time": modifiedDate,
      "article:author": "Navas Newsroom",
      "article:section": "News",
    },
  }
}

// Generate static params for better performance
export async function generateStaticParams() {
  const slugs = await getAllArticleSlugs()
  return slugs.map((slug) => ({
    slug,
  }))
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = await getArticle(slug)

  if (!article) {
    notFound()
  }

  const articleUrl = `https://newsroom.navas.ae/${article.slug}`
  const thumbnailUrl = article.thumbnail ? `${DOMAIN}${article.thumbnail}` : ""
  const plainText = article.content.replace(/<[^>]*>/g, "").substring(0, 160)

  // JSON-LD Schema for Article
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: plainText,
    image: thumbnailUrl ? [thumbnailUrl] : [],
    datePublished: article.created_at,
    dateModified: article.updated_at,
    author: {
      "@type": "Organization",
      name: "Navas Newsroom",
      url: "https://newsroom.navas.ae",
      logo: {
        "@type": "ImageObject",
        url: "https://newsroom.navas.ae/navas_logo.png",
      },
    },
    publisher: {
      "@type": "Organization",
      name: "Navas Newsroom",
      logo: {
        "@type": "ImageObject",
        url: "https://newsroom.navas.ae/navas_logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    articleBody: article.content,
  }

  return (
    <>
      <Header />
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        suppressHydrationWarning
      />
      <main className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/10">
        {/* News Header */}
        <div className="relative bg-gradient-to-br from-primary/5 via-accent/5 to-background border-b border-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
            {/* Breadcrumb */}
            <Link
              href="/"
              className="inline-flex items-center space-x-2 text-sm font-medium text-muted hover:text-primary transition-colors mb-8 group"
            >
              <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Back to News</span>
            </Link>

            {/* News Header */}
            <div className="space-y-6">
              <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                {article.title}
              </h1>
              
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 text-sm sm:text-base text-muted">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="font-medium">{new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  <span className="font-medium">{article.views.toLocaleString()} views</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* News Content */}
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {article.thumbnail && (
            <div className="relative overflow-hidden rounded-2xl shadow-2xl mb-12 -mt-24 border border-border bg-card">
              <img
                src={`${DOMAIN}${article.thumbnail}`}
                alt={article.title}
                className="w-full h-[200px] sm:h-[300px] md:h-[400px] lg:h-[500px] object-cover"
              />
            </div>
          )}

          {/* News Body */}
          <div className="prose max-w-none text-sm sm:text-base">
            <div
              className="text-foreground/90 space-y-4 sm:space-y-6 leading-relaxed [&>h1]:text-lg sm:[&>h1]:text-3xl [&>h1]:font-bold [&>h1]:text-foreground [&>h1]:mb-3 sm:[&>h1]:mb-4 [&>h1]:mt-4 sm:[&>h1]:mt-8 [&>h2]:text-base sm:[&>h2]:text-2xl [&>h2]:font-bold [&>h2]:text-foreground [&>h2]:mb-2 sm:[&>h2]:mb-3 [&>h2]:mt-3 sm:[&>h2]:mt-6 [&>h3]:text-sm sm:[&>h3]:text-xl [&>h3]:font-semibold [&>h3]:text-foreground [&>h3]:mb-2 [&>h3]:mt-2 sm:[&>h3]:mt-4 [&>p]:mb-3 sm:[&>p]:mb-4 [&>ul]:list-disc [&>ul]:pl-4 sm:[&>ul]:pl-6 [&>ul]:mb-3 sm:[&>ul]:mb-4 [&>ol]:list-decimal [&>ol]:pl-4 sm:[&>ol]:pl-6 [&>ol]:mb-3 sm:[&>ol]:mb-4 [&>blockquote]:border-l-4 [&>blockquote]:border-primary [&>blockquote]:pl-3 sm:[&>blockquote]:pl-4 [&>blockquote]:italic [&>blockquote]:text-muted [&>a]:text-primary [&>a]:underline [&>a]:hover:text-primary/80"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </div>

          {/* News Footer */}
          <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-border">
            <Link
              href="/"
              className="inline-flex items-center space-x-2 px-4 sm:px-5 py-2.5 border border-border rounded-lg hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all font-medium text-sm sm:text-base group"
            >
              <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>More News</span>
            </Link>
          </div>
        </article>
      <Footer />
      </main>
    </>
  )
}
