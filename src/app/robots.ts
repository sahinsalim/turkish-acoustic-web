import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/payload'

export default function robots(): MetadataRoute.Robots {
  const isProd = process.env.SITE_ENV === 'production'
  return {
    // Canlıya alınana kadar (test sunucusu dahil) arama motorlarına kapalı.
    rules: isProd ? [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/teklif'] }] : [{ userAgent: '*', disallow: '/' }],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
