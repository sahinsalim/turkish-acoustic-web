import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { payload, firstImage, mediaUrl } from '@/lib/payload'
import type { Media, Product, Project } from '@/payload-types'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { ProductCard } from '@/components/ProductCard'
import { RichText } from '@/components/RichText'
import { buildMeta } from '@/lib/meta'

type Params = { slug: string }
async function get(slug: string) {
  const p = await payload()
  return (await p.find({ collection: 'projects', where: { slug: { equals: slug } }, limit: 1, depth: 2 })).docs[0] as Project | undefined
}
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const pr = await get((await params).slug)
  if (!pr) return {}
  return buildMeta({ title: pr.seo?.title || pr.title, description: pr.seo?.description || pr.summary, path: `/projeler/${pr.slug}`, seo: pr.seo, image: firstImage(pr.images) })
}
export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const pr = await get((await params).slug)
  if (!pr) notFound()
  const imgs = (pr.images || []).filter((m) => typeof m === 'object') as Media[]
  const products = (pr.products || []).filter((x) => typeof x === 'object') as Product[]
  return (
    <div className="container" style={{ paddingBottom: 80 }}>
      <Breadcrumbs items={[{ name: 'Projeler', href: '/projeler' }, { name: pr.title, href: `/projeler/${pr.slug}` }]} />
      <header className="page-head"><h1>{pr.title}</h1><p className="lead">{[pr.client, pr.district, pr.city, pr.year].filter(Boolean).join(' · ')}</p>{pr.summary && <p>{pr.summary}</p>}</header>
      {imgs.length > 0 && <div className="grid grid-3" style={{ marginBottom: 40 }}>{imgs.map((m) => <img key={m.id} src={mediaUrl(m, 'card') || ''} alt={m.alt} style={{ borderRadius: 14 }} loading="lazy" />)}</div>}
      <RichText data={pr.content} />
      {pr.testimonial && <blockquote className="panel" style={{ margin: '32px 0', fontSize: '1.1rem' }}>“{pr.testimonial}”</blockquote>}
      {products.length > 0 && (<><h2>Kullanılan ürünler</h2><div className="grid grid-4">{products.map((x) => <ProductCard key={x.id} product={x} />)}</div></>)}
    </div>
  )
}

/** Sayfalar ilk ziyarette üretilip önbelleğe alınır, 60 sn’de bir tazelenir (ISR). */
export const revalidate = 60
export async function generateStaticParams() {
  return []
}
