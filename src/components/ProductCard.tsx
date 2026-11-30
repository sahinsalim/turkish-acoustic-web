import Link from 'next/link'
import type { Product } from '@/payload-types'
import { firstImage, productPath } from '@/lib/payload'
import { Img } from './Img'

export function ProductCard({ product }: { product: Product }) {
  const variants = product.variants?.length || 0
  return (
    <Link href={productPath(product)} className="card">
      <div className="card-media"><Img media={firstImage(product.images)} label={product.title} /></div>
      <div className="card-body">
        <h3>{product.title}</h3>
        {product.summary && <p>{product.summary.length > 110 ? product.summary.slice(0, 107) + '…' : product.summary}</p>}
        <span className="card-more">{variants > 1 ? `${variants} seçenek · ` : ''}İncele ve teklif al →</span>
      </div>
    </Link>
  )
}
