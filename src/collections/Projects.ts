import type { CollectionConfig } from 'payload'
import { loggedIn, publishedOrLoggedIn } from '../lib/access'
import { slugField } from '../fields/slug'
import { seoField } from '../fields/seo'

export const Projects: CollectionConfig = {
  slug: 'projects',
  labels: { singular: 'Proje', plural: 'Projeler' },
  admin: { group: 'İçerik', useAsTitle: 'title', defaultColumns: ['title', 'client', 'city', 'year', '_status'] },
  versions: { drafts: true },
  access: { read: publishedOrLoggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    { name: 'title', type: 'text', label: 'Proje adı', required: true },
    slugField(),
    { type: 'row', fields: [
      { name: 'client', type: 'text', label: 'Müşteri' },
      { name: 'city', type: 'text', label: 'Şehir' },
      { name: 'district', type: 'text', label: 'İlçe' },
      { name: 'year', type: 'number', label: 'Yıl' },
    ] },
    { name: 'summary', type: 'textarea', label: 'Özet' },
    { name: 'content', type: 'richText', label: 'Proje hikayesi' },
    { name: 'images', type: 'upload', relationTo: 'media', hasMany: true, label: 'Görseller' },
    { name: 'testimonial', type: 'textarea', label: 'Müşteri yorumu' },
    { name: 'products', type: 'relationship', relationTo: 'products', hasMany: true, label: 'Kullanılan ürünler' },
    { name: 'applications', type: 'relationship', relationTo: 'applications', hasMany: true, label: 'İlgili çözümler' },
    seoField,
  ],
}
