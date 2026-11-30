import Link from 'next/link'
import { getSettings, waLink } from '@/lib/payload'
import { PhoneIcon, WaIcon } from './Icons'

/** Mobilde sabit alt bar: Ara · WhatsApp · Teklif. */
export async function MobileBar() {
  const s = await getSettings()
  return (
    <div className="mobile-bar">
      <a className="btn btn--ghost" href={`tel:${s.phoneHref}`}><PhoneIcon size={18} /> Ara</a>
      <a className="btn btn--wa" href={waLink(s.whatsapp, 'Merhaba, ürünleriniz hakkında bilgi almak istiyorum.')} target="_blank" rel="noopener noreferrer"><WaIcon size={18} /> WhatsApp</a>
      <Link className="btn btn--primary" href="/teklif">Teklif al</Link>
    </div>
  )
}
