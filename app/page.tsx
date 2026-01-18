"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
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
  isfeatured: boolean
}

interface ApiResponse {
  total: number
  page: number
  page_size: number
  results: Article[]
}

const ITEMS_PER_PAGE = 12
const API_BASE_URL = "https://back.navas.ae/api/news"
const DOMAIN = "https://back.navas.ae"
const SITE_URL = "https://newsroom.navas.ae"

export default function Home() {
  const [articles, setArticles] = useState<Article[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)
  const [featuredArticles, setFeaturedArticles] = useState<Article[]>([])
  const [currentFeaturedIndex, setCurrentFeaturedIndex] = useState(0)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true)
      try {
        const response = await fetch(`${API_BASE_URL}?page=${currentPage}&page_size=${ITEMS_PER_PAGE}`)
        if (!response.ok) throw new Error(`API error: ${response.status}`)
        const data: ApiResponse = await response.json()
        setArticles(data.results)
        setTotalPages(Math.ceil(data.total / ITEMS_PER_PAGE))
        if (currentPage === 1) {
          const featured = data.results.filter((article) => article.isfeatured)
          setFeaturedArticles(featured)
        }
      } catch (error) {
        console.error("[v0] Failed to fetch articles:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchArticles()
  }, [currentPage])

  // Carousel auto-rotation effect
  useEffect(() => {
    if (featuredArticles.length === 0) return

    const interval = setInterval(() => {
      setFadeOut(true)
      setTimeout(() => {
        setCurrentFeaturedIndex((prev) => (prev + 1) % featuredArticles.length)
        setFadeOut(false)
      }, 500)
    }, 6000)

    return () => clearInterval(interval)
  }, [featuredArticles])

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/20">
        {/* Hero Section with Featured Articles Carousel */}
        {currentPage === 1 && featuredArticles.length > 0 && (
          <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-background border-b border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Content - with fade transition */}
                <div className={`space-y-6 order-2 md:order-1 transition-opacity duration-500 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
                  {/* <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    <span className="text-xs font-medium text-primary">Featured Story</span>
                  </div> */}
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                    {featuredArticles[currentFeaturedIndex].title}
                  </h1>
                  <div className="flex items-center space-x-4 text-sm text-muted">
                    <span className="flex items-center space-x-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span>{new Date(featuredArticles[currentFeaturedIndex].date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                      <span>{featuredArticles[currentFeaturedIndex].views.toLocaleString()} views</span>
                    </span>
                  </div>
                  <Link
                    href={`/${featuredArticles[currentFeaturedIndex].slug}`}
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/25 group"
                  >
                    <span>Read Full Story</span>
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>

                  {/* Carousel Indicators */}
                  {featuredArticles.length > 1 && (
                    <div className="flex items-center space-x-2 pt-4">
                      {featuredArticles.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => {
                            setFadeOut(true)
                            setTimeout(() => {
                              setCurrentFeaturedIndex(index)
                              setFadeOut(false)
                            }, 500)
                          }}
                          className={`h-2 rounded-full transition-all ${
                            currentFeaturedIndex === index
                              ? 'bg-primary w-8'
                              : 'bg-primary/30 w-2 hover:bg-primary/50'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Image - with fade transition */}
                <Link href={`/${featuredArticles[currentFeaturedIndex].slug}`} className="group order-1 md:order-2">
                  <div className={`relative overflow-hidden rounded-2xl shadow-2xl transition-opacity duration-500 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
                    {featuredArticles[currentFeaturedIndex].thumbnail && (
                      <img
                        src={`${DOMAIN}${featuredArticles[currentFeaturedIndex].thumbnail}`}
                        alt={featuredArticles[currentFeaturedIndex].title}
                        className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Link>
              </div>
            </div>
          </section>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Section Header */}
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Latest News</h2>
            <p className="text-muted text-lg">Stay updated with our most recent articles and insights</p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-muted/20 h-64 rounded-2xl mb-4" />
                  <div className="bg-muted/20 h-6 rounded-lg mb-2" />
                  <div className="bg-muted/20 h-4 rounded-lg w-2/3" />
                </div>
              ))}
            </div>
          ) : articles.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <p className="text-muted text-lg">No articles found.</p>
            </div>
          ) : (
            <>
              {/* News Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {articles.map((article, index) => (
                  <article
                    key={article.slug}
                    className="group flex flex-col overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <Link href={`/${article.slug}`} className="flex flex-col h-full">
                      {article.thumbnail && (
                        <div className="relative h-56 overflow-hidden bg-gradient-to-br from-primary/5 to-accent/5">
                          <img
                            src={`${DOMAIN}${article.thumbnail}`}
                            alt={article.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                          <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-foreground">
                            {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </div>
                        </div>
                      )}
                      
                      <div className="p-6 flex flex-col flex-1">
                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-3 leading-snug">
                          {article.title}
                        </h3>
                        
                        <div className="mt-auto pt-4 flex items-center justify-between text-sm text-muted border-t border-border/50">
                          <div className="flex items-center space-x-1">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            <span>{article.views.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center space-x-1 text-primary group-hover:translate-x-1 transition-transform">
                            <span className="font-medium">Read more</span>
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 flex-wrap pt-8">
                  <button
                    onClick={() => {
                      setCurrentPage((p) => Math.max(1, p - 1))
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    disabled={currentPage === 1}
                    className="flex items-center space-x-2 px-5 py-2.5 border border-border rounded-lg hover:bg-primary hover:text-primary-foreground hover:border-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-foreground transition-all font-medium"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    <span>Previous</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {Array.from({ length: Math.min(totalPages, 7) }, (_, i) => {
                      const start = Math.max(1, Math.min(currentPage - 3, totalPages - 6))
                      return start + i
                    }).map((page) => (
                      <button
                        key={page}
                        onClick={() => {
                          setCurrentPage(page)
                          window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                        className={`w-11 h-11 rounded-lg text-sm font-semibold transition-all ${
                          currentPage === page
                            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25 scale-110"
                            : "border border-border hover:bg-primary/10 hover:border-primary/50 hover:text-primary"
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    disabled={currentPage === totalPages}
                    className="flex items-center space-x-2 px-5 py-2.5 border border-border rounded-lg hover:bg-primary hover:text-primary-foreground hover:border-primary disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-foreground transition-all font-medium"
                  >
                    <span>Next</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
