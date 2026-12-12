import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { s3Storage } from '@payloadcms/storage-s3'

import { Products } from './collections/Products'
import { Categories } from './collections/Categories'
import { FAQ } from './collections/FAQ'
import { Media } from './collections/Media'
import { Users } from './collections/Users'
import { StoreInfo } from './globals/StoreInfo'

const isProd = process.env.NODE_ENV === 'production'

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '· Crediário União',
    },
  },

  collections: [Products, Categories, FAQ, Media, Users],
  globals: [StoreInfo],

  secret: process.env.PAYLOAD_SECRET ?? 'dev-secret-troque-em-producao',
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3000',

  auth: {
    passwordHashIterations: 100000,
  },

  typescript: {
    outputFile: 'src/payload-types.ts',
  },

  db: sqliteAdapter({
    client: {
      url: process.env.TURSO_DATABASE_URL
        ? process.env.TURSO_DATABASE_URL
        : 'file:crediario-dev.db',
      authToken: process.env.TURSO_AUTH_TOKEN || undefined,
    },
  }),

  plugins: [
    s3Storage({
      collections: { media: true },
      bucket: process.env.R2_BUCKET ?? 'crediariouniao-media',
      config: {
        credentials: {
          accessKeyId: process.env.R2_ACCESS_KEY_ID ?? '',
          secretAccessKey: process.env.R2_SECRET_ACCESS_KEY ?? '',
        },
        endpoint: process.env.R2_ENDPOINT ?? '',
        region: 'auto',
        forcePathStyle: true,
      },
    }),
  ],

  upload: {
    limits: { fileSize: 10_000_000 },
  },

  graphQL: { disable: true },
})
