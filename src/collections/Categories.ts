import type { CollectionConfig } from 'payload'
import { anyone, loggedIn } from '../lib/access'
import { slugField } from '../fields/slug'
import { seoField } from '../fields/seo'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: { singular: 'Kategori', plural: 'Kategoriler' },
  admin: { group: 'Katalog', useAsTitle: 'title', defaultColumns: ['title', 'parent', 'order', 'slug'] },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  defaultSort: 'order',
  fields: [
    { name: 'title', type: 'text', label: 'Kategori adı', required: true },
    slugField(),
    {
      name: 'parent',
      type: 'relationship',
      relationTo: 'categories',
      label: 'Üst kategori',
      admin: { position: 'sidebar' },
      filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
    },
    { name: 'order', type: 'number', label: 'Sıra', defaultValue: 100, admin: { position: 'sidebar' } },
    { name: 'tagline', type: 'text', label: 'Kısa slogan', admin: { description: 'Kartlarda görünen tek cümle.' } },
    { name: 'image', type: 'upload', relationTo: 'media', label: 'Kapak görseli' },
    { name: 'intro', type: 'richText', label: 'Giriş metni (rehber)', admin: { description: '300–600 kelime: ne işe yarar, çeşitleri, nasıl seçilir.' } },
    { name: 'faqs', type: 'relationship', relationTo: 'faqs', hasMany: true, label: 'Sık sorulan sorular' },
    seoField,
  ],
}
