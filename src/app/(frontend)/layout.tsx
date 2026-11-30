import React from 'react'
import type { Metadata, Viewport } from 'next'
import './styles.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { MobileBar } from '@/components/MobileBar'
import { QuoteBadge } from '@/components/QuoteBadge'
import { JsonLd } from '@/lib/jsonld'
import { getSettings, siteUrl } from '@/lib/payload'

export const revalidate = 60

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Turkish Acoustic · Akustik Panel, Sünger ve Ses Yalıtımı Üreticisi', template: '%s · Turkish Acoustic' },
  description: 'Akustik panel, akustik sünger, ses yalıtım bariyeri ve akustik kabin üreticisi. Projenize uygun malzeme seçimi ve ücretsiz teklif.',
}

export const viewport: Viewport = { themeColor: '#121417' }

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings()
  return (
    <html lang="tr">
      <body>
        <a href="#main" className="visually-hidden">İçeriğe geç</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <QuoteBadge />
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'Organization',
            '@id': siteUrl + '/#org',
            name: s.companyName,
            legalName: s.legalName,
            url: siteUrl,
            foundingDate: s.foundedYear ? String(s.foundedYear) : undefined,
            telephone: s.phoneHref,
            email: s.email,
            address: { '@type': 'PostalAddress', streetAddress: s.address, addressLocality: 'Sultanbeyli', addressRegion: 'İstanbul', addressCountry: 'TR' },
            sameAs: [s.instagram, s.facebook, s.youtube, s.linkedin].filter(Boolean),
          }}
        />
      </body>
    </html>
  )
}
