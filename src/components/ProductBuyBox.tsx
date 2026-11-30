'use client'
import { useState } from 'react'
import { useQuoteList } from './quoteList'
import { WaIcon, PhoneIcon } from './Icons'

type Variant = { id?: string | null; label: string; thickness?: string | null; dimensions?: string | null; color?: string | null }

export function ProductBuyBox(props: {
  productId: number
  title: string
  slug: string
  variants: Variant[]
  whatsapp: string
  phoneHref: string
  phone: string
  responsePromise?: string | null
}) {
  const { productId, title, slug, variants, whatsapp, phoneHref, phone, responsePromise } = props
  const [sel, setSel] = useState<number>(0)
  const [added, setAdded] = useState(false)
  const { add } = useQuoteList()
  const variant = variants[sel]?.label

  const wa = `https://wa.me/${whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
    `Merhaba, "${title}"${variant ? ` (${variant})` : ''} için fiyat ve teslim bilgisi almak istiyorum.`,
  )}`

  return (
    <>
      {variants.length > 0 && (
        <div>
          <div style={{ fontWeight: 650, fontSize: '.9rem', marginBottom: 8 }}>Seçenek</div>
          <div className="variant-select" role="group" aria-label="Ürün seçeneği">
            {variants.map((v, i) => (
              <button key={v.id || i} type="button" aria-pressed={i === sel} onClick={() => { setSel(i); setAdded(false) }}>{v.label}</button>
            ))}
          </div>
        </div>
      )}
      <div className="price-note">
        <PhoneIcon size={18} />
        <span><b>Fiyatı size özel hazırlıyoruz.</b> {responsePromise || 'Ölçü ve miktara göre teklif hazırlıyoruz.'}</span>
      </div>
      <div className="cta-stack">
        <a className="btn btn--primary" href={`#teklif`}>Bu ürün için teklif iste</a>
        <a className="btn btn--wa" href={wa} target="_blank" rel="noopener noreferrer"><WaIcon size={18} /> WhatsApp</a>
        <button type="button" className="btn btn--ghost" onClick={() => { add({ productId, title, slug, variant }); setAdded(true) }}>
          {added ? 'Listeye eklendi ✓' : 'Listeme ekle'}
        </button>
      </div>
      <a href={`tel:${phoneHref}`} className="muted" style={{ fontSize: '.9rem' }}>veya hemen arayın: <b style={{ color: 'var(--ink)' }}>{phone}</b></a>
    </>
  )
}
