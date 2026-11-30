import type { CollectionConfig } from 'payload'
import { anyone, loggedIn } from '../lib/access'

/** Ana sayfadaki kayan "iş ortakları / referanslar" şeridi. */
export const Partners: CollectionConfig = {
  slug: 'partners',
  labels: { singular: 'İş ortağı', plural: 'İş ortakları' },
  admin: { group: 'İçerik', useAsTitle: 'name', defaultColumns: ['name', 'kind', 'order'] },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  defaultSort: 'order',
  fields: [
    { name: 'name', type: 'text', label: 'Firma adı', required: true },
    { name: 'logo', type: 'upload', relationTo: 'media', label: 'Logo', admin: { description: 'Yoksa firma adı yazı olarak gösterilir.' } },
    { name: 'url', type: 'text', label: 'Web adresi' },
    {
      name: 'kind',
      type: 'select',
      label: 'Tür',
      defaultValue: 'reference',
      options: [
        { label: 'Referans müşteri', value: 'reference' },
        { label: 'Marka / tedarikçi', value: 'brand' },
      ],
    },
    { name: 'order', type: 'number', label: 'Sıra', defaultValue: 100 },
  ],
}
