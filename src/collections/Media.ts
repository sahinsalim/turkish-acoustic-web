import type { CollectionConfig } from 'payload'
import { anyone, loggedIn } from '../lib/access'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Görsel', plural: 'Görseller' },
  admin: { group: 'İçerik' },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    {
      name: 'alt',
      type: 'text',
      label: 'Alternatif metin',
      required: true,
      admin: { description: 'Görselde ne olduğunu anlatan kısa cümle. SEO ve erişilebilirlik için zorunlu.' },
    },
    { name: 'credit', type: 'text', label: 'Kaynak / telif' },
  ],
  upload: {
    mimeTypes: ['image/*'],
    focalPoint: true,
    imageSizes: [
      { name: 'thumb', width: 360, height: 270, position: 'centre', formatOptions: { format: 'webp', options: { quality: 78 } } },
      { name: 'card', width: 720, height: 540, position: 'centre', formatOptions: { format: 'webp', options: { quality: 80 } } },
      { name: 'large', width: 1600, formatOptions: { format: 'webp', options: { quality: 82 } } },
    ],
    adminThumbnail: 'thumb',
    formatOptions: { format: 'webp', options: { quality: 85 } },
  },
}
