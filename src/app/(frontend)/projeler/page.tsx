import Link from 'next/link'
import type { Metadata } from 'next'
import { payload, firstImage } from '@/lib/payload'
import type { Project } from '@/payload-types'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Img } from '@/components/Img'
import { buildMeta } from '@/lib/meta'

export const metadata: Metadata = buildMeta({ title: 'Projelerimiz ve Referanslarımız', description: 'Tamamladığımız akustik ve ses yalıtımı projeleri: kullanılan ürünler, uygulama ve sonuçlar.', path: '/projeler' })

export default async function Projects() {
  const p = await payload()
  const list = (await p.find({ collection: 'projects', limit: 100, sort: '-year', depth: 1 })).docs as Project[]
  return (
    <div className="container" style={{ paddingBottom: 80 }}>
      <Breadcrumbs items={[{ name: 'Projeler', href: '/projeler' }]} />
      <header className="page-head"><h1>Projelerimiz</h1><p className="lead">Ofislerden belediyelere, stüdyolardan fabrikalara kadar tamamladığımız işlerden seçmeler.</p></header>
      {list.length === 0 ? <p className="muted">Proje sayfaları hazırlanıyor. Referans listemiz için bizimle iletişime geçin.</p> : (
        <div className="grid grid-3">
          {list.map((pr) => (
            <Link key={pr.id} href={`/projeler/${pr.slug}`} className="card">
              <div className="card-media"><Img media={firstImage(pr.images)} label={pr.title} /></div>
              <div className="card-body"><h3>{pr.title}</h3><p>{[pr.client, pr.city, pr.year].filter(Boolean).join(' · ')}</p><span className="card-more">Projeyi incele →</span></div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
