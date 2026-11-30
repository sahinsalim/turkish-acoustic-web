import type { CollectionConfig } from 'payload'
import { anyone, loggedIn } from '../lib/access'
import { slugField } from '../fields/slug'

export const Fabrics: CollectionConfig = {
  slug: 'fabrics',
  labels: { singular: 'Kumaş serisi', plural: 'Akustik kumaşlar' },
  admin: { group: 'Katalog', useAsTitle: 'title', defaultColumns: ['title', 'brand'] },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    { name: 'title', type: 'text', label: 'Seri adı', required: true },
    slugField(),
    { name: 'brand', type: 'text', label: 'Marka' },
    { name: 'description', type: 'textarea', label: 'Açıklama' },
    {
      name: 'colors',
      type: 'array',
      label: 'Renkler',
      fields: [
        { type: 'row', fields: [
          { name: 'name', type: 'text', label: 'Renk adı', required: true },
          { name: 'code', type: 'text', label: 'Kod' },
          { name: 'hex', type: 'text', label: 'Renk (hex)' },
        ] },
        { name: 'image', type: 'upload', relationTo: 'media', label: 'Numune görseli' },
      ],
    },
  ],
}
