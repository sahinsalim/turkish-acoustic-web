import type { MetadataRoute } from 'next'
import { payload, getAllCategories, categoryPath, siteUrl } from '@/lib/payload'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const p = await payload()
  const cats = await getAllCategories()
  const q = (collection: 'products' | 'applications' | 'projects' | 'articles') =>
    p.find({ collection, limit: 5000, depth: 0, pagination: false, where: { 'seo.noindex': { not_equals: true } }, select: { slug: true, updatedAt: true } })
  const [products, apps, projects, articles] = await Promise.all([q('products'), q('applications'), q('projects'), q('articles')])
  const u = (path: string, lastModified?: string) => ({ url: siteUrl + path, lastModified })
  return [
    u('/'), u('/urunler'), u('/cozumler'), u('/projeler'), u('/rehber'), u('/sss'), u('/teklif'), u('/iletisim'), u('/hakkimizda'),
    ...cats.filter((c) => !c.seo?.noindex).map((c) => u(categoryPath(c, cats), c.updatedAt)),
    ...products.docs.map((d) => u(`/urun/${d.slug}`, d.updatedAt)),
    ...apps.docs.map((d) => u(`/cozumler/${d.slug}`, d.updatedAt)),
    ...projects.docs.map((d) => u(`/projeler/${d.slug}`, d.updatedAt)),
    ...articles.docs.map((d) => u(`/rehber/${d.slug}`, d.updatedAt)),
  ]
}
