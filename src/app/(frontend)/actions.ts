'use server'
import { headers } from 'next/headers'
import { payload, getSettings, waLink } from '@/lib/payload'

export type LeadResult = { ok: true; waUrl: string } | { ok: false; error: string }

type Item = { productId?: number; title: string; variant?: string; quantity?: string }

const clean = (v: FormDataEntryValue | null, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

const TYPE_LABEL: Record<string, string> = { quote: 'Teklif talebi', callback: 'Beni arayın talebi', contact: 'İletişim mesajı', survey: 'Keşif talebi' }

/**
 * Form işleyicisi: talebi veritabanına kaydeder ve satış ekibine iletilecek WhatsApp mesaj linkini döndürür.
 * v2: burada ayrıca ilgili çalışanlara e-posta gönderilecek (Site ayarları > Talepler).
 */
export async function submitLead(_prev: LeadResult | null, form: FormData): Promise<LeadResult> {
  // Bot tuzağı: gerçek kullanıcı bu alanı görmez.
  if (clean(form.get('website'))) return { ok: false, error: 'Gönderim reddedildi.' }

  const type = (['quote', 'callback', 'contact', 'survey'].includes(clean(form.get('type'))) ? clean(form.get('type')) : 'quote') as
    'quote' | 'callback' | 'contact' | 'survey'
  const name = clean(form.get('name'), 120)
  const phone = clean(form.get('phone'), 40)
  const email = clean(form.get('email'), 160)
  const message = clean(form.get('message'), 3000)
  const kvkk = form.get('kvkk') === 'on'

  if (name.length < 2) return { ok: false, error: 'Lütfen adınızı yazın.' }
  if (phone.replace(/\D/g, '').length < 10) return { ok: false, error: 'Lütfen geçerli bir telefon numarası yazın.' }
  if (!kvkk) return { ok: false, error: 'Devam etmek için KVKK aydınlatma metnini onaylayın.' }

  let items: Item[] = []
  try {
    const raw = clean(form.get('items'), 20000)
    if (raw) items = (JSON.parse(raw) as Item[]).slice(0, 50)
  } catch {
    items = []
  }

  const h = await headers()
  const p = await payload()
  await p.create({
    collection: 'leads',
    overrideAccess: true,
    data: {
      type,
      status: 'new',
      name,
      phone,
      email: email || undefined,
      company: clean(form.get('company'), 160) || undefined,
      city: clean(form.get('city'), 80) || undefined,
      area: clean(form.get('area'), 40) || undefined,
      preferredTime: clean(form.get('preferredTime'), 80) || undefined,
      message: message || undefined,
      items: items.map((i) => ({
        product: typeof i.productId === 'number' ? i.productId : undefined,
        productTitle: String(i.title || '').slice(0, 200),
        variant: i.variant ? String(i.variant).slice(0, 120) : undefined,
        quantity: i.quantity ? String(i.quantity).slice(0, 40) : undefined,
      })),
      tracking: {
        sourcePage: clean(form.get('sourcePage'), 300) || undefined,
        referrer: (h.get('referer') || '').slice(0, 300) || undefined,
        utmSource: clean(form.get('utm_source'), 120) || undefined,
        utmMedium: clean(form.get('utm_medium'), 120) || undefined,
        utmCampaign: clean(form.get('utm_campaign'), 160) || undefined,
        gclid: clean(form.get('gclid'), 200) || undefined,
      },
      kvkkConsent: kvkk,
      marketingConsent: form.get('marketing') === 'on',
    },
  })

  const settings = await getSettings()
  const lines = [
    `*${TYPE_LABEL[type]}* (web sitesi)`,
    `Ad: ${name}`,
    `Telefon: ${phone}`,
    email && `E-posta: ${email}`,
    clean(form.get('city')) && `Şehir: ${clean(form.get('city'))}`,
    clean(form.get('area')) && `Alan: ${clean(form.get('area'))} m²`,
    clean(form.get('preferredTime')) && `Uygun saat: ${clean(form.get('preferredTime'))}`,
    items.length > 0 && `Ürünler:\n${items.map((i) => `- ${i.title}${i.variant ? ` (${i.variant})` : ''}${i.quantity ? ` × ${i.quantity}` : ''}`).join('\n')}`,
    message && `Mesaj: ${message}`,
  ].filter(Boolean)

  return { ok: true, waUrl: waLink(settings.whatsapp, lines.join('\n')) }
}
