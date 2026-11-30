import Link from 'next/link'
import { getAllCategories, getSettings, categoryPath, idOf } from '@/lib/payload'

export async function Footer() {
  const [cats, s] = await Promise.all([getAllCategories(), getSettings()])
  const roots = cats.filter((c) => idOf(c.parent) == null)
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <h4>{s.companyName}</h4>
            <p>{s.foundedYear}’dan beri akustik ve ses yalıtımı ürünleri üretiyoruz. {s.exportCountries} ülkeye ihracat, kendi üretim tesisimiz ve proje bazlı danışmanlık.</p>
            <p style={{ whiteSpace: 'pre-line' }}>{s.address}</p>
            <p><a href={`tel:${s.phoneHref}`}>{s.phone}</a><br /><a href={`mailto:${s.email}`}>{s.email}</a><br />{s.hours}</p>
          </div>
          <div>
            <h4>Ürünler</h4>
            <ul>{roots.map((c) => <li key={c.id}><Link href={categoryPath(c, cats)}>{c.title}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Kaynaklar</h4>
            <ul>
              <li><Link href="/cozumler">Çözümler</Link></li>
              <li><Link href="/projeler">Projeler</Link></li>
              <li><Link href="/rehber">Rehber</Link></li>
              <li><Link href="/sss">Sık sorulan sorular</Link></li>
            </ul>
          </div>
          <div>
            <h4>Kurumsal</h4>
            <ul>
              <li><Link href="/hakkimizda">Hakkımızda</Link></li>
              <li><Link href="/iletisim">İletişim</Link></li>
              <li><Link href="/teklif">Teklif al</Link></li>
              <li><Link href="/kvkk">KVKK aydınlatma metni</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} {s.legalName}</span>
          <span>Fiyatlar talep üzerine verilir.</span>
        </div>
      </div>
    </footer>
  )
}
