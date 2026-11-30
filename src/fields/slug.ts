import type { Field } from 'payload'
import { slugify } from '../lib/slugify'

/** Başlıktan otomatik üretilen, elle değiştirilebilen benzersiz slug alanı. */
export const slugField = (source = 'title'): Field => ({
  name: 'slug',
  type: 'text',
  label: 'URL (slug)',
  required: true,
  unique: true,
  index: true,
  admin: {
    position: 'sidebar',
    description: 'Boş bırakılırsa başlıktan otomatik oluşturulur. Yayındaki bir sayfanın slug’ı değişirse eski adres için Yönlendirme ekleyin.',
  },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (typeof value === 'string' && value.trim()) return slugify(value)
        const src = data?.[source]
        return typeof src === 'string' ? slugify(src) : value
      },
    ],
  },
})
