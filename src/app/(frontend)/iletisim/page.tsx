import type { Metadata } from 'next'
import { getSettings, waLink } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { LeadForm } from '@/components/LeadForm'
import { buildMeta } from '@/lib/meta'

export const metadata: Metadata = buildMeta({ title: 'İletişim', description: 'Turkish Acoustic iletişim bilgileri: telefon, WhatsApp, e-posta ve Sultanbeyli / İstanbul fabrika adresi.', path: '/iletisim' })

export default async function Contact() {
  const s = await getSettings()
  return (
    <div className="container" style={{ paddingBottom: 80 }}>
      <Breadcrumbs items={[{ name: 'İletişim', href: '/iletisim' }]} />
      <header className="page-head"><h1>İletişim</h1><p className="lead">Telefon, WhatsApp veya form: hangisi size kolaysa. {s.responsePromise}</p></header>
      <div className="grid grid-2" style={{ alignItems: 'start' }}>
        <div className="panel">
          <h2 style={{ fontSize: '1.3rem' }}>Bize yazın</h2>
          <LeadForm type="contact" submitLabel="Gönder" />
        </div>
        <div className="grid" style={{ gap: 16 }}>
          <div className="panel"><h3>Telefon</h3><p><a href={`tel:${s.phoneHref}`}>{s.phone}</a>{s.landline && <><br />{s.landline}</>}</p><a className="btn btn--wa btn--sm" href={waLink(s.whatsapp, 'Merhaba, bilgi almak istiyorum.')} target="_blank" rel="noopener noreferrer">WhatsApp’tan yazın</a></div>
          <div className="panel"><h3>Adres</h3><p style={{ whiteSpace: 'pre-line' }}>{s.address}</p>{s.mapUrl && <a href={s.mapUrl} target="_blank" rel="noopener" style={{ color: 'var(--red)' }}>Haritada aç →</a>}</div>
          <div className="panel"><h3>E-posta ve saatler</h3><p><a href={`mailto:${s.email}`}>{s.email}</a><br />{s.hours}</p></div>
        </div>
      </div>
    </div>
  )
}
