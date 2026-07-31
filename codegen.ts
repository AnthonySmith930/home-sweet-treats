import 'dotenv/config'
import type { CodegenConfig } from '@graphql-codegen/cli'

const config: CodegenConfig = {
  schema: [
    {
      [`https://${process.env.VITE_SHOPIFY_STORE_DOMAIN}/api/2026-07/graphql.json`]:
        {
          headers: {
            'X-Shopify-Storefront-Access-Token':
              process.env.VITE_SHOPIFY_STOREFRONT_TOKEN!
          }
        }
    }
  ],
  documents: ['src/**/*.ts', 'src/**/*.tsx'],
  generates: {
    './src/graphql/generated/': {
      preset: 'client',
      config: {
        useTypeImports: true,
        scalars: {
          URL: 'string',
          DateTime: 'string',
          Decimal: 'string',
          HTML: 'string',
          Money: 'string',
          UnsignedInt64: 'number'
        }
      }
    }
  },
  ignoreNoDocuments: true
}

export default config
