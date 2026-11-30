import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Kullanıcı', plural: 'Kullanıcılar' },
  admin: { group: 'Ayarlar', useAsTitle: 'email', defaultColumns: ['name', 'email', 'role'] },
  auth: true,
  fields: [
    { name: 'name', type: 'text', label: 'Ad soyad' },
    {
      name: 'role',
      type: 'select',
      label: 'Rol',
      defaultValue: 'editor',
      options: [
        { label: 'Yönetici', value: 'admin' },
        { label: 'Editör', value: 'editor' },
        { label: 'Satış', value: 'sales' },
      ],
    },
    { name: 'notifyLeads', type: 'checkbox', label: 'Yeni talepleri e-posta ile al (v2)', defaultValue: false },
  ],
}
