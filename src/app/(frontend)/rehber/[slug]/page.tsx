import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { payload, siteUrl, mediaUrl } from '@/lib/payload'
import type { Application, Article, Product } from '@/payload-types'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ProductCard } from '@/components/ProductCard'
import { RichText } from '@/components/RichText'
import { JsonLd } from '@/lib/jsonld'
import { buildMeta } from '@/lib/meta'

type Params = { slug: string }
async function get(slug: string) {
  const p = await payload()
  return (await p.find({ collection: 'articles', where: { slug: { equals: slug } }, limit: 1, depth: 2 })).docs[0] as Article | undefined
}
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const a = await get((await params).slug)
  if (!a) return {}
  return buildMeta({ title: a.seo?.title || a.title, description: a.seo?.description || a.excerpt, path: `/rehber/${a.slug}`, seo: a.seo, image: a.cover })
}
export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const a = await get((await params).slug)
  if (!a) notFound()
  const products = (a.products || []).filter((x) => typeof x === 'object') as Product[]
  const apps = (a.applications || []).filter((x) => typeof x === 'object') as Application[]
  const date = a.publishedAt ? new Date(a.publishedAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }) : null
  return (
    <div className="container" style={{ paddingBottom: 80 }}>
      <Breadcrumbs items={[{ name: 'Rehber', href: '/rehber' }, { name: a.title, href: `/rehber/${a.slug}` }]} />
      <article>
        <header className="page-head" style={{ maxWidth: 820 }}>
          <h1>{a.title}</h1>
          {a.excerpt && <p className="lead">{a.excerpt}</p>}
          <p className="muted" style={{ fontSize: '.9rem' }}>{[a.author && `Yazan: ${a.author}`, a.reviewer && `Kontrol eden: ${a.reviewer}`, date && `Güncelleme: ${date}`].filter(Boolean).join(' · ')}</p>
        </header>
        <RichText data={a.content} />
      </article>
      {apps.length > 0 && <p style={{ marginTop: 32 }}>İlgili çözümler: {apps.map((x, i) => <span key={x.id}>{i > 0 && ', '}<Link href={`/cozumler/${x.slug}`} style={{ color: 'var(--red)' }}>{x.title}</Link></span>)}</p>}
      {products.length > 0 && (<section style={{ marginTop: 40 }}><h2>Yazıda geçen ürünler</h2><div className="grid grid-4">{products.map((x) => <ProductCard key={x.id} product={x} />)}</div></section>)}
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.excerpt || undefined, image: mediaUrl(a.cover, 'large') ? siteUrl + mediaUrl(a.cover, 'large') : undefined, author: a.author ? { '@type': 'Person', name: a.author } : { '@id': siteUrl + '/#org' }, publisher: { '@id': siteUrl + '/#org' }, datePublished: a.publishedAt || undefined, dateModified: a.updatedAt, mainEntityOfPage: `${siteUrl}/rehber/${a.slug}` }} />
    </div>
  )
}

/** Sayfalar ilk ziyarette üretilip önbelleğe alınır, 60 sn’de bir tazelenir (ISR). */
export const revalidate = 60
export async function generateStaticParams() {
  return []
}
