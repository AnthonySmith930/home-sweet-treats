import { formatPrice } from '@/lib/formatPrice'
import type { Product } from '@/types/product'
import type { GetProductsQuery } from '@/graphql/generated/graphql'

type ProductNode = GetProductsQuery['products']['edges'][number]['node']

export function mapProduct(node: ProductNode): Product {
  const variant = node.variants.edges[0]?.node

  return {
    id: node.id,
    title: node.title,
    handle: node.handle,
    description: node.description,
    imageUrl: node.featuredImage?.url,
    imageAlt: node.featuredImage?.altText ?? node.title,
    price: formatPrice(
      node.priceRange.minVariantPrice.amount,
      node.priceRange.minVariantPrice.currencyCode
    ),
    isSoldOut: !node.availableForSale,
    variantId: variant?.id ?? '',
  }
}