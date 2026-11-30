'use client'
import Link from 'next/link'
import { useQuoteList } from './quoteList'

export function QuoteListEditor() {
  const { items, remove, update } = useQuoteList()
  if (!items.length) {
    return <p className="muted">Listeniz boş. Ürün sayfalarındaki <b>“Listeme ekle”</b> butonuyla birden fazla ürünü tek talepte toplayabilirsiniz. İsterseniz listesiz de teklif isteyebilirsiniz.</p>
  }
  return (
    <div className="table-wrap" style={{ marginBottom: 20 }}>
      <table className="data">
        <thead><tr><th>Ürün</th><th>Seçenek</th><th>Miktar</th><th /></tr></thead>
        <tbody>
          {items.map((it, i) => (
            <tr key={`${it.productId}-${it.variant}-${i}`}>
              <td>{it.slug ? <Link href={`/urun/${it.slug}`}>{it.title}</Link> : it.title}</td>
              <td>{it.variant || '—'}</td>
              <td><input aria-label="Miktar" value={it.quantity || ''} onChange={(e) => update(i, { quantity: e.target.value })} placeholder="örn. 40 m²" style={{ width: 110, padding: '6px 8px', border: '1px solid var(--line)', borderRadius: 8 }} /></td>
              <td><button type="button" onClick={() => remove(i)} className="btn btn--ghost btn--sm">Kaldır</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
