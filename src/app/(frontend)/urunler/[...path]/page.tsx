import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { payload, getAllCategories, categoryChain, categoryPath, idOf, siteUrl, productPath } from '@/lib/payload'
import type { Category, Product } from '@/payload-types'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { CategoryCard } from '@/components/CategoryCard'
import { ProductCard } from '@/components/ProductCard'
import { FaqList } from '@/components/FaqList'
import { RichText } from '@/components/RichText'
import { LeadForm } from '@/components/LeadForm'
import { JsonLd } from '@/lib/jsonld'
import { buildMeta } from '@/lib/meta'

type Params = { path: string[] }

async function resolve(path: string[]) {
  const cats = await getAllCategories()
  const slug = path[path.length - 1]
  const cat = cats.find((c) => c.slug === slug)
  if (!cat) return { cats, cat: null, canonical: null }
  return { cats, cat, canonical: categoryPath(cat, cats) }
}

/** Kategorinin kendisi ve tüm alt kategorileri. */
function descendants(cat: Category, all: Category[]): number[] {
  const out: number[] = [cat.id]
  for (const c of all) if (idOf(c.parent) === cat.id) out.push(...descendants(c, all))
  return out
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { path } = await params
  const { cat, canonical } = await resolve(path)
  if (!cat || !canonical) return {}
  return buildMeta({
    title: cat.seo?.title || `${cat.title} Çeşitleri ve Teklif`,
    description: cat.seo?.description || cat.tagline || `${cat.title} çeşitleri, teknik özellikleri ve kullanım alanları. Ücretsiz teklif ve 15 dakikada fiyat dönüşü.`,
    path: canonical,
    seo: cat.seo,
    image: cat.image,
  })
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { path } = await params
  const { cats, cat, canonical } = await resolve(path)
  if (!cat || !canonical) notFound()
  if ('/urunler/' + path.join('/') !== canonical) permanentRedirect(canonical)

  const p = await payload()
  const ids = descendants(cat, cats)
  const products = await p.find({
    collection: 'products',
    where: { or: [{ category: { in: ids } }, { extraCategories: { in: ids } }] },
    limit: 300,
    sort: 'order',
    depth: 1,
  })
  const subs = cats.filter((c) => idOf(c.parent) === cat.id)
  const chain = categoryChain(cat, cats)
  const full = await p.findByID({ collection: 'categories', id: cat.id, depth: 1 })

  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: 'Ürünler', href: '/urunler' }, ...chain.map((c) => ({ name: c.title, href: categoryPath(c, cats) }))]} />
        <header className="page-head">
          <h1>{cat.title}</h1>
          {cat.tagline && <p className="lead">{cat.tagline}</p>}
          <div className="chips" style={{ marginTop: 16 }}>
            {subs.map((s) => <Link key={s.id} className="chip" href={categoryPath(s, cats)}>{s.title}</Link>)}
          </div>
        </header>

        {subs.length > 0 && products.docs.length === 0 && (
          <div className="grid grid-4" style={{ marginBottom: 48 }}>
            {subs.map((s) => <CategoryCard key={s.id} category={s} href={categoryPath(s, cats)} />)}
          </div>
        )}

        {products.docs.length > 0 ? (
          <div className="grid grid-4" style={{ marginBottom: 56 }}>
            {(products.docs as Product[]).map((pr) => <ProductCard key={pr.id} product={pr} />)}
          </div>
        ) : subs.length === 0 ? (
          <p className="muted" style={{ marginBottom: 48 }}>Bu kategoriye ürünler ekleniyor. Aradığınız ürün için bize yazın, aynı gün dönüş yapalım.</p>
        ) : null}

        {full.intro ? <section style={{ marginBottom: 56 }}><RichText data={full.intro} /></section> : null}

        {(full.faqs || []).length > 0 && (
          <section style={{ marginBottom: 56 }}>
            <h2>{cat.title} hakkında sık sorulanlar</h2>
            <FaqList faqs={full.faqs} />
          </section>
        )}
      </div>

      <section className="section section--sand">
        <div className="container cta-band">
          <div>
            <div className="eyebrow">Ücretsiz teklif</div>
            <h2 style={{ color: 'var(--ink)' }}>{cat.title} için fiyat alın</h2>
            <p className="muted">Ölçü, miktar ve kullanım alanını yazın; size uygun seçeneği ve fiyatı iletelim.</p>
          </div>
          <div className="panel"><LeadForm type="quote" compact /></div>
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: cat.title,
          url: siteUrl + canonical,
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: (products.docs as Product[]).map((pr, i) => ({ '@type': 'ListItem', position: i + 1, url: siteUrl + productPath(pr), name: pr.title })),
          },
        }}
      />
    </>
  )
}

/** Sayfalar ilk ziyarette üretilip önbelleğe alınır, 60 sn’de bir tazelenir (ISR). */
export const revalidate = 60
export async function generateStaticParams() {
  return []
}
