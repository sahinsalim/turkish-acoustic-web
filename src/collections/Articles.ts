import type { CollectionConfig } from 'payload'
import { loggedIn, publishedOrLoggedIn } from '../lib/access'
import { slugField } from '../fields/slug'
import { seoField } from '../fields/seo'

export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: { singular: 'Rehber yazısı', plural: 'Rehber' },
  admin: { group: 'İçerik', useAsTitle: 'title', defaultColumns: ['title', 'kind', 'publishedAt', '_status'] },
  versions: { drafts: true },
  access: { read: publishedOrLoggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  defaultSort: '-publishedAt',
  fields: [
    { name: 'title', type: 'text', label: 'Başlık', required: true },
    slugField(),
    {
      name: 'kind',
      type: 'select',
      label: 'Tür',
      defaultValue: 'rehber',
      admin: { position: 'sidebar' },
      options: [
        { label: 'Rehber', value: 'rehber' },
        { label: 'Teknik', value: 'teknik' },
        { label: 'Soru-cevap', value: 'sss' },
      ],
    },
    { name: 'publishedAt', type: 'date', label: 'Yayın tarihi', admin: { position: 'sidebar' } },
    { name: 'author', type: 'text', label: 'Yazar', admin: { position: 'sidebar' } },
    { name: 'reviewer', type: 'text', label: 'Kontrol eden uzman', admin: { position: 'sidebar' } },
    { name: 'excerpt', type: 'textarea', label: 'Özet' },
    { name: 'cover', type: 'upload', relationTo: 'media', label: 'Kapak görseli' },
    { name: 'content', type: 'richText', label: 'İçerik' },
    { name: 'products', type: 'relationship', relationTo: 'products', hasMany: true, label: 'İlgili ürünler' },
    { name: 'applications', type: 'relationship', relationTo: 'applications', hasMany: true, label: 'İlgili çözümler' },
    seoField,
  ],
}
