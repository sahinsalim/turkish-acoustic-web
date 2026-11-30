import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { tr } from '@payloadcms/translations/languages/tr'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Documents } from './collections/Documents'
import { Attributes } from './collections/Attributes'
import { Categories } from './collections/Categories'
import { Products } from './collections/Products'
import { Applications } from './collections/Applications'
import { Projects } from './collections/Projects'
import { Faqs } from './collections/Faqs'
import { Articles } from './collections/Articles'
import { Fabrics } from './collections/Fabrics'
import { Partners } from './collections/Partners'
import { Leads } from './collections/Leads'
import { Redirects } from './collections/Redirects'
import { SiteSettings } from './globals/SiteSettings'
import { Homepage } from './globals/Homepage'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' · Turkish Acoustic Panel' },
    importMap: { baseDir: path.resolve(dirname) },
  },
  i18n: { supportedLanguages: { tr }, fallbackLanguage: 'tr' },
  collections: [
    Products,
    Categories,
    Attributes,
    Fabrics,
    Applications,
    Projects,
    Articles,
    Faqs,
    Partners,
    Media,
    Documents,
    Leads,
    Redirects,
    Users,
  ],
  globals: [SiteSettings, Homepage],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // Geliştirmede şema otomatik senkronize edilir; canlıya geçmeden önce migration'a geçilecek.
    push: process.env.NODE_ENV !== 'production',
  }),
  sharp,
})
