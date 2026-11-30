import Link from 'next/link'
import type { Metadata } from 'next'
import { payload, getAllCategories, getHomepage, getSettings, categoryPath, idOf } from '@/lib/payload'
import type { Application, Category, Product } from '@/payload-types'
import { SoundWave } from '@/components/SoundWave'
import { Marquee } from '@/components/Marquee'
import { CategoryCard } from '@/components/CategoryCard'
import { ProductCard } from '@/components/ProductCard'
import { FaqList } from '@/components/FaqList'
import { LeadForm } from '@/components/LeadForm'
import { ArrowIcon, GearIcon, HomeIcon, MicIcon, OfficeIcon, PlayIcon } from '@/components/Icons'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const SEGMENTS = [
  { key: 'bina', title: 'Ev ve bina', text: 'Komşu sesi, ayak sesi, ortak duvar', Icon: HomeIcon },
  { key: 'ofis', title: 'Ofis ve kurumsal', text: 'Yankı, gizlilik, açık ofis gürültüsü', Icon: OfficeIcon },
  { key: 'salon', title: 'Stüdyo ve salonlar', text: 'Kayıt odası, sinema, konferans', Icon: MicIcon },
  { key: 'endustri', title: 'Endüstri ve makine', text: 'Jeneratör, kompresör, makine dairesi', Icon: GearIcon },
] as const

export default async function Home() {
  const p = await payload()
  const [home, s, cats, partners, apps, featured] = await Promise.all([
    getHomepage(),
    getSettings(),
    getAllCategories(),
    p.find({ collection: 'partners', limit: 40, sort: 'order', depth: 1 }),
    p.find({ collection: 'applications', limit: 100, sort: 'order', depth: 0 }),
    p.find({ collection: 'products', where: { featured: { equals: true } }, limit: 8, sort: 'order', depth: 1 }),
  ])

  const roots = cats.filter((c) => idOf(c.parent) == null)
  const featuredCats = ((home.featuredCategories || []).filter((c) => typeof c === 'object') as Category[]).length
    ? (home.featuredCategories as Category[])
    : roots.slice(0, 6)
  const countFor = (c: Category) => cats.filter((x) => idOf(x.parent) === c.id).length
  const hero = home.hero || {}
  const years = s.foundedYear ? new Date().getFullYear() - s.foundedYear : null
  const bySeg = (k: string) => (apps.docs as Application[]).filter((a) => a.segment === k).slice(0, 3)
  const title = hero.title || 'Gürültüyü kaynağında durdurun, sesi yönetin.'
  const [t1, ...rest] = title.split(',')

  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              {hero.eyebrow && <div className="eyebrow">{hero.eyebrow}</div>}
              <h1>{rest.length ? (<>{t1},<span>{rest.join(',')}</span></>) : title}</h1>
              <p className="hero-sub">{hero.subtitle}</p>
              <div className="hero-cta">
                <Link href="/teklif" className="btn btn--primary">{hero.primaryCta || 'Ücretsiz teklif al'} <ArrowIcon size={18} /></Link>
                {hero.videoUrl ? (
                  <a href={hero.videoUrl} target="_blank" rel="noopener noreferrer" className="btn btn--ghost"><PlayIcon size={18} /> {hero.secondaryCta || 'Demoyu izle'}</a>
                ) : (
                  <Link href="/urunler" className="btn btn--ghost">Ürünleri incele</Link>
                )}
              </div>
              <div className="hero-trust">
                <span><b>Kendi üretimimiz</b> · Sultanbeyli fabrika</span>
                <span><b>Ücretsiz</b> keşif ve teklif</span>
              </div>
            </div>
            <div className="wave-card">
              <SoundWave />
              <span className="wave-label wave-label--l">Gürültü</span>
              <span className="wave-label wave-label--r">Konfor</span>
              <p className="wave-caption">Doğru akustik malzeme, ses enerjisini emer ve yayılmasını keser.</p>
            </div>
          </div>
          <div className="stats">
            {years ? <div className="stat"><b>{years}+ yıl</b><span>üretim tecrübesi</span></div> : null}
            {s.exportCountries ? <div className="stat"><b>{s.exportCountries} ülke</b><span>ihracat</span></div> : null}
            {s.customers ? <div className="stat"><b>{s.customers.toLocaleString('tr-TR')}+</b><span>müşteri</span></div> : null}
            <div className="stat"><b>15 dk</b><span>içinde fiyat dönüşü</span></div>
          </div>
        </div>
      </section>

      <div style={{ marginTop: 'clamp(40px, 6vw, 72px)' }}>
        <Marquee partners={partners.docs} />
      </div>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Sorununuzdan başlayın</div>
              <h2>Hangi gürültüyle mücadele ediyorsunuz?</h2>
            </div>
            <p>Ürün adını bilmeniz gerekmiyor. Ortamınızı seçin, size uygun çözümü ve malzemeyi gösterelim.</p>
          </div>
          <div className="segments">
            {SEGMENTS.map(({ key, title, text, Icon }) => (
              <Link key={key} href={`/cozumler#${key}`} className="segment">
                <span className="icon"><Icon size={22} /></span>
                <h3 style={{ margin: 0 }}>{title}</h3>
                <p className="muted" style={{ margin: 0, fontSize: '.92rem' }}>{text}</p>
                <ul>{bySeg(key).map((a) => <li key={a.id}>{a.title}</li>)}</ul>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <div className="section-head">
            <div>
              <div className="eyebrow">Ürün grupları</div>
              <h2>Akustik ve ses yalıtımında ihtiyacınız olan her şey</h2>
            </div>
            <Link href="/urunler" className="btn btn--ghost">Tüm ürünler <ArrowIcon size={18} /></Link>
          </div>
          <div className="grid grid-3">
            {featuredCats.map((c) => <CategoryCard key={c.id} category={c} href={categoryPath(c, cats)} count={countFor(c) || undefined} />)}
          </div>
        </div>
      </section>

      {featured.docs.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <div className="eyebrow">Çok tercih edilenler</div>
                <h2>Öne çıkan ürünler</h2>
              </div>
            </div>
            <div className="grid grid-4">
              {(featured.docs as Product[]).map((pr) => <ProductCard key={pr.id} product={pr} />)}
            </div>
          </div>
        </section>
      )}

      <section className="section section--ink">
        <div className="container cta-band">
          <div>
            <div className="eyebrow">Beni arayın</div>
            <h2>Fiyatı merak ediyorsanız, 15 dakikada arayalım.</h2>
            <p style={{ color: '#b9bcc2' }}>Numaranızı bırakın; uzmanımız ölçü ve ihtiyacınızı dinleyip doğru malzemeyi ve fiyatı aynı gün iletsin. {s.responsePromise}</p>
          </div>
          <div className="panel" style={{ color: 'var(--ink)' }}>
            <LeadForm type="callback" compact />
          </div>
        </div>
      </section>

      {(home.faqs || []).length > 0 && (
        <section className="section">
          <div className="container" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 2fr)', gap: 40 }}>
            <div>
              <div className="eyebrow">Merak edilenler</div>
              <h2>Sık sorulan sorular</h2>
              <p className="muted">Cevabını bulamadığınız soruyu WhatsApp’tan sorabilirsiniz.</p>
              <Link href="/sss" className="btn btn--ghost btn--sm">Tüm sorular</Link>
            </div>
            <FaqList faqs={home.faqs} />
          </div>
        </section>
      )}
    </>
  )
}
