import Link from 'next/link'
import { JsonLd } from '@/lib/jsonld'
import { siteUrl } from '@/lib/payload'

export type Crumb = { name: string; href: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: 'Ana sayfa', href: '/' }, ...items]
  return (
    <>
      <nav className="breadcrumb" aria-label="Sayfa konumu">
        {all.map((c, i) => (
          <span key={c.href} style={{ display: 'contents' }}>
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === all.length - 1 ? <span aria-current="page">{c.name}</span> : <Link href={c.href}>{c.name}</Link>}
          </span>
        ))}
      </nav>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: siteUrl + c.href })),
        }}
      />
    </>
  )
}
