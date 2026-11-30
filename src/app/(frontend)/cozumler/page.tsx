import Link from 'next/link'
import type { Metadata } from 'next'
import { payload } from '@/lib/payload'
import type { Application } from '@/payload-types'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Img } from '@/components/Img'
import { buildMeta } from '@/lib/meta'

export const metadata: Metadata = buildMeta({
  title: 'Ses Yalıtımı ve Akustik Çözümler',
  description: 'Ev, ofis, stüdyo ve endüstriyel alanlar için ses yalıtımı ve akustik çözümleri: sorun, doğru malzeme ve uygulama adımları.',
  path: '/cozumler',
})

const SEG: { key: Application['segment']; title: string; text: string }[] = [
  { key: 'bina', title: 'Ev ve bina akustiği', text: 'Komşu, ayak ve tesisat sesleri; duvar, zemin ve tavan yalıtımı.' },
  { key: 'ofis', title: 'Ofis ve kurumsal', text: 'Yankı, konuşma gizliliği, toplantı odaları ve açık ofisler.' },
  { key: 'salon', title: 'Stüdyo, sinema ve salonlar', text: 'Kayıt odası, ev sineması, konferans ve sinema salonları.' },
  { key: 'endustri', title: 'Endüstri ve mekanik', text: 'Jeneratör, chiller, kompresör ve makine dairesi gürültüsü.' },
]

export default async function Solutions() {
  const p = await payload()
  const apps = (await p.find({ collection: 'applications', limit: 200, sort: 'order', depth: 1 })).docs as Application[]
  return (
    <div className="container">
      <Breadcrumbs items={[{ name: 'Çözümler', href: '/cozumler' }]} />
      <header className="page-head">
        <h1>Sorununuza göre çözümler</h1>
        <p className="lead">Hangi ürünü almanız gerektiğini bilmek zorunda değilsiniz. Yaşadığınız sorunu seçin; nedenini, doğru malzemeyi ve uygulama adımlarını anlatalım.</p>
      </header>
      {SEG.map((s) => {
        const list = apps.filter((a) => a.segment === s.key)
        if (!list.length) return null
        return (
          <section key={s.key} id={s.key} style={{ marginBottom: 64, scrollMarginTop: 100 }}>
            <div className="section-head" style={{ marginBottom: 20 }}><h2 style={{ margin: 0 }}>{s.title}</h2><p>{s.text}</p></div>
            <div className="grid grid-3">
              {list.map((a) => (
                <Link key={a.id} href={`/cozumler/${a.slug}`} className="card">
                  <div className="card-media"><Img media={a.image} label={a.title} /></div>
                  <div className="card-body"><h3>{a.title}</h3>{a.problem && <p>{a.problem}</p>}<span className="card-more">Çözümü gör →</span></div>
                </Link>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
