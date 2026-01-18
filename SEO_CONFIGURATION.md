# SEO Configuration Guide

This document outlines the complete SEO implementation for Navas Newsroom.

## Files Overview

### 1. **public/robots.txt**
- Instructs search engines which pages to crawl
- Allows all robots except disallows API and admin paths
- References the sitemap location
- Sets crawl-delay for optimal performance

### 2. **app/sitemap.ts**
- Dynamically generates XML sitemap for all articles
- Includes home page and all article pages
- Uses ISR (Incremental Static Regeneration) - revalidates every 1 hour
- Properly formatted with `lastModified`, `changeFrequency`, and `priority`

### 3. **app/manifest.ts**
- Web App Manifest for PWA support
- Defines app name, description, icons, and display mode
- Improves mobile search appearance
- Auto-generates `/manifest.json`

### 4. **app/layout.tsx (Root Layout)**
Enhanced with:
- **Comprehensive Metadata**: title templates, descriptions, keywords
- **Open Graph Tags**: for social media previews
- **Twitter Card Tags**: optimized for Twitter/X sharing
- **Robots Meta Tags**: index/follow configuration for Google and Bing
- **JSON-LD Schema**: NewsMediaOrganization structured data
- **Verification Tags**: placeholders for Google Search Console and Yandex
- **DNS Prefetch**: performance optimization for API calls
- **Viewport Settings**: proper mobile optimization

### 5. **app/[slug]/page.tsx (Article Page)**
Enhanced with:
- **Dynamic Metadata Generation**: unique title, description per article
- **OpenGraph Article Tags**: 
  - `article:published_time`
  - `article:modified_time`
  - `article:author`
  - `article:section`
- **Rich Metadata**: images, keywords, category
- **JSON-LD NewsArticle Schema**: structured data for article content
- **Canonical URLs**: prevents duplicate content issues
- **Static Generation**: articles are pre-rendered at build time using `generateStaticParams()`

## SEO Features Implemented

✅ **Technical SEO**
- Server-side rendering (no client-side hydration issues)
- Static generation with ISR for fast loading
- Proper head tags and metadata
- Mobile-responsive design
- Clean URL structure

✅ **On-Page SEO**
- Unique titles and descriptions per article
- Semantic HTML structure
- Proper heading hierarchy
- Image alt text
- Internal linking

✅ **Structured Data**
- NewsMediaOrganization schema at site level
- NewsArticle schema for each article
- Proper JSON-LD formatting

✅ **Social Media Optimization**
- Open Graph tags for Facebook, Pinterest, etc.
- Twitter Card tags for Twitter/X
- Rich preview images
- Article metadata

✅ **Search Engine Optimization**
- Sitemap generation and submission
- Robots.txt configuration
- Canonical URLs
- Proper indexing signals

✅ **Performance**
- ISR (Incremental Static Regeneration)
- DNS prefetch for external APIs
- Preconnect to backend
- Optimized image handling

## Configuration Needed

### 1. **Update Verification Codes**
In `app/layout.tsx`, replace placeholder verification codes:
```typescript
verification: {
  google: "your-google-site-verification-code",
  yandex: "your-yandex-verification-code",
}
```

### 2. **Create OG Image**
Create or add `/public/og-image.png` (1200x630px recommended)
- Used for social media previews
- Default image for all pages

### 3. **Submit to Search Engines**
1. Google Search Console:
   - Submit sitemap: `https://newsroom.navas.ae/sitemap.xml`
   - Verify domain ownership
   - Monitor crawl stats

2. Bing Webmaster Tools:
   - Submit sitemap
   - Add site
   - Monitor search performance

3. Yandex Webmaster:
   - Add site
   - Submit sitemap

### 4. **Update Social Media Links**
In `app/layout.tsx`, update social media URLs:
```typescript
sameAs: [
  "https://navas.ae",
  "https://www.facebook.com/navas",
  "https://www.twitter.com/navas",
  "https://www.linkedin.com/company/navas",
]
```

### 5. **Update Contact Information**
In `app/layout.tsx`, update contact details:
```typescript
contactPoint: {
  "@type": "ContactPoint",
  contactType: "Customer Service",
  url: "https://navas.ae",
}
```

## Testing & Monitoring

### Test Tools
1. **Google Rich Results Test**: https://search.google.com/test/rich-results
   - Validates Schema markup
   - Shows any errors in structured data

2. **Lighthouse SEO Audit**: 
   - Run in Chrome DevTools
   - Check performance, accessibility, SEO

3. **Mobile-Friendly Test**: https://search.google.com/mobile-friendly
   - Verify mobile responsiveness

4. **Open Graph Debugger**: https://developers.facebook.com/tools/debug/
   - Check OG tag preview

### Monitoring
- Google Search Console: track impressions, clicks, CTR
- Monitor Core Web Vitals
- Track rankings in Google Search Console
- Monitor crawl errors and coverage

## XML Sitemap Format
The sitemap is automatically generated at `/sitemap.xml` with:
- Homepage (priority: 1.0, daily)
- All articles (priority: 0.8, weekly)
- Last modification dates
- Change frequencies

## Robots.txt Rules
- ✅ All robots allowed to crawl content
- ❌ API endpoints disallowed
- ❌ Admin paths disallowed
- ✅ Optimized crawl delay for Googlebot and Bingbot

## Performance Impact
- ISR ensures articles update without full rebuild
- Static generation means instant first load
- Proper caching headers
- Minimal server load

## Next Steps
1. Replace verification codes
2. Create OG image
3. Submit sitemap to search engines
4. Monitor Google Search Console
5. Test rich snippets
6. Track SEO metrics
