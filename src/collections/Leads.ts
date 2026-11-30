import type { CollectionConfig } from 'payload'
import { loggedIn } from '../lib/access'

/** Siteden gelen talepler. Ziyaretçi sadece sunucu tarafındaki form işleyicisi üzerinden kayıt oluşturur. */
export const Leads: CollectionConfig = {
  slug: 'leads',
  labels: { singular: 'Talep', plural: 'Talepler' },
  admin: {
    group: 'Satış',
    useAsTitle: 'name',
    defaultColumns: ['name', 'phone', 'type', 'status', 'createdAt'],
    listSearchableFields: ['name', 'phone', 'email', 'message'],
  },
  access: { read: loggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  defaultSort: '-createdAt',
  fields: [
    { type: 'row', fields: [
      {
        name: 'type',
        type: 'select',
        label: 'Talep tipi',
        required: true,
        defaultValue: 'quote',
        options: [
          { label: 'Teklif', value: 'quote' },
          { label: 'Beni arayın', value: 'callback' },
          { label: 'İletişim', value: 'contact' },
          { label: 'Keşif', value: 'survey' },
        ],
      },
      {
        name: 'status',
        type: 'select',
        label: 'Durum',
        required: true,
        defaultValue: 'new',
        options: [
          { label: 'Yeni', value: 'new' },
          { label: 'Arandı', value: 'called' },
          { label: 'Teklif verildi', value: 'quoted' },
          { label: 'Kazanıldı', value: 'won' },
          { label: 'Kaybedildi', value: 'lost' },
        ],
      },
      { name: 'assignedTo', type: 'relationship', relationTo: 'users', label: 'Sorumlu' },
    ] },
    { type: 'row', fields: [
      { name: 'name', type: 'text', label: 'Ad soyad', required: true },
      { name: 'phone', type: 'text', label: 'Telefon', required: true },
      { name: 'email', type: 'email', label: 'E-posta' },
    ] },
    { type: 'row', fields: [
      { name: 'company', type: 'text', label: 'Firma' },
      { name: 'city', type: 'text', label: 'Şehir' },
      { name: 'area', type: 'text', label: 'Alan (m²)' },
      { name: 'preferredTime', type: 'text', label: 'Uygun arama saati' },
    ] },
    { name: 'message', type: 'textarea', label: 'Mesaj' },
    {
      name: 'items',
      type: 'array',
      label: 'İstenen ürünler',
      fields: [
        { type: 'row', fields: [
          { name: 'product', type: 'relationship', relationTo: 'products', label: 'Ürün' },
          { name: 'productTitle', type: 'text', label: 'Ürün adı' },
          { name: 'variant', type: 'text', label: 'Varyant' },
          { name: 'quantity', type: 'text', label: 'Miktar' },
        ] },
      ],
    },
    { name: 'notes', type: 'textarea', label: 'Satış notları' },
    {
      name: 'tracking',
      type: 'group',
      label: 'Kaynak bilgisi',
      admin: { position: 'sidebar' },
      fields: [
        { name: 'sourcePage', type: 'text', label: 'Gönderildiği sayfa' },
        { name: 'referrer', type: 'text', label: 'Geldiği site' },
        { name: 'utmSource', type: 'text', label: 'utm_source' },
        { name: 'utmMedium', type: 'text', label: 'utm_medium' },
        { name: 'utmCampaign', type: 'text', label: 'utm_campaign' },
        { name: 'gclid', type: 'text', label: 'gclid' },
      ],
    },
    { name: 'kvkkConsent', type: 'checkbox', label: 'KVKK aydınlatma onayı', admin: { position: 'sidebar', readOnly: true } },
    { name: 'marketingConsent', type: 'checkbox', label: 'Ticari ileti izni', admin: { position: 'sidebar', readOnly: true } },
  ],
}
