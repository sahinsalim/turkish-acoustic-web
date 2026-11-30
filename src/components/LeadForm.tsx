'use client'
import { useActionState, useEffect, useState } from 'react'
import Link from 'next/link'
import { submitLead, type LeadResult } from '@/app/(frontend)/actions'
import { useQuoteList } from './quoteList'

type Props = {
  type?: 'quote' | 'callback' | 'contact' | 'survey'
  compact?: boolean
  withList?: boolean
  presetItem?: { productId: number; title: string; variant?: string }
  submitLabel?: string
  dark?: boolean
}

/** Tüm talep formları için tek bileşen. Gönderimde talep kaydedilir ve WhatsApp mesajı açılır. */
export function LeadForm({ type = 'quote', compact, withList, presetItem, submitLabel, dark }: Props) {
  const [state, action, pending] = useActionState<LeadResult | null, FormData>(submitLead, null)
  const { items, clear } = useQuoteList()
  const [track, setTrack] = useState<Record<string, string>>({})

  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const t: Record<string, string> = { sourcePage: window.location.pathname }
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'gclid']) {
      const v = q.get(k) || sessionStorage.getItem(k)
      if (v) { t[k] = v; sessionStorage.setItem(k, v) }
    }
    setTrack(t)
  }, [])

  useEffect(() => {
    if (state?.ok) {
      if (withList) clear()
      window.open(state.waUrl, '_blank', 'noopener')
    }
  }, [state, withList, clear])

  if (state?.ok) {
    return (
      <div className="form-success" role="status">
        <strong>Talebiniz alındı, teşekkürler.</strong>
        <p style={{ margin: '6px 0 10px' }}>Ekibimiz en kısa sürede sizi arayacak. WhatsApp penceresi açılmadıysa mesajı buradan gönderebilirsiniz:</p>
        <a className="btn btn--wa btn--sm" href={state.waUrl} target="_blank" rel="noopener noreferrer">WhatsApp’tan gönder</a>
      </div>
    )
  }

  const listItems = withList ? items : presetItem ? [presetItem] : []

  return (
    <form action={action} className="form" style={dark ? { color: '#fff' } : undefined}>
      <input type="hidden" name="type" value={type} />
      <input type="hidden" name="items" value={JSON.stringify(listItems)} />
      {Object.entries(track).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <label className="hp" aria-hidden="true">Web sitesi<input name="website" tabIndex={-1} autoComplete="off" /></label>

      {presetItem && (
        <div className="chip chip--red">{presetItem.title}{presetItem.variant ? ` · ${presetItem.variant}` : ''}</div>
      )}

      <div className={compact ? 'form' : 'form-row'}>
        <div className="field"><label htmlFor={`n-${type}`}>Ad soyad</label><input id={`n-${type}`} name="name" required autoComplete="name" /></div>
        <div className="field"><label htmlFor={`p-${type}`}>Telefon</label><input id={`p-${type}`} name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="05xx xxx xx xx" /></div>
      </div>

      {type === 'callback' && (
        <div className="field"><label htmlFor="pt">Size ne zaman ulaşalım?</label>
          <select id="pt" name="preferredTime" defaultValue="Hemen">
            <option>Hemen</option><option>Bugün öğleden sonra</option><option>Yarın sabah</option><option>Akşam 17:00 sonrası</option>
          </select>
        </div>
      )}

      {!compact && type !== 'callback' && (
        <>
          <div className="form-row">
            <div className="field"><label htmlFor="em">E-posta (isteğe bağlı)</label><input id="em" name="email" type="email" autoComplete="email" /></div>
            <div className="field"><label htmlFor="ct">Şehir</label><input id="ct" name="city" autoComplete="address-level2" /></div>
          </div>
          {type === 'quote' || type === 'survey' ? (
            <div className="form-row">
              <div className="field"><label htmlFor="ar">Yaklaşık alan (m²)</label><input id="ar" name="area" inputMode="decimal" /></div>
              <div className="field"><label htmlFor="co">Firma (isteğe bağlı)</label><input id="co" name="company" autoComplete="organization" /></div>
            </div>
          ) : null}
          <div className="field"><label htmlFor="ms">Projenizi kısaca anlatın</label><textarea id="ms" name="message" placeholder="Örn. 30 m² toplantı odasında yankı var, duvar ve tavan için çözüm arıyoruz." /></div>
        </>
      )}

      <label className="check"><input type="checkbox" name="kvkk" required /> <span><Link href="/kvkk" target="_blank" style={{ textDecoration: 'underline' }}>KVKK aydınlatma metnini</Link> okudum, talebim için benimle iletişime geçilmesini kabul ediyorum.</span></label>
      {!compact && <label className="check"><input type="checkbox" name="marketing" /> <span>Kampanya ve yeniliklerden haberdar olmak istiyorum.</span></label>}

      {state && !state.ok && <div className="form-error" role="alert">{state.error}</div>}
      <button className="btn btn--primary btn--block" disabled={pending}>{pending ? 'Gönderiliyor…' : submitLabel || (type === 'callback' ? 'Beni arayın' : 'Teklif iste')}</button>
      <p className="form-note" style={dark ? { color: '#b9bcc2' } : undefined}>Fiyat bilgisi ve teklif ücretsizdir. Bilgileriniz sadece talebiniz için kullanılır.</p>
    </form>
  )
}
