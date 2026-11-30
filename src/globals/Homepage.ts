import type { GlobalConfig } from 'payload'
import { loggedIn } from '../lib/access'

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'Ana sayfa',
  admin: { group: 'İçerik' },
  access: { read: () => true, update: loggedIn },
  fields: [
    {
      name: 'hero',
      type: 'group',
      label: 'İlk ekran',
      fields: [
        { name: 'eyebrow', type: 'text', label: 'Üst etiket', defaultValue: '2006’dan beri üretici · 35 ülkeye ihracat' },
        { name: 'title', type: 'text', label: 'Başlık', defaultValue: 'Gürültüyü kaynağında durdurun, sesi yönetin.' },
        { name: 'subtitle', type: 'textarea', label: 'Alt başlık', defaultValue: 'Akustik panel, sünger, ses bariyeri ve kabin çözümleri. Kendi fabrikamızda üretiyor, projenize uygun malzemeyi seçip ücretsiz teklif hazırlıyoruz.' },
        { name: 'primaryCta', type: 'text', label: 'Ana buton', defaultValue: 'Ücretsiz teklif al' },
        { name: 'secondaryCta', type: 'text', label: 'İkinci buton', defaultValue: 'Demoyu izle' },
        { name: 'videoUrl', type: 'text', label: 'Demo video (YouTube)', admin: { description: 'Boşsa “Demoyu izle” butonu ürünlere gider.' } },
      ],
    },
    { name: 'featuredCategories', type: 'relationship', relationTo: 'categories', hasMany: true, label: 'Öne çıkan kategoriler' },
    { name: 'featuredApplications', type: 'relationship', relationTo: 'applications', hasMany: true, label: 'Öne çıkan çözümler' },
    { name: 'faqs', type: 'relationship', relationTo: 'faqs', hasMany: true, label: 'Ana sayfa SSS' },
  ],
}
