import type { CollectionConfig } from 'payload'
import { anyone, loggedIn } from '../lib/access'

/** Teknik özellik tanımları. Yeni özellik eklemek kod gerektirmez. */
export const Attributes: CollectionConfig = {
  slug: 'attributes',
  labels: { singular: 'Teknik özellik', plural: 'Teknik özellikler' },
  admin: { group: 'Katalog', useAsTitle: 'name', defaultColumns: ['name', 'unit', 'kind', 'filterable'] },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    { name: 'name', type: 'text', label: 'Özellik adı', required: true, unique: true },
    { name: 'unit', type: 'text', label: 'Birim', admin: { description: 'Örn. mm, kg/m³, dB' } },
    {
      name: 'kind',
      type: 'select',
      label: 'Değer tipi',
      defaultValue: 'text',
      options: [
        { label: 'Metin', value: 'text' },
        { label: 'Sayı', value: 'number' },
        { label: 'Seçenek', value: 'option' },
      ],
    },
    { name: 'filterable', type: 'checkbox', label: 'Kategori sayfasında filtre olarak göster', defaultValue: false },
    { name: 'order', type: 'number', label: 'Sıra', defaultValue: 100 },
    { name: 'help', type: 'textarea', label: 'Açıklama', admin: { description: 'Ziyaretçiye gösterilecek kısa açıklama (örn. NRC nedir?)' } },
  ],
}
