import type { GlobalConfig } from 'payload'
import { loggedIn } from '../lib/access'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site ayarları',
  admin: { group: 'Ayarlar' },
  access: { read: () => true, update: loggedIn },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Firma',
          fields: [
            { name: 'companyName', type: 'text', label: 'Marka adı', defaultValue: 'Turkish Acoustic' },
            { name: 'legalName', type: 'text', label: 'Ticari unvan', defaultValue: 'Turkish Acoustic Teknik İzolasyon San. ve Tic. A.Ş.' },
            { name: 'logo', type: 'upload', relationTo: 'media', label: 'Logo', admin: { description: 'Boşsa yazı logo kullanılır.' } },
            { name: 'foundedYear', type: 'number', label: 'Kuruluş yılı', defaultValue: 2006 },
            { name: 'exportCountries', type: 'number', label: 'İhracat yapılan ülke sayısı', defaultValue: 35 },
            { name: 'customers', type: 'number', label: 'Müşteri sayısı', defaultValue: 2500 },
          ],
        },
        {
          label: 'İletişim',
          fields: [
            { name: 'phone', type: 'text', label: 'Telefon (görünen)', defaultValue: '+90 545 139 81 69' },
            { name: 'phoneHref', type: 'text', label: 'Telefon (arama linki)', defaultValue: '+905451398169' },
            { name: 'landline', type: 'text', label: 'Sabit hat', defaultValue: '+90 216 592 50 44' },
            { name: 'whatsapp', type: 'text', label: 'WhatsApp numarası', defaultValue: '905451398169', admin: { description: 'Ülke kodu ile, + ve boşluk olmadan. Talepler bu numaraya iletilir.' } },
            { name: 'email', type: 'email', label: 'E-posta', defaultValue: 'destek@turkishacoustic.com.tr' },
            { name: 'address', type: 'textarea', label: 'Adres', defaultValue: 'Hasanpaşa Mah. Necip Fazıl Cd. No:28/A, Sultanbeyli / İstanbul' },
            { name: 'hours', type: 'text', label: 'Çalışma saatleri', defaultValue: 'Pazartesi–Cumartesi 08:00–18:00' },
            { name: 'mapUrl', type: 'text', label: 'Google Haritalar linki' },
          ],
        },
        {
          label: 'Sosyal medya',
          fields: [
            { name: 'instagram', type: 'text', label: 'Instagram' },
            { name: 'facebook', type: 'text', label: 'Facebook' },
            { name: 'youtube', type: 'text', label: 'YouTube' },
            { name: 'linkedin', type: 'text', label: 'LinkedIn' },
          ],
        },
        {
          label: 'Talepler',
          fields: [
            { name: 'responsePromise', type: 'text', label: 'Dönüş sözü', defaultValue: 'Mesai saatlerinde 15 dakika içinde dönüş yapıyoruz.' },
            {
              name: 'leadEmails',
              type: 'array',
              label: 'Talep bildirimi e-postaları (v2)',
              fields: [{ name: 'email', type: 'email', required: true }],
            },
          ],
        },
      ],
    },
  ],
}
