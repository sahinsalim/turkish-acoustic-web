import 'server-only'
import { getPayload } from 'payload'
import config from '@payload-config'
import { cache } from 'react'
import type { Category, Product, SiteSetting, Homepage, Media } from '@/payload-types'

export const payload = () => getPayload({ config })

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

export const getSettings = cache(async (): Promise<SiteSetting> => {
  const p = await payload()
  return p.findGlobal({ slug: 'site-settings', depth: 1 })
})

export const getHomepage = cache(async (): Promise<Homepage> => {
  const p = await payload()
  return p.findGlobal({ slug: 'homepage', depth: 2 })
})

/** Tüm kategoriler, sıralı. Menü, breadcrumb ve URL üretimi için tek sorgu. */
export const getAllCategories = cache(async (): Promise<Category[]> => {
  const p = await payload()
  const res = await p.find({ collection: 'categories', limit: 500, depth: 1, sort: 'order', pagination: false })
  return res.docs
})

export function idOf(v: unknown): number | string | undefined {
  if (v == null) return undefined
  if (typeof v === 'object' && 'id' in (v as object)) return (v as { id: number | string }).id
  return v as number | string
}

/** Kategori zinciri: kökten bu kategoriye kadar. */
export function categoryChain(cat: Category, all: Category[]): Category[] {
  const byId = new Map(all.map((c) => [c.id, c]))
  const chain: Category[] = []
  let cur: Category | undefined = cat
  const seen = new Set<number | string>()
  while (cur && !seen.has(cur.id)) {
    seen.add(cur.id)
    chain.unshift(cur)
    const pid = idOf(cur.parent)
    cur = pid != null ? byId.get(pid as number) : undefined
  }
  return chain
}

export function categoryPath(cat: Category, all: Category[]): string {
  return '/urunler/' + categoryChain(cat, all).map((c) => c.slug).join('/')
}

export function productPath(p: Pick<Product, 'slug'>): string {
  return `/urun/${p.slug}`
}

export function mediaUrl(m: unknown, size?: 'thumb' | 'card' | 'large'): string | null {
  if (!m || typeof m !== 'object') return null
  const media = m as Media
  const sized = size ? media.sizes?.[size]?.url : null
  return sized || media.url || null
}

export function firstImage(images: unknown): Media | null {
  if (!Array.isArray(images)) return null
  const f = images.find((i) => i && typeof i === 'object')
  return (f as Media) || null
}

export function waLink(number: string | null | undefined, text: string): string {
  const n = (number || '').replace(/\D/g, '')
  return `https://wa.me/${n}?text=${encodeURIComponent(text)}`
}
