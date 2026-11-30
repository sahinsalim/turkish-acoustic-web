import type { CollectionConfig } from 'payload'
import { loggedIn, publishedOrLoggedIn } from '../lib/access'
import { slugField } from '../fields/slug'
import { seoField } from '../fields/seo'

/** Problem/çözüm sayfaları: "ortak duvar ses yalıtımı", "ofis yankı sorunu" vb. */
export const Applications: CollectionConfig = {
  slug: 'applications',
  labels: { singular: 'Çözüm', plural: 'Çözümler' },
  admin: { group: 'İçerik', useAsTitle: 'title', defaultColumns: ['title', 'segment', '_status'] },
  versions: { drafts: true },
  access: { read: publishedOrLoggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    { name: 'title', type: 'text', label: 'Başlık', required: true },
    slugField(),
    {
      name: 'segment',
      type: 'select',
      label: 'Alan',
      required: true,
      admin: { position: 'sidebar' },
      options: [
        { label: 'Ev ve bina', value: 'bina' },
        { label: 'Ofis ve kurumsal', value: 'ofis' },
        { label: 'Stüdyo, sinema, salon', value: 'salon' },
        { label: 'Endüstri ve makine', value: 'endustri' },
      ],
    },
    { name: 'problem', type: 'textarea', label: 'Problem (kısa)', admin: { description: 'Ziyaretçinin yaşadığı sorun, onun dilinde. 1–2 cümle.' } },
    { name: 'image', type: 'upload', relationTo: 'media', label: 'Kapak görseli' },
    { name: 'content', type: 'richText', label: 'İçerik', admin: { description: 'Neden olur, nasıl çözülür, hangi malzemeler, uygulama adımları.' } },
    {
      name: 'steps',
      type: 'array',
      label: 'Uygulama adımları',
      fields: [
        { name: 'title', type: 'text', label: 'Adım', required: true },
        { name: 'text', type: 'textarea', label: 'Açıklama' },
      ],
    },
    { name: 'products', type: 'relationship', relationTo: 'products', hasMany: true, label: 'Önerilen ürünler' },
    { name: 'faqs', type: 'relationship', relationTo: 'faqs', hasMany: true, label: 'Sık sorulan sorular' },
    { name: 'order', type: 'number', label: 'Sıra', defaultValue: 100, admin: { position: 'sidebar' } },
    seoField,
  ],
}
