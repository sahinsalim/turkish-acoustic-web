import type { Metadata } from 'next'
import { getAllCategories, categoryPath, idOf } from '@/lib/payload'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { CategoryCard } from '@/components/CategoryCard'
import { buildMeta } from '@/lib/meta'

export const metadata: Metadata = buildMeta({
  title: 'Ürünler: Akustik Panel, Sünger, Ses Yalıtım Malzemeleri',
  description: 'Akustik sünger, akustik panel, ses yalıtım bariyeri, akustik kabin ve kumaş ürünlerimizin tamamı. Fiyat için ücretsiz teklif isteyin.',
  path: '/urunler',
})

export default async function ProductsIndex() {
  const cats = await getAllCategories()
  const roots = cats.filter((c) => idOf(c.parent) == null)
  return (
    <div className="container">
      <Breadcrumbs items={[{ name: 'Ürünler', href: '/urunler' }]} />
      <header className="page-head">
        <h1>Ürünlerimiz</h1>
        <p className="lead">Kendi tesisimizde ürettiğimiz ve dünya markalarından temin ettiğimiz tüm akustik ve ses yalıtımı ürünleri. Doğru ürünü seçmekte zorlanıyorsanız <a href="/cozumler" style={{ color: 'var(--red)' }}>çözümler</a> sayfasından başlayın.</p>
      </header>
      {roots.map((r) => {
        const subs = cats.filter((c) => idOf(c.parent) === r.id)
        return (
          <section key={r.id} style={{ marginBottom: 56 }}>
            <div className="section-head" style={{ marginBottom: 20 }}>
              <h2 style={{ margin: 0 }}><a href={categoryPath(r, cats)}>{r.title}</a></h2>
              {r.tagline && <p>{r.tagline}</p>}
            </div>
            <div className="grid grid-4">
              {(subs.length ? subs : [r]).map((c) => <CategoryCard key={c.id} category={c} href={categoryPath(c, cats)} />)}
            </div>
          </section>
        )
      })}
    </div>
  )
}
