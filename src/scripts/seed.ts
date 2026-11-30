/**
 * Başlangıç verisini yükler: kategoriler, teknik özellikler, ürün aileleri, çözümler, SSS, rehber yazıları,
 * iş ortakları (yer tutucu), site ayarları ve bir yönetici kullanıcı.
 *
 *   pnpm seed            -> veritabanı boşsa yükler
 *   SEED_RESET=1 pnpm seed -> katalog ve içerikleri silip yeniden yükler (talepler ve kullanıcılar korunur)
 */
import type { Payload } from 'payload'
import { getPayload } from 'payload'
import config from '@payload-config'
import { richText } from './lexical'
import { applications, articles, attributes, categories, faqs, partners, products } from './seed-data'
import { slugify } from '../lib/slugify'

const RESET = process.env.SEED_RESET === '1'
const CONTENT = ['products', 'applications', 'articles', 'categories', 'faqs', 'partners', 'attributes', 'projects', 'fabrics', 'redirects'] as const

async function wipe(p: Payload) {
  for (const c of CONTENT) {
    await p.delete({ collection: c, where: { id: { exists: true } }, overrideAccess: true })
  }
}

async function main() {
  const p = await getPayload({ config })
  const existing = await p.count({ collection: 'categories' })
  if (existing.totalDocs > 0 && !RESET) {
    p.logger.info('Veritabanında zaten veri var. Yeniden yüklemek için: SEED_RESET=1 pnpm seed')
    process.exit(0)
  }
  if (RESET) { p.logger.info('Mevcut içerik siliniyor…'); await wipe(p) }

  // Yönetici kullanıcı
  const email = process.env.SEED_ADMIN_EMAIL || 'admin@turkishacoustic.local'
  const password = process.env.SEED_ADMIN_PASSWORD || 'TurkishAcoustic2026!'
  const users = await p.count({ collection: 'users' })
  if (users.totalDocs === 0) {
    await p.create({ collection: 'users', data: { email, password, name: 'Yönetici', role: 'admin' } })
    p.logger.info(`Yönetici oluşturuldu: ${email} / ${password} (ilk girişte değiştirin)`)
  }

  // Teknik özellikler
  for (const a of attributes) await p.create({ collection: 'attributes', data: { ...a } as any })

  // Kategoriler (önce kökler)
  const catId = new Map<string, number>()
  for (const c of [...categories].sort((a, b) => Number(!!a.parent) - Number(!!b.parent))) {
    const doc = await p.create({ collection: 'categories', data: { title: c.title, slug: c.slug, tagline: c.tagline, order: c.order, parent: c.parent ? catId.get(c.parent) : undefined } })
    catId.set(c.key, doc.id)
  }

  // SSS
  const faqIds: number[] = []
  for (const [i, f] of faqs.entries()) {
    const d = await p.create({ collection: 'faqs', data: { ...f, order: i + 1 } as any })
    faqIds.push(d.id)
  }

  // Ürünler (çözüm ilişkileri sonra bağlanır)
  const prodId = new Map<string, number>()
  for (const [i, pr] of products.entries()) {
    const d = await p.create({
      collection: 'products',
      draft: false,
      data: {
        title: pr.title,
        slug: slugify(pr.title),
        _status: 'published',
        category: catId.get(pr.category)!,
        summary: pr.summary,
        featured: !!pr.featured,
        order: i + 1,
        highlights: (pr.highlights || []).map((text) => ({ text })),
        usageAreas: (pr.usage || []).map((text) => ({ text })),
        variants: pr.variants || [],
      },
    })
    prodId.set(pr.title, d.id)
  }

  // Çözümler
  const appId = new Map<string, number>()
  for (const [i, a] of applications.entries()) {
    const d = await p.create({
      collection: 'applications',
      draft: false,
      data: {
        title: a.title,
        slug: a.slug,
        _status: 'published',
        segment: a.segment,
        problem: a.problem,
        content: richText(a.content),
        steps: a.steps.map(([title, text]) => ({ title, text })),
        products: a.products.map((t) => prodId.get(t)).filter((x): x is number => !!x),
        order: i + 1,
      },
    })
    appId.set(a.slug, d.id)
  }

  // Ürün -> çözüm ilişkisi
  for (const pr of products) {
    if (!pr.apps?.length) continue
    await p.update({ collection: 'products', id: prodId.get(pr.title)!, data: { applications: pr.apps.map((s) => appId.get(s)).filter((x): x is number => !!x) } })
  }

  // Rehber yazıları
  for (const [i, a] of articles.entries()) {
    await p.create({
      collection: 'articles',
      draft: false,
      data: {
        title: a.title,
        slug: slugify(a.title),
        _status: 'published',
        kind: a.kind,
        excerpt: a.excerpt,
        content: richText(a.content),
        author: 'Turkish Acoustic Teknik Ekibi',
        publishedAt: new Date(Date.now() - i * 86400000).toISOString(),
        products: a.products.map((t) => prodId.get(t)).filter((x): x is number => !!x),
        applications: a.apps.map((s) => appId.get(s)).filter((x): x is number => !!x),
      },
    })
  }

  // İş ortakları (yer tutucu)
  for (const [i, name] of partners.entries()) await p.create({ collection: 'partners', data: { name, order: i + 1 } })

  // Ana sayfa ve ayarlar
  await p.updateGlobal({
    slug: 'homepage',
    data: {
      featuredCategories: ['sunger', 'panel', 'malzeme', 'kabin', 'ofis', 'tekstil'].map((k) => catId.get(k)!),
      faqs: faqIds.slice(0, 6),
    },
  })
  await p.updateGlobal({ slug: 'site-settings', data: {} })

  // Kategori SSS bağlantıları
  await p.update({ collection: 'categories', id: catId.get('sunger')!, data: { faqs: [faqIds[0], faqIds[2], faqIds[3], faqIds[4]], intro: richText('## Akustik sünger nedir?\nAkustik sünger, açık gözenekli yapısıyla ses enerjisini emerek oda içindeki yankıyı ve çınlamayı azaltan bir malzemedir. Stüdyo, toplantı odası, ev sineması ve müzik odalarında kullanılır.\n## Hangi süngeri seçmeliyim?\n- Stüdyo ve yayın odası: piramit sünger + köşelerde bass trap\n- Ekonomik çözüm: yumurta sünger\n- Kamusal alan: yanmaz veya Basotect sünger\n- Ses geçişini de azaltmak için: bariyerli sünger\nUnutmayın: akustik sünger tek başına komşu sesini kesmez. Ses yalıtımı için Ses Yalıtım Malzemeleri kategorisine bakın.') } })

  p.logger.info(`Tamamlandı: ${categories.length} kategori, ${products.length} ürün, ${applications.length} çözüm, ${faqs.length} SSS, ${articles.length} rehber yazısı.`)
  process.exit(0)
}

await main().catch((e) => { console.error(e); process.exit(1) })
