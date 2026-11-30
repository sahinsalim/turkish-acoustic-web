/**
 * Eski sitelerden ürün verisi ve görsellerini yeni veritabanına aktarır.
 * İnternet erişimi olan bir bilgisayarda (ör. Mac) çalıştırılır:
 *
 *   pnpm import:legacy                 -> aktarır (görseller dahil)
 *   IMPORT_DRY=1 pnpm import:legacy    -> sadece rapor, veritabanına yazmaz
 *   IMPORT_IMAGES=0 pnpm import:legacy -> görselleri indirmeden aktarır
 *
 * Kaynaklar:
 *   - soundakustik.com         WooCommerce Store API  (/wp-json/wc/store/v1/products)
 *   - turkishacoustic.com.tr   WordPress REST API     (/wp-json/wp/v2/posts, /pages)
 *   - turkishacoustic.com      WordPress REST API     (sadece adresler: 301 haritası için)
 *
 * Eşleştirme: eski ürün adı, seed’deki ürün aileleriyle kelime benzerliğine göre eşlenir.
 * Eşleşen ürüne açıklama, görsel ve eski adres eklenir (mevcut alanların üzerine yazmaz).
 * Eşleşmeyenler “Aktarılan ürünler (incelenecek)” kategorisine TASLAK olarak eklenir.
 * Her eski adres için Yönlendirmeler tablosuna 301 kaydı oluşturulur.
 * Sonunda .import-cache/import-report.csv dosyasına bir rapor yazılır.
 */
import fs from 'node:fs'
import path from 'node:path'
import { getPayload, type Payload } from 'payload'
import config from '@payload-config'
import { slugify } from '../lib/slugify'
import { richText } from './lexical'
import type { Product } from '../payload-types'

const DRY = process.env.IMPORT_DRY === '1'
const IMAGES = process.env.IMPORT_IMAGES !== '0'
const MAX_IMAGES = Number(process.env.IMPORT_MAX_IMAGES || 6)
const CACHE = path.resolve(process.cwd(), '.import-cache')
const SOURCES = {
  sound: process.env.IMPORT_SOUND_URL || 'https://www.soundakustik.com',
  tr: process.env.IMPORT_TR_URL || 'https://turkishacoustic.com.tr',
  en: process.env.IMPORT_EN_URL || 'https://www.turkishacoustic.com',
}
const UA = 'Mozilla/5.0 (compatible; TA-site-migration/1.0)'

type Legacy = { source: 'sound' | 'tr' | 'en'; title: string; url: string; html: string; summary?: string; images: { src: string; alt?: string }[]; categories: string[] }

// ---------- yardımcılar ----------
async function getJson<T>(url: string): Promise<{ data: T; totalPages: number } | null> {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } })
    if (!res.ok) { console.warn(`  ! ${res.status} ${url}`); return null }
    return { data: (await res.json()) as T, totalPages: Number(res.headers.get('x-wp-totalpages') || res.headers.get('X-WP-TotalPages') || 1) }
  } catch (e) {
    console.warn(`  ! erişilemedi: ${url} (${(e as Error).message})`)
    return null
  }
}

async function paged<T>(base: string, perPage = 100, maxPages = 30): Promise<T[]> {
  const out: T[] = []
  for (let page = 1; page <= maxPages; page++) {
    const sep = base.includes('?') ? '&' : '?'
    const r = await getJson<T[]>(`${base}${sep}per_page=${perPage}&page=${page}`)
    if (!r || !Array.isArray(r.data) || r.data.length === 0) break
    out.push(...r.data)
    if (page >= r.totalPages || r.data.length < perPage) break
  }
  return out
}

const decode = (s: string) =>
  s.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;|&apos;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&hellip;/g, '…').replace(/&ndash;/g, '–').replace(/&mdash;/g, '—')

/** HTML’i başlık/paragraf/madde yapısını koruyarak düz metne çevirir. */
export function htmlToText(html: string): string {
  let s = html
    .replace(/<(script|style|figure|noscript|iframe)[\s\S]*?<\/\1>/gi, '')
    .replace(/<div[^>]*class=['"][^'"]*gallery[^'"]*['"][\s\S]*?<\/div>\s*<\/div>/gi, '')
    .replace(/<h[1-3][^>]*>/gi, '\n## ').replace(/<h[4-6][^>]*>/gi, '\n### ')
    .replace(/<\/h[1-6]>/gi, '\n')
    .replace(/<li[^>]*>/gi, '\n- ').replace(/<\/li>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>|<\/div>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
  s = decode(s)
  const lines = s.split('\n').map((l) => l.replace(/\s+/g, ' ').trim())
  const out: string[] = []
  const seen = new Set<string>()
  for (const l of lines) {
    if (!l) { if (out[out.length - 1] !== '') out.push(''); continue }
    if (/^(##+\s*)?(ürün açıklaması|ürün görselleri|uygulama galerisi|ürün sertifikaları|benzer ürünler|product description|implementation gallery)/i.test(l)) continue
    const key = l.toLowerCase()
    if (l.length > 20 && seen.has(key)) continue // tekrar eden cümleleri at
    seen.add(key)
    out.push(l)
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, 6000)
}

const STOP = new Set(['akustik', 'ses', 'mm', 'cm', 've', 'ile', 'icin', 'urun', 'urunleri', 'sunger', 'sungeri', 'sungerler', 'panel', 'paneli', 'yalitim', 'yalitimi'])
const tokens = (s: string) => slugify(s.replace(/pramit/gi, 'piramit')).split('-').filter((t) => t && !/^\d+([.,]\d+)?$/.test(t))
function similarity(a: string, b: string): number {
  const A = new Set(tokens(a)), B = new Set(tokens(b))
  if (!A.size || !B.size) return 0
  let inter = 0, weight = 0
  for (const t of A) { const w = STOP.has(t) ? 0.35 : 1; weight += w; if (B.has(t)) inter += w }
  for (const t of B) if (!A.has(t)) weight += STOP.has(t) ? 0.35 : 1
  return weight ? inter / weight : 0
}
const thicknessOf = (s: string) => s.match(/(\d+(?:[.,]\d+)?)\s*mm/i)?.[1]?.replace('.', ',')
const pathOf = (u: string) => { try { return decodeURIComponent(new URL(u).pathname).replace(/\/+$/, '') || '/' } catch { return u } }

// ---------- kaynakları oku ----------
async function readSound(): Promise<Legacy[]> {
  type P = { name: string; permalink: string; description: string; short_description: string; images: { src: string; alt: string }[]; categories: { name: string }[] }
  const list = await paged<P>(`${SOURCES.sound}/wp-json/wc/store/v1/products`)
  return list.map((p) => ({ source: 'sound' as const, title: decode(p.name), url: p.permalink, html: p.description || '', summary: htmlToText(p.short_description || '').split('\n')[0], images: p.images || [], categories: (p.categories || []).map((c) => decode(c.name)) }))
}

async function readWp(source: 'tr' | 'en', withContent: boolean): Promise<Legacy[]> {
  type W = { link: string; title: { rendered: string }; content?: { rendered: string }; _embedded?: { 'wp:featuredmedia'?: { source_url: string; alt_text?: string }[] } }
  const base = SOURCES[source]
  const fields = withContent ? '&_embed=wp:featuredmedia' : '&_fields=link,title'
  const posts = await paged<W>(`${base}/wp-json/wp/v2/posts?status=publish${fields}`)
  const pages = await paged<W>(`${base}/wp-json/wp/v2/pages?status=publish${fields}`)
  return [...posts, ...pages].map((w) => {
    const html = w.content?.rendered || ''
    const inline = withContent ? [...html.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*?(?:alt=["']([^"']*)["'])?/gi)].map((m) => ({ src: m[1], alt: m[2] })) : []
    const featured = w._embedded?.['wp:featuredmedia']?.[0]
    const images = [...(featured ? [{ src: featured.source_url, alt: featured.alt_text }] : []), ...inline]
      .filter((i) => /\.(jpe?g|png|webp)(\?|$)/i.test(i.src) && !/logo|icon|sertifika|certificate|-\d{2,3}x\d{2,3}\./i.test(i.src))
    return { source, title: decode(w.title.rendered), url: w.link, html, images, categories: [] }
  })
}

// ---------- görsel ----------
async function uploadImage(p: Payload, src: string, alt: string): Promise<number | null> {
  try {
    fs.mkdirSync(path.join(CACHE, 'img'), { recursive: true })
    const name = slugify(path.basename(new URL(src).pathname).replace(/\.[a-z]+$/i, '')) || 'gorsel'
    const ext = (src.match(/\.(jpe?g|png|webp)/i)?.[1] || 'jpg').toLowerCase().replace('jpeg', 'jpg')
    const file = path.join(CACHE, 'img', `${name}.${ext}`)
    if (!fs.existsSync(file)) {
      const res = await fetch(src, { headers: { 'User-Agent': UA } })
      if (!res.ok) return null
      fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()))
    }
    const data = fs.readFileSync(file)
    if (data.length < 3000) return null
    const existing = await p.find({ collection: 'media', where: { filename: { like: name } }, limit: 1 })
    if (existing.docs[0]) return existing.docs[0].id
    const doc = await p.create({ collection: 'media', data: { alt }, file: { data, mimetype: ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg', name: `${name}.${ext}`, size: data.length } })
    return doc.id
  } catch (e) {
    console.warn(`  ! görsel alınamadı: ${src} (${(e as Error).message})`)
    return null
  }
}

// ---------- ana akış ----------
async function main() {
  const p = await getPayload({ config })
  fs.mkdirSync(CACHE, { recursive: true })

  console.log('Kaynaklar okunuyor…')
  const [sound, tr, en] = await Promise.all([readSound(), readWp('tr', true), readWp('en', false)])
  console.log(`  soundakustik: ${sound.length} ürün · .com.tr: ${tr.length} sayfa · .com: ${en.length} sayfa`)
  fs.writeFileSync(path.join(CACHE, 'legacy-raw.json'), JSON.stringify({ sound, tr, en: en.map((e) => ({ title: e.title, url: e.url })) }, null, 1))

  const products = (await p.find({ collection: 'products', limit: 2000, depth: 0, draft: true, pagination: false })).docs as Product[]
  let reviewCat = (await p.find({ collection: 'categories', where: { slug: { equals: 'aktarilan-urunler' } }, limit: 1 })).docs[0]
  if (!reviewCat && !DRY) {
    reviewCat = await p.create({ collection: 'categories', data: { title: 'Aktarılan ürünler (incelenecek)', slug: 'aktarilan-urunler', order: 999, tagline: 'Eski sitelerden gelen, henüz bir kategoriye atanmamış ürünler', seo: { noindex: true } } })
  }

  const report: string[] = ['kaynak;eski_adres;eski_baslik;sonuc;yeni_urun;benzerlik']
  const legacyItems = [...sound, ...tr.filter((t) => t.html.length > 200)]
  const touched = new Map<number, { images: number[]; desc?: string; summary?: string; urls: Set<string>; thicknesses: Set<string> }>()

  for (const item of legacyItems) {
    let best: Product | null = null, score = 0
    for (const pr of products) {
      const s = similarity(item.title, pr.title)
      if (s > score) { score = s; best = pr }
    }
    const matched = best && score >= 0.55 ? best : null
    let target = matched
    if (!target) {
      if (DRY || !reviewCat) { report.push([item.source, item.url, item.title, 'eslesmedi', '', score.toFixed(2)].join(';')); continue }
      const slugBase = slugify(item.title.replace(/\d+([.,]\d+)?\s*mm/gi, '')) || slugify(item.title)
      const exists = products.find((x) => x.slug === slugBase)
      if (exists) target = exists
      else {
        target = (await p.create({ collection: 'products', draft: true, data: { title: item.title.replace(/^\s*\d+([.,]\d+)?\s*mm\s*/i, ''), slug: slugBase, category: reviewCat.id, _status: 'draft' } })) as Product
        products.push(target)
      }
    }
    const t = touched.get(target.id) || { images: [], urls: new Set<string>(), thicknesses: new Set<string>() }
    t.urls.add(item.url)
    const th = thicknessOf(item.title)
    if (th) t.thicknesses.add(th)
    if (!t.desc && item.html) { const txt = htmlToText(item.html); if (txt.length > 120) t.desc = txt }
    if (!t.summary && item.summary) t.summary = item.summary
    if (IMAGES && !DRY && t.images.length < MAX_IMAGES) {
      for (const im of item.images.slice(0, MAX_IMAGES - t.images.length)) {
        const id = await uploadImage(p, im.src, im.alt?.trim() || `${target.title} görsel ${t.images.length + 1}`)
        if (id && !t.images.includes(id)) t.images.push(id)
      }
    }
    touched.set(target.id, t)
    report.push([item.source, item.url, item.title, matched ? 'eslesti' : 'taslak_olusturuldu', target.slug, score.toFixed(2)].join(';'))
  }

  // Ürünleri güncelle (mevcut dolu alanların üzerine yazmadan)
  if (!DRY) {
    for (const [id, t] of touched) {
      const cur = (await p.findByID({ collection: 'products', id, depth: 0, draft: true })) as Product
      const data: Partial<Product> = {}
      if (!cur.description && t.desc) data.description = richText(t.desc)
      if (!cur.summary && t.summary) data.summary = t.summary
      if (!(cur.images || []).length && t.images.length) data.images = t.images
      const known = new Set((cur.legacyUrls || []).map((u) => u.url))
      const urls = [...t.urls].filter((u) => !known.has(u))
      if (urls.length) data.legacyUrls = [...(cur.legacyUrls || []), ...urls.map((url) => ({ url }))]
      const haveVariants = (cur.variants || []).map((v) => v.thickness)
      const newTh = [...t.thicknesses].filter((x) => !haveVariants.includes(`${x} mm`))
      if (newTh.length) data.variants = [...(cur.variants || []), ...newTh.map((x) => ({ label: `${x} mm`, thickness: `${x} mm` }))]
      if (Object.keys(data).length) await p.update({ collection: 'products', id, data, draft: cur._status === 'draft' })

      // 301 yönlendirmeleri
      for (const u of t.urls) {
        const from = pathOf(u)
        if (from === '/' || from.length < 2 || from === `/urun/${cur.slug}`) continue
        const ex = await p.find({ collection: 'redirects', where: { from: { equals: from } }, limit: 1 })
        if (!ex.docs[0]) await p.create({ collection: 'redirects', data: { from, to: `/urun/${cur.slug}`, code: '301' } })
      }
    }
  }

  // .com (İngilizce) adresleri: otomatik eşleşmez, rapora yazılır; elle eşlenecek.
  for (const e of en) report.push(['en', e.url, e.title, 'elle_eslenecek', '', ''].join(';'))

  fs.writeFileSync(path.join(CACHE, 'import-report.csv'), report.join('\n'))
  const matchedCount = report.filter((r) => r.includes(';eslesti;')).length
  console.log(`Bitti${DRY ? ' (deneme, veritabanına yazılmadı)' : ''}: ${matchedCount} eşleşme, ${report.filter((r) => r.includes('taslak_olusturuldu')).length} yeni taslak, ${report.filter((r) => r.includes(';eslesmedi;')).length} eşleşmeyen.`)
  console.log(`Rapor: ${path.join(CACHE, 'import-report.csv')}`)
  process.exit(0)
}

await main().catch((e) => { console.error(e); process.exit(1) })
