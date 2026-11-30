import { mediaUrl } from '@/lib/payload'
import type { Media } from '@/payload-types'

/** Panelden gelen görsel; yoksa desenli yer tutucu. */
export function Img({ media, size = 'card', label, eager }: { media: unknown; size?: 'thumb' | 'card' | 'large'; label?: string; eager?: boolean }) {
  const url = mediaUrl(media, size)
  if (!url) return <div className="placeholder-art">{label || 'Görsel eklenecek'}</div>
  const m = media as Media
  return <img src={url} alt={m.alt || label || ''} loading={eager ? 'eager' : 'lazy'} decoding="async" width={m.width || undefined} height={m.height || undefined} />
}
