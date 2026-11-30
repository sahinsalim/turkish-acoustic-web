import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { payload, siteUrl } from '@/lib/payload'
import type { Application, Product } from '@/payload-types'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ProductCard } from '@/components/ProductCard'
import { FaqList } from '@/components/FaqList'
import { RichText } from '@/components/RichText'
import { LeadForm } from '@/components/LeadForm'
import { JsonLd } from '@/lib/jsonld'
import { buildMeta } from '@/lib/meta'

type Params = { slug: string }
async function get(slug: string) {
  const p = await payload()
  return (await p.find({ collection: 'applications', where: { slug: { equals: slug } }, limit: 1, depth: 2 })).docs[0] as Application | undefined
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const a = await get((await params).slug)
  if (!a) return {}
  return buildMeta({ title: a.seo?.title || `${a.title}: Nasıl Yapılır, Hangi Malzeme?`, description: a.seo?.description || a.problem, path: `/cozumler/${a.slug}`, seo: a.seo, image: a.image })
}

export default async function SolutionPage({ params }: { params: Promise<Params> }) {
  const a = await get((await params).slug)
  if (!a) notFound()
  const products = (a.products || []).filter((x) => typeof x === 'object') as Product[]
  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: 'Çözümler', href: '/cozumler' }, { name: a.title, href: `/cozumler/${a.slug}` }]} />
        <header className="page-head">
          <div className="eyebrow">Çözüm rehberi</div>
          <h1>{a.title}</h1>
          {a.problem && <p className="lead">{a.problem}</p>}
          <a href="#kesif" className="btn btn--primary" style={{ marginTop: 8 }}>Ücretsiz keşif / teklif iste</a>
        </header>

        {a.content ? <section style={{ marginBottom: 48 }}><RichText data={a.content} /></section> : null}

        {(a.steps || []).length > 0 && (
          <section style={{ marginBottom: 48 }}>
            <h2>Uygulama adımları</h2>
            <ol className="prose">{a.steps!.map((s) => <li key={s.id}><b>{s.title}</b>{s.text ? <> — {s.text}</> : null}</li>)}</ol>
          </section>
        )}

        {products.length > 0 && (
          <section style={{ marginBottom: 48 }}>
            <h2>Bu çözümde kullanılan ürünler</h2>
            <div className="grid grid-4">{products.map((pr) => <ProductCard key={pr.id} product={pr} />)}</div>
          </section>
        )}

        {(a.faqs || []).length > 0 && (
          <section style={{ marginBottom: 48 }}>
            <h2>Sık sorulan sorular</h2>
            <FaqList faqs={a.faqs} />
          </section>
        )}
      </div>
      <section id="kesif" className="section section--sand">
        <div className="container cta-band">
          <div>
            <div className="eyebrow">Keşif ve teklif</div>
            <h2 style={{ color: 'var(--ink)' }}>Mekânınızı anlatın, doğru çözümü önerelim</h2>
            <p className="muted">Alanın ölçüsü, duvar/zemin yapısı ve sorunun ne zaman yaşandığını yazın. Gerekirse yerinde keşif yapıyoruz.</p>
          </div>
          <div className="panel"><LeadForm type="survey" submitLabel="Keşif / teklif iste" /></div>
        </div>
      </section>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.problem || undefined, url: `${siteUrl}/cozumler/${a.slug}`, publisher: { '@id': siteUrl + '/#org' }, dateModified: a.updatedAt }} />
    </>
  )
}

/** Sayfalar ilk ziyarette üretilip önbelleğe alınır, 60 sn’de bir tazelenir (ISR). */
export const revalidate = 60
export async function generateStaticParams() {
  return []
}
