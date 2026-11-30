import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { payload, getAllCategories, getSettings, categoryChain, categoryPath, mediaUrl, siteUrl, productPath, firstImage } from '@/lib/payload'
import type { Application, Attribute, Category, Document, Media, Product } from '@/payload-types'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Gallery } from '@/components/Gallery'
import { ProductBuyBox } from '@/components/ProductBuyBox'
import { ProductCard } from '@/components/ProductCard'
import { FaqList } from '@/components/FaqList'
import { RichText } from '@/components/RichText'
import { LeadForm } from '@/components/LeadForm'
import { JsonLd } from '@/lib/jsonld'
import { buildMeta } from '@/lib/meta'

type Params = { slug: string }

async function getProduct(slug: string) {
  const p = await payload()
  const res = await p.find({ collection: 'products', where: { slug: { equals: slug } }, limit: 1, depth: 2 })
  return res.docs[0] as Product | undefined
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params
  const pr = await getProduct(slug)
  if (!pr) return {}
  return buildMeta({
    title: pr.seo?.title || `${pr.title} · Teknik Özellikler ve Teklif`,
    description: pr.seo?.description || pr.summary || `${pr.title} ölçü, kalınlık ve renk seçenekleri. Fiyat için ücretsiz teklif isteyin.`,
    path: productPath(pr),
    seo: pr.seo,
    image: firstImage(pr.images),
  })
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const pr = await getProduct(slug)
  if (!pr) notFound()
  const [cats, s] = await Promise.all([getAllCategories(), getSettings()])
  const cat = (typeof pr.category === 'object' ? pr.category : cats.find((c) => c.id === pr.category)) as Category | undefined
  const chain = cat ? categoryChain(cat, cats) : []
  const images = ((pr.images || []).filter((m) => typeof m === 'object') as Media[]).map((m) => ({
    url: mediaUrl(m, 'large') || '',
    thumb: mediaUrl(m, 'thumb') || '',
    alt: m.alt,
  })).filter((i) => i.url)
  const variants = pr.variants || []
  const specs = (pr.specs || []).filter((x) => typeof x.attribute === 'object') as { attribute: Attribute; value: string; id?: string | null }[]
  const vCols = (['thickness', 'dimensions', 'color', 'density', 'packaging'] as const).filter((k) => variants.some((v) => v[k]))
  const vLabels: Record<(typeof vCols)[number], string> = { thickness: 'Kalınlık', dimensions: 'Ölçü', color: 'Renk', density: 'Yoğunluk', packaging: 'Paket' }
  const docs = (pr.documents || []).filter((d) => typeof d === 'object') as Document[]
  const apps = (pr.applications || []).filter((a) => typeof a === 'object') as Application[]
  let related = (pr.related || []).filter((r) => typeof r === 'object') as Product[]
  if (!related.length && cat) {
    const p = await payload()
    const r = await p.find({ collection: 'products', where: { and: [{ category: { equals: cat.id } }, { id: { not_equals: pr.id } }] }, limit: 4, depth: 1 })
    related = r.docs as Product[]
  }

  return (
    <>
      <div className="container">
        <Breadcrumbs items={[{ name: 'Ürünler', href: '/urunler' }, ...chain.map((c) => ({ name: c.title, href: categoryPath(c, cats) })), { name: pr.title, href: productPath(pr) }]} />
        <div className="product">
          <Gallery images={images} title={pr.title} />
          <div className="buybox">
            {cat && <Link href={categoryPath(cat, cats)} className="chip" style={{ alignSelf: 'flex-start' }}>{cat.title}</Link>}
            <h1 style={{ fontSize: 'clamp(1.8rem, 3.4vw, 2.6rem)', margin: 0 }}>{pr.title}</h1>
            {pr.summary && <p className="summary" style={{ margin: 0 }}>{pr.summary}</p>}
            {(pr.highlights || []).length > 0 && (
              <ul className="ticks">{pr.highlights!.map((h) => <li key={h.id}>{h.text}</li>)}</ul>
            )}
            <ProductBuyBox
              productId={pr.id}
              title={pr.title}
              slug={pr.slug}
              variants={variants.map((v) => ({ id: v.id, label: v.label }))}
              whatsapp={s.whatsapp || ''}
              phoneHref={s.phoneHref || ''}
              phone={s.phone || ''}
              responsePromise={s.responsePromise}
            />
          </div>
        </div>

        <nav className="tabs-nav" style={{ marginTop: 56 }} aria-label="Ürün bölümleri">
          <a href="#aciklama">Açıklama</a>
          {(specs.length > 0 || variants.length > 0) && <a href="#teknik">Teknik özellikler</a>}
          {(pr.usageAreas || []).length > 0 && <a href="#kullanim">Kullanım alanları</a>}
          {docs.length > 0 && <a href="#belgeler">Belgeler</a>}
          {(pr.faqs || []).length > 0 && <a href="#sss">SSS</a>}
          <a href="#teklif">Teklif iste</a>
        </nav>

        <section id="aciklama" style={{ marginBottom: 48 }}>
          {pr.description ? <RichText data={pr.description} /> : <p className="muted prose">{pr.summary}</p>}
        </section>

        {(specs.length > 0 || variants.length > 0) && (
          <section id="teknik" style={{ marginBottom: 48 }}>
            <h2>Teknik özellikler</h2>
            {specs.length > 0 && (
              <div className="table-wrap" style={{ marginBottom: 20, maxWidth: 760 }}>
                <table className="data"><tbody>
                  {specs.map((x) => (
                    <tr key={x.id || x.attribute.id}><th scope="row" style={{ width: '45%' }}>{x.attribute.name}</th><td>{x.value}{x.attribute.unit ? ` ${x.attribute.unit}` : ''}</td></tr>
                  ))}
                </tbody></table>
              </div>
            )}
            {variants.length > 0 && (
              <div className="table-wrap">
                <table className="data">
                  <thead><tr><th>Seçenek</th>{vCols.map((k) => <th key={k}>{vLabels[k]}</th>)}{variants.some((v) => v.sku) && <th>Stok kodu</th>}</tr></thead>
                  <tbody>{variants.map((v) => (
                    <tr key={v.id}><td><b>{v.label}</b></td>{vCols.map((k) => <td key={k}>{v[k] || '—'}</td>)}{variants.some((x) => x.sku) && <td>{v.sku || '—'}</td>}</tr>
                  ))}</tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {(pr.usageAreas || []).length > 0 && (
          <section id="kullanim" style={{ marginBottom: 48 }}>
            <h2>Kullanım alanları</h2>
            <div className="chips">{pr.usageAreas!.map((u) => <span key={u.id} className="chip">{u.text}</span>)}</div>
            {apps.length > 0 && (
              <p style={{ marginTop: 16 }}>İlgili çözümler: {apps.map((a, i) => <span key={a.id}>{i > 0 && ', '}<Link href={`/cozumler/${a.slug}`} style={{ color: 'var(--red)' }}>{a.title}</Link></span>)}</p>
            )}
          </section>
        )}

        {docs.length > 0 && (
          <section id="belgeler" style={{ marginBottom: 48 }}>
            <h2>Belgeler</h2>
            <ul>{docs.map((d) => <li key={d.id}><a href={d.url || '#'} target="_blank" rel="noopener" style={{ color: 'var(--red)' }}>{d.title}</a></li>)}</ul>
          </section>
        )}

        {(pr.faqs || []).length > 0 && (
          <section id="sss" style={{ marginBottom: 48 }}>
            <h2>{pr.title} hakkında sık sorulanlar</h2>
            <FaqList faqs={pr.faqs} />
          </section>
        )}
      </div>

      <section id="teklif" className="section section--sand">
        <div className="container cta-band">
          <div>
            <div className="eyebrow">Ücretsiz teklif</div>
            <h2 style={{ color: 'var(--ink)' }}>{pr.title} için fiyat isteyin</h2>
            <p className="muted">Ölçü ve miktarı yazmanız yeterli. Birden fazla ürün için ürünleri “Listeme ekle” ile toplayıp <Link href="/teklif" style={{ color: 'var(--red)' }}>tek talepte</Link> gönderebilirsiniz.</p>
          </div>
          <div className="panel"><LeadForm type="quote" presetItem={{ productId: pr.id, title: pr.title }} /></div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <h2>Benzer ürünler</h2>
            <div className="grid grid-4">{related.slice(0, 4).map((r) => <ProductCard key={r.id} product={r} />)}</div>
          </div>
        </section>
      )}

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: pr.title,
          description: pr.summary || undefined,
          url: siteUrl + productPath(pr),
          image: images.map((i) => (i.url.startsWith('http') ? i.url : siteUrl + i.url)),
          brand: { '@type': 'Brand', name: s.companyName },
          manufacturer: { '@id': siteUrl + '/#org' },
          category: cat?.title,
          sku: variants[0]?.sku || undefined,
          additionalProperty: specs.map((x) => ({ '@type': 'PropertyValue', name: x.attribute.name, value: x.value, unitText: x.attribute.unit || undefined })),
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
