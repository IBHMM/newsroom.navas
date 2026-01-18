import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

const siteUrl = "https://newsroom.navas.ae"
const siteName = "Navas Newsroom"
const siteDescription = "Stay updated with the latest news, insights, and stories from Navas. Your trusted source for breaking news and in-depth reporting."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Navas Newsroom - Latest News & Articles",
    template: "%s | Navas Newsroom",
  },
  description: siteDescription,
  keywords: [
    "news",
    "articles",
    "navas",
    "newsroom",
    "breaking news",
    "latest stories",
    "journalism",
  ],
  authors: [{ name: "Navas Newsroom", url: "https://navas.ae" }],
  creator: "Navas Newsroom",
  publisher: "Navas Newsroom",
  generator: "Next.js",
  applicationName: siteName,
  referrer: "origin-when-cross-origin",
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "any",
      },
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: siteName,
    title: "Navas Newsroom - Latest News & Articles",
    description: siteDescription,
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: siteName,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@NavasNewsroom",
    creator: "@NavasNewsroom",
    title: "Navas Newsroom - Latest News & Articles",
    description: siteDescription,
    images: [`${siteUrl}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
    languages: {
      "en-US": `${siteUrl}/en`,
      "en": siteUrl,
    },
  },
  verification: {
    google: "your-google-site-verification-code",
    yandex: "your-yandex-verification-code",
  },
  appLinks: {
    ios: {
      app_store_id: "your-app-id",
      app_arguments: siteUrl,
    },
  },
}

export const viewport = {
  themeColor: "#ffffff",
  userScalable: false,
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: "Navas Newsroom",
    url: "https://newsroom.navas.ae",
    logo: "https://newsroom.navas.ae/navas_logo.png",
    sameAs: [
      "https://navas.ae",
      "https://www.facebook.com/navas",
      "https://www.twitter.com/navas",
      "https://www.linkedin.com/company/navas",
    ],
    description: "Your trusted source for the latest news, insights, and stories that matter.",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      url: "https://navas.ae",
    },
  }

  return (
    <html lang="en">
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        
        {/* Additional Meta Tags */}
        <meta name="theme-color" content="#ffffff" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="Navas Newsroom" />
        
        {/* DNS Prefetch & Preconnect */}
        <link rel="dns-prefetch" href="https://back.navas.ae" />
        <link rel="preconnect" href="https://back.navas.ae" />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
