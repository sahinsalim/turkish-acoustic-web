import type { Metadata } from 'next'
import { getSettings } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { LeadForm } from '@/components/LeadForm'
import { QuoteListEditor } from '@/components/QuoteListEditor'
import { buildMeta } from '@/lib/meta'

export const metadata: Metadata = buildMeta({ title: 'Ücretsiz Teklif Al', description: 'Akustik ve ses yalıtımı ürünleri için ücretsiz teklif isteyin. Mesai saatlerinde 15 dakika içinde dönüş.', path: '/teklif' })

export default async function QuotePage() {
  const s = await getSettings()
  return (
    <div className="container" style={{ paddingBottom: 80 }}>
      <Breadcrumbs items={[{ name: 'Teklif al', href: '/teklif' }]} />
      <header className="page-head"><h1>Ücretsiz teklif alın</h1><p className="lead">{s.responsePromise} Ürün listenizi veya projenizi yazın, fiyatı ve teslim süresini iletelim.</p></header>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.3fr) minmax(0, 1fr)', gap: 40 }} className="quote-grid">
        <div className="panel">
          <h2 style={{ fontSize: '1.3rem' }}>Teklif listeniz</h2>
          <QuoteListEditor />
          <LeadForm type="quote" withList />
        </div>
        <aside>
          <div className="panel" style={{ marginBottom: 20 }}>
            <h3>Hemen konuşmak ister misiniz?</h3>
            <p className="muted">{s.hours}</p>
            <a className="btn btn--dark btn--block" href={`tel:${s.phoneHref}`}>{s.phone}</a>
          </div>
          <div className="panel">
            <h3>Nasıl çalışıyoruz?</h3>
            <ol style={{ paddingLeft: 18, margin: 0 }}>
              <li>Talebinizi alır, sizi arayıp ihtiyacı netleştiririz.</li>
              <li>Ölçü ve kullanım alanına göre doğru ürünü öneririz.</li>
              <li>Fiyat ve teslim süresini yazılı iletiriz.</li>
              <li>İsterseniz montajı da ekibimiz yapar.</li>
            </ol>
          </div>
        </aside>
      </div>
    </div>
  )
}
