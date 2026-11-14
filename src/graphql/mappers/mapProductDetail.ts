import type { ProductDetail } from '@/types/product'
import { formatPrice } from '@/lib/formatPrice'
import type { GetProductByHandleQuery } from '@/graphql/generated/graphql'

type ProductDetailNode = NonNullable<GetProductByHandleQuery['productByHandle']>

export function mapProductDetail(node: ProductDetailNode): ProductDetail {
  const images = node.images.edges.map(({ node: imageNode }) => ({
    url: imageNode.url,
    alt: imageNode.altText ?? node.title,
  }))
  const variant = node.variants.edges[0]?.node

  return {
    id: node.id,
    title: node.title,
    handle: node.handle,
    description: node.description,
    price: formatPrice(
      node.priceRange.minVariantPrice.amount,
      node.priceRange.minVariantPrice.currencyCode
    ),
    isSoldOut: !node.availableForSale,
    images,
    variantId: variant?.id ?? '',
  }
}
