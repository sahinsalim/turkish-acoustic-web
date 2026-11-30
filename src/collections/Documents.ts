import type { CollectionConfig } from 'payload'
import { anyone, loggedIn } from '../lib/access'

export const Documents: CollectionConfig = {
  slug: 'documents',
  labels: { singular: 'Belge', plural: 'Belgeler' },
  admin: { group: 'İçerik', useAsTitle: 'title', defaultColumns: ['title', 'kind', 'updatedAt'] },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    { name: 'title', type: 'text', label: 'Başlık', required: true },
    {
      name: 'kind',
      type: 'select',
      label: 'Tür',
      defaultValue: 'datasheet',
      options: [
        { label: 'Teknik föy', value: 'datasheet' },
        { label: 'Sertifika / test raporu', value: 'certificate' },
        { label: 'Katalog', value: 'catalog' },
        { label: 'Montaj kılavuzu', value: 'manual' },
      ],
    },
  ],
  upload: { mimeTypes: ['application/pdf'] },
}
