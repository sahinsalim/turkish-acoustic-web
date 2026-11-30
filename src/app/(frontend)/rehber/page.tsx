import Link from 'next/link'
import type { Metadata } from 'next'
import { payload } from '@/lib/payload'
import type { Article } from '@/payload-types'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Img } from '@/components/Img'
import { buildMeta } from '@/lib/meta'

export const metadata: Metadata = buildMeta({ title: 'Ses Yalıtımı ve Akustik Rehberi', description: 'Ses yalıtımı ve oda akustiği hakkında uzman rehberleri: malzeme seçimi, uygulama hataları, teknik terimler.', path: '/rehber' })

const KIND: Record<string, string> = { rehber: 'Rehber', teknik: 'Teknik', sss: 'Soru-cevap' }

export default async function Guides() {
  const p = await payload()
  const list = (await p.find({ collection: 'articles', limit: 100, sort: '-publishedAt', depth: 1 })).docs as Article[]
  return (
    <div className="container" style={{ paddingBottom: 80 }}>
      <Breadcrumbs items={[{ name: 'Rehber', href: '/rehber' }]} />
      <header className="page-head"><h1>Akustik ve ses yalıtımı rehberi</h1><p className="lead">Doğru malzemeyi seçmek, yaygın hatalardan kaçınmak ve terimleri anlamak için hazırladığımız yazılar.</p></header>
      <div className="grid grid-3">
        {list.map((a) => (
          <Link key={a.id} href={`/rehber/${a.slug}`} className="card">
            <div className="card-media"><Img media={a.cover} label={a.title} /></div>
            <div className="card-body"><span className="chip" style={{ alignSelf: 'flex-start' }}>{KIND[a.kind || 'rehber']}</span><h3>{a.title}</h3>{a.excerpt && <p>{a.excerpt}</p>}<span className="card-more">Oku →</span></div>
          </Link>
        ))}
      </div>
    </div>
  )
}
