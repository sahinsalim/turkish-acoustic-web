import type { Metadata } from 'next'
import { getSettings } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'

export const metadata: Metadata = { title: 'KVKK Aydınlatma Metni', alternates: { canonical: '/kvkk' } }

export default async function Kvkk() {
  const s = await getSettings()
  return (
    <div className="container" style={{ paddingBottom: 80 }}>
      <Breadcrumbs items={[{ name: 'KVKK aydınlatma metni', href: '/kvkk' }]} />
      <header className="page-head"><h1>KVKK aydınlatma metni</h1></header>
      <div className="prose">
        <p><strong>Taslak metin: yayından önce firmanın hukuk danışmanı tarafından kontrol edilmelidir.</strong></p>
        <p>Veri sorumlusu: {s.legalName}, {s.address}.</p>
        <p>Web sitemizdeki formlar aracılığıyla paylaştığınız ad, telefon, e-posta, şehir ve talep içeriği; talebinize dönüş yapmak, teklif hazırlamak ve müşteri ilişkilerini yürütmek amacıyla, 6698 sayılı Kanun’un 5. maddesindeki “sözleşmenin kurulması” ve “meşru menfaat” hukuki sebeplerine dayanılarak işlenir.</p>
        <p>Verileriniz, talebinizin karşılanması için satış ekibimizle ve iletişim için kullandığımız hizmet sağlayıcılarla (ör. barındırma, e-posta ve mesajlaşma hizmetleri) paylaşılabilir.</p>
        <p>Kanun’un 11. maddesindeki haklarınız için <a href={`mailto:${s.email}`}>{s.email}</a> adresine başvurabilirsiniz.</p>
      </div>
    </div>
  )
}
