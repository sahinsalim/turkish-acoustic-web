import Link from 'next/link'
import type { Category } from '@/payload-types'
import { Img } from './Img'

export function CategoryCard({ category, href, count }: { category: Category; href: string; count?: number }) {
  return (
    <Link href={href} className="card">
      <div className="card-media"><Img media={category.image} label={category.title} /></div>
      <div className="card-body">
        <h3>{category.title}</h3>
        {category.tagline && <p>{category.tagline}</p>}
        <span className="card-more">{count ? `${count} alt grup · ` : ''}Kategoriyi incele →</span>
      </div>
    </Link>
  )
}
