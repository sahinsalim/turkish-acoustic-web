'use client'
import { useCallback, useSyncExternalStore } from 'react'

/** Fiyatsız “teklif listesi”: ziyaretçi birden fazla ürünü listeye ekleyip tek formla gönderir. */
export type QuoteItem = { productId: number; title: string; slug?: string; variant?: string; quantity?: string }
const KEY = 'ta-quote-list'
const listeners = new Set<() => void>()
let cache: QuoteItem[] | null = null

function read(): QuoteItem[] {
  if (cache) return cache
  try { cache = JSON.parse(localStorage.getItem(KEY) || '[]') } catch { cache = [] }
  return cache!
}
function write(items: QuoteItem[]) {
  cache = items
  localStorage.setItem(KEY, JSON.stringify(items))
  listeners.forEach((l) => l())
}
const EMPTY: QuoteItem[] = []

export function useQuoteList() {
  const items = useSyncExternalStore(
    (cb) => { listeners.add(cb); return () => listeners.delete(cb) },
    read,
    () => EMPTY,
  )
  const add = useCallback((it: QuoteItem) => {
    const cur = read().filter((x) => !(x.productId === it.productId && x.variant === it.variant))
    write([...cur, it])
  }, [])
  const remove = useCallback((i: number) => write(read().filter((_, idx) => idx !== i)), [])
  const update = useCallback((i: number, patch: Partial<QuoteItem>) => write(read().map((x, idx) => (idx === i ? { ...x, ...patch } : x))), [])
  const clear = useCallback(() => write([]), [])
  return { items, add, remove, update, clear }
}
