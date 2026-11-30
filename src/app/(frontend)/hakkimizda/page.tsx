import type { Metadata } from 'next'
import Link from 'next/link'
import { getSettings } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { buildMeta } from '@/lib/meta'

export const metadata: Metadata = buildMeta({ title: 'Hakkımızda', description: '2006’dan beri İstanbul Sultanbeyli’de akustik sünger, panel ve ses yalıtım malzemesi üretiyoruz; 35 ülkeye ihracat yapıyoruz.', path: '/hakkimizda' })

export default async function About() {
  const s = await getSettings()
  return (
    <div className="container" style={{ paddingBottom: 80 }}>
      <Breadcrumbs items={[{ name: 'Hakkımızda', href: '/hakkimizda' }]} />
      <header className="page-head"><h1>Hakkımızda</h1><p className="lead">{s.legalName}, {s.foundedYear} yılından bu yana akustik ve ses yalıtımı ürünleri üretiyor.</p></header>
      <div className="prose">
        <p>Sultanbeyli’deki üretim tesisimizde akustik sünger, panel ve yalıtım ürünleri üretiyor; dünya markalarının akustik kumaş ve malzemelerini projelere uyguluyoruz. Bugün {s.exportCountries} ülkeye ihracat yapıyor, {s.customers?.toLocaleString('tr-TR')}’i aşkın müşteriye hizmet veriyoruz.</p>
        <p><em>Bu sayfanın metni firma ile birlikte güncellenecek: üretim kapasitesi, ekip, sertifikalar ve tesis fotoğrafları.</em></p>
        <p><Link href="/teklif" className="btn btn--primary">Teklif alın</Link></p>
      </div>
    </div>
  )
}
