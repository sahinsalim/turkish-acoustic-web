import Link from 'next/link'
import { getAllCategories, getSettings, categoryPath, idOf, mediaUrl } from '@/lib/payload'
import { TextLogo } from './Logo'
import { MenuIcon, PhoneIcon } from './Icons'

export async function Header() {
  const [cats, s] = await Promise.all([getAllCategories(), getSettings()])
  const roots = cats.filter((c) => idOf(c.parent) == null)
  const logo = mediaUrl(s.logo)
  return (
    <>
      <div className="topbar">
        <div className="container">
          <span className="hide-sm">{s.hours}</span>
          <span style={{ display: 'flex', gap: 18 }}>
            <a href={`tel:${s.phoneHref}`}>{s.phone}</a>
            <a href={`mailto:${s.email}`} className="hide-sm">{s.email}</a>
          </span>
        </div>
      </div>
      <header className="header">
        <div className="container">
          <Link href="/" className="logo" aria-label={`${s.companyName} ana sayfa`}>
            {logo ? <img src={logo} alt={s.companyName || 'Turkish Acoustic'} style={{ height: 38, width: 'auto' }} /> : <TextLogo />}
          </Link>
          <nav className="nav" aria-label="Ana menü">
            <details className="nav-drop">
              <summary>Ürünler</summary>
              <div className="mega">
                {roots.map((c) => (
                  <Link key={c.id} href={categoryPath(c, cats)}>
                    <strong>{c.title}</strong>
                    {c.tagline && <small>{c.tagline}</small>}
                  </Link>
                ))}
                <Link href="/urunler"><strong>Tüm ürünler →</strong></Link>
              </div>
            </details>
            <Link href="/cozumler">Çözümler</Link>
            <Link href="/projeler">Projeler</Link>
            <Link href="/rehber">Rehber</Link>
            <Link href="/hakkimizda">Hakkımızda</Link>
            <Link href="/iletisim">İletişim</Link>
          </nav>
          <div className="header-cta">
            <a href={`tel:${s.phoneHref}`} className="header-phone"><PhoneIcon size={16} /> {s.phone}</a>
            <Link href="/teklif" className="btn btn--primary btn--sm">Teklif al</Link>
          </div>
          <details className="menu-toggle">
            <summary aria-label="Menüyü aç"><MenuIcon size={26} /></summary>
            <div className="mobile-menu">
              <Link href="/urunler">Ürünler</Link>
              {roots.map((c) => <Link key={c.id} href={categoryPath(c, cats)} style={{ paddingLeft: 16, fontWeight: 500 }}>{c.title}</Link>)}
              <Link href="/cozumler">Çözümler</Link>
              <Link href="/projeler">Projeler</Link>
              <Link href="/rehber">Rehber</Link>
              <Link href="/sss">Sık sorulan sorular</Link>
              <Link href="/hakkimizda">Hakkımızda</Link>
              <Link href="/iletisim">İletişim</Link>
            </div>
          </details>
        </div>
      </header>
    </>
  )
}
