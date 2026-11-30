import type { Metadata } from 'next'
import { payload } from '@/lib/payload'
import type { Faq } from '@/payload-types'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { FaqList } from '@/components/FaqList'
import { buildMeta } from '@/lib/meta'

export const metadata: Metadata = buildMeta({ title: 'Sık Sorulan Sorular', description: 'Akustik ürünler, ses yalıtımı uygulaması, teklif, sipariş ve teslimat hakkında sık sorulan sorular.', path: '/sss' })

const TOPICS: { key: Faq['topic']; title: string }[] = [
  { key: 'genel', title: 'Genel' },
  { key: 'urun', title: 'Ürün ve malzeme' },
  { key: 'uygulama', title: 'Uygulama ve montaj' },
  { key: 'siparis', title: 'Teklif, sipariş ve teslimat' },
]

export default async function FaqPage() {
  const p = await payload()
  const all = (await p.find({ collection: 'faqs', limit: 500, sort: 'order' })).docs as Faq[]
  return (
    <div className="container" style={{ paddingBottom: 80 }}>
      <Breadcrumbs items={[{ name: 'Sık sorulan sorular', href: '/sss' }]} />
      <header className="page-head"><h1>Sık sorulan sorular</h1><p className="lead">Aradığınız cevap burada yoksa WhatsApp’tan yazın; en sık gelen soruları bu sayfaya ekliyoruz.</p></header>
      {TOPICS.map((t) => {
        const list = all.filter((f) => f.topic === t.key)
        if (!list.length) return null
        return <section key={t.key} style={{ marginBottom: 48, maxWidth: 900 }}><h2>{t.title}</h2><FaqList faqs={list} /></section>
      })}
    </div>
  )
}
