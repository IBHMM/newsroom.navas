import { MetadataRoute } from 'next'

const API_BASE_URL = "https://back.navas.ae/api/news"
const DOMAIN = "https://newsroom.navas.ae"

async function getAllArticles() {
  try {
    const response = await fetch(`${API_BASE_URL}?page_size=1000`, {
      next: { revalidate: 3600 },
    })
    if (!response.ok) return []
    const data: { results: { slug: string; updated_at: string }[] } = await response.json()
    return data.results
  } catch (error) {
    console.error('[Sitemap] Failed to fetch articles:', error)
    return []
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getAllArticles()

  const articleUrls: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${DOMAIN}/${article.slug}`,
    lastModified: new Date(article.updated_at),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: DOMAIN,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
  ]

  return [...staticPages, ...articleUrls]
}
