import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container" style={{ padding: '96px 0' }}>
      <h1>Aradığınız sayfa bulunamadı</h1>
      <p className="lead muted">Sayfa taşınmış veya kaldırılmış olabilir. Ürünlere göz atın ya da bize sorun.</p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Link href="/urunler" className="btn btn--primary">Ürünler</Link>
        <Link href="/iletisim" className="btn btn--ghost">İletişim</Link>
      </div>
    </div>
  )
}
