import type { Field } from 'payload'

/** Sayfa bazında SEO alanları. Boş bırakılırsa şablon başlık/özetten üretir. */
export const seoField: Field = {
  name: 'seo',
  type: 'group',
  label: 'SEO',
  admin: { position: 'sidebar' },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Başlık (title)',
      maxLength: 70,
      admin: { description: 'En fazla ~60 karakter. Boşsa sayfa başlığı kullanılır.' },
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Açıklama (meta description)',
      maxLength: 170,
      admin: { description: '140–160 karakterlik, cümle halinde bir açıklama.' },
    },
    { name: 'image', type: 'upload', relationTo: 'media', label: 'Paylaşım görseli' },
    { name: 'noindex', type: 'checkbox', label: 'Arama motorlarından gizle', defaultValue: false },
  ],
}
