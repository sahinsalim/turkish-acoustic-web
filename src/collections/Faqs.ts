import type { CollectionConfig } from 'payload'
import { anyone, loggedIn } from '../lib/access'

/** Bir kez yazılır, birden fazla sayfada gösterilir. */
export const Faqs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: 'SSS', plural: 'Sık sorulan sorular' },
  admin: { group: 'İçerik', useAsTitle: 'question', defaultColumns: ['question', 'topic', 'order'] },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  defaultSort: 'order',
  fields: [
    { name: 'question', type: 'text', label: 'Soru', required: true },
    { name: 'answer', type: 'textarea', label: 'Cevap', required: true },
    {
      name: 'topic',
      type: 'select',
      label: 'Konu',
      defaultValue: 'genel',
      options: [
        { label: 'Genel', value: 'genel' },
        { label: 'Ürün ve malzeme', value: 'urun' },
        { label: 'Uygulama ve montaj', value: 'uygulama' },
        { label: 'Sipariş, teklif ve teslimat', value: 'siparis' },
      ],
    },
    { name: 'order', type: 'number', label: 'Sıra', defaultValue: 100 },
  ],
}
