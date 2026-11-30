import type { Metadata } from 'next'
import { mediaUrl, siteUrl } from './payload'

type SeoLike = { title?: string | null; description?: string | null; image?: unknown; noindex?: boolean | null } | null | undefined

export function buildMeta(opts: { title: string; description?: string | null; path: string; seo?: SeoLike; image?: unknown }): Metadata {
  const title = opts.seo?.title || opts.title
  const description = (opts.seo?.description || opts.description || '').slice(0, 170) || undefined
  const img = mediaUrl(opts.seo?.image, 'large') || mediaUrl(opts.image, 'large')
  const url = siteUrl + opts.path
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: opts.seo?.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      locale: 'tr_TR',
      siteName: 'Turkish Acoustic',
      images: img ? [{ url: img.startsWith('http') ? img : siteUrl + img }] : undefined,
    },
  }
}
