"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { use, useEffect, useState } from "react"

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

export default function NewsPage({ params }: { params: Promise<{ slug: string }> }) {
  const [article, setArticle] = useState<Article | null>(null)
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)
  const { slug } = use(params)

  const shareNews = (platform: 'facebook' | 'twitter' | 'linkedin') => {
    if (!article) return
    
    const url = typeof window !== 'undefined' ? window.location.href : ''
    const title = article.title
    const description = article.content.replace(/<[^>]*>/g, '').substring(0, 160)
    const encodedUrl = encodeURIComponent(url)
    const encodedTitle = encodeURIComponent(title)
    const encodedDescription = encodeURIComponent(description)
    
    let shareLink = ''
    
    switch(platform) {
      case 'facebook':
        shareLink = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedTitle}`
        break
      case 'twitter':
        shareLink = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}&via=NavasNewsroom`
        break
      case 'linkedin':
        shareLink = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`
        break
    }
    
    if (shareLink) {
      window.open(shareLink, '_blank', 'width=600,height=400')
    }
  }

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const response = await fetch(`${DOMAIN}/api/news/${slug}`)
        if (!response.ok) throw new Error("News not found")
        const data = await response.json()
        setArticle(data)
        // Smooth scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } catch (err) {
        console.error("[v0] Failed to fetch article:", err)
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    fetchArticle()
  }, [slug])

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-muted font-medium">Loading news...</p>
          </div>
        </div>
      </>
    )
  }

  if (error || !article) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-background flex flex-col items-center justify-center gap-6 px-4">
          <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-destructive" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div className="text-center space-y-2">
                <h1 className="text-2xl font-bold text-foreground">News Not Found</h1>
                <p className="text-muted">The news you're looking for doesn't exist or has been removed.</p>
          </div>
          <Link
            href="/"
            className="inline-flex items-center space-x-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all group"
          >
            <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span>Back to News</span>
          </Link>
        </div>
      </>
    )
  }

  return (
    <>
      <Header />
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
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0">
              <Link
                href="/"
                className="inline-flex items-center space-x-2 px-4 sm:px-5 py-2.5 border border-border rounded-lg hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all font-medium text-sm sm:text-base group"
              >
                <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span>More News</span>
              </Link>
              
              <div className="flex items-center space-x-2 sm:space-x-3">
                <span className="text-sm text-muted">Share:</span>
                <button onClick={() => shareNews('facebook')} title="Share on Facebook" className="w-10 h-10 rounded-lg border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all flex items-center justify-center cursor-pointer">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </button>
                <button onClick={() => shareNews('twitter')} title="Share on Twitter" className="w-10 h-10 rounded-lg border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all flex items-center justify-center cursor-pointer">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </button>
                <button onClick={() => shareNews('linkedin')} title="Share on LinkedIn" className="w-10 h-10 rounded-lg border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all flex items-center justify-center cursor-pointer">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </article>
      <Footer />
      </main>
    </>
  )
}
