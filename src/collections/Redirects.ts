import type { CollectionConfig } from 'payload'
import { anyone, loggedIn } from '../lib/access'

export const Redirects: CollectionConfig = {
  slug: 'redirects',
  labels: { singular: 'Yönlendirme', plural: 'Yönlendirmeler' },
  admin: { group: 'Ayarlar', useAsTitle: 'from', defaultColumns: ['from', 'to', 'code'] },
  access: { read: anyone, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    {
      name: 'from',
      type: 'text',
      label: 'Eski yol',
      required: true,
      unique: true,
      index: true,
      admin: { description: 'Sadece yol kısmı, örn. /egg-sponges.html veya /akustik-sungerler' },
      hooks: {
        beforeValidate: [({ value }) => {
          if (typeof value !== 'string') return value
          try {
            const u = new URL(value, 'http://x')
            return decodeURIComponent(u.pathname).replace(/\/+$/, '') || '/'
          } catch {
            return value
          }
        }],
      },
    },
    { name: 'to', type: 'text', label: 'Yeni yol', admin: { description: 'Örn. /urun/piramit-akustik-sunger. 410 için boş bırakın.' } },
    {
      name: 'code',
      type: 'select',
      label: 'Kod',
      defaultValue: '301',
      options: [
        { label: '301 Kalıcı yönlendirme', value: '301' },
        { label: '410 Kaldırıldı', value: '410' },
      ],
    },
  ],
}
