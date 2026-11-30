'use client'
import Link from 'next/link'
import { useQuoteList } from './quoteList'
import { ListIcon } from './Icons'

export function QuoteBadge() {
  const { items } = useQuoteList()
  if (!items.length) return null
  return (
    <Link href="/teklif" className="btn btn--dark list-badge">
      <ListIcon size={18} /> Teklif listem ({items.length})
    </Link>
  )
}
