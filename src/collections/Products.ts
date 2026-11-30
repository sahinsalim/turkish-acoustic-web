import type { CollectionConfig } from 'payload'
import { anyone, loggedIn, publishedOrLoggedIn } from '../lib/access'
import { slugField } from '../fields/slug'
import { seoField } from '../fields/seo'

/**
 * Ürün ailesi = 1 sayfa. Kalınlık/ölçü/renk farkları "varyant" olarak bu kaydın içinde tutulur
 * ve ayrı sayfa üretmez.
 */
export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'Ürün', plural: 'Ürünler' },
  admin: {
    group: 'Katalog',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', '_status', 'updatedAt'],
    listSearchableFields: ['title', 'slug', 'summary'],
  },
  versions: { drafts: true, maxPerDoc: 20 },
  access: { read: publishedOrLoggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Genel',
          fields: [
            { name: 'title', type: 'text', label: 'Ürün adı', required: true },
            { name: 'summary', type: 'textarea', label: 'Kısa açıklama', admin: { description: '1–2 cümle; kartlarda ve arama sonuçlarında görünür.' } },
            { name: 'description', type: 'richText', label: 'Detaylı açıklama' },
            {
              name: 'highlights',
              type: 'array',
              label: 'Öne çıkan özellikler',
              labels: { singular: 'Madde', plural: 'Maddeler' },
              fields: [{ name: 'text', type: 'text', label: 'Madde', required: true }],
            },
            {
              name: 'usageAreas',
              type: 'array',
              label: 'Kullanım alanları',
              labels: { singular: 'Alan', plural: 'Alanlar' },
              fields: [{ name: 'text', type: 'text', label: 'Alan', required: true }],
            },
          ],
        },
        {
          label: 'Görseller ve belgeler',
          fields: [
            { name: 'images', type: 'upload', relationTo: 'media', hasMany: true, label: 'Görseller', admin: { description: 'İlk görsel kapak olarak kullanılır.' } },
            { name: 'videoUrl', type: 'text', label: 'YouTube video adresi' },
            { name: 'documents', type: 'relationship', relationTo: 'documents', hasMany: true, label: 'Teknik föy / sertifikalar' },
          ],
        },
        {
          label: 'Teknik veriler',
          fields: [
            {
              name: 'specs',
              type: 'array',
              label: 'Teknik özellikler',
              labels: { singular: 'Özellik', plural: 'Özellikler' },
              admin: { description: 'Tüm varyantlar için ortak değerler (örn. yangın sınıfı, malzeme).' },
              fields: [
                { type: 'row', fields: [
                  { name: 'attribute', type: 'relationship', relationTo: 'attributes', label: 'Özellik', required: true, admin: { width: '50%' } },
                  { name: 'value', type: 'text', label: 'Değer', required: true, admin: { width: '50%' } },
                ] },
              ],
            },
            {
              name: 'variants',
              type: 'array',
              label: 'Varyantlar',
              labels: { singular: 'Varyant', plural: 'Varyantlar' },
              admin: { description: 'Kalınlık, ölçü, renk, yoğunluk farkları. Her satır ayrı sayfa üretmez.' },
              fields: [
                { type: 'row', fields: [
                  { name: 'sku', type: 'text', label: 'Stok kodu', admin: { width: '25%' } },
                  { name: 'label', type: 'text', label: 'Varyant adı', required: true, admin: { width: '35%', description: 'Örn. 50 mm · Antrasit' } },
                  { name: 'thickness', type: 'text', label: 'Kalınlık', admin: { width: '20%' } },
                  { name: 'dimensions', type: 'text', label: 'Ölçü', admin: { width: '20%' } },
                ] },
                { type: 'row', fields: [
                  { name: 'color', type: 'text', label: 'Renk', admin: { width: '25%' } },
                  { name: 'density', type: 'text', label: 'Yoğunluk', admin: { width: '25%' } },
                  { name: 'packaging', type: 'text', label: 'Paket', admin: { width: '25%' } },
                  { name: 'note', type: 'text', label: 'Not', admin: { width: '25%' } },
                ] },
                {
                  name: 'price',
                  type: 'number',
                  label: 'İç fiyat (sitede gösterilmez)',
                  access: { read: ({ req }) => Boolean(req.user) },
                },
              ],
            },
          ],
        },
        {
          label: 'İlişkiler',
          fields: [
            { name: 'applications', type: 'relationship', relationTo: 'applications', hasMany: true, label: 'Kullanıldığı çözümler' },
            { name: 'fabrics', type: 'relationship', relationTo: 'fabrics', hasMany: true, label: 'Kumaş seçenekleri' },
            { name: 'related', type: 'relationship', relationTo: 'products', hasMany: true, label: 'Benzer ürünler', filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true) },
            { name: 'faqs', type: 'relationship', relationTo: 'faqs', hasMany: true, label: 'Sık sorulan sorular' },
          ],
        },
      ],
    },
    slugField(),
    { name: 'category', type: 'relationship', relationTo: 'categories', label: 'Ana kategori', required: true, admin: { position: 'sidebar', description: 'URL ve breadcrumb bu kategoriye göre oluşur.' } },
    { name: 'extraCategories', type: 'relationship', relationTo: 'categories', hasMany: true, label: 'Ek kategoriler', admin: { position: 'sidebar', description: 'Ürün bu kategorilerde de listelenir; URL değişmez.' } },
    { name: 'featured', type: 'checkbox', label: 'Öne çıkan', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'order', type: 'number', label: 'Sıra', defaultValue: 100, admin: { position: 'sidebar' } },
    {
      name: 'legacyUrls',
      type: 'array',
      label: 'Eski site adresleri',
      admin: { position: 'sidebar', description: 'Eski sitelerdeki adresler. Taşımada 301 yönlendirme için kullanılır.', initCollapsed: true },
      fields: [{ name: 'url', type: 'text', required: true }],
    },
    seoField,
  ],
}
