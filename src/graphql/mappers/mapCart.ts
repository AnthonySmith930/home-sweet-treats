import type { Cart } from '@/types/cart'
import { formatPrice } from '@/lib/formatPrice'

// Using `any` here temporarily is not ideal - see note below
export function mapCart(cartNode: any): Cart {
  const lines = cartNode.lines.edges.map(({ node }: any) => ({
    id: node.id,
    variantId: node.merchandise.id,
    title: node.merchandise.product.title,
    handle: node.merchandise.product.handle,
    imageUrl: node.merchandise.product.featuredImage?.url,
    imageAlt: node.merchandise.product.featuredImage?.altText,
    quantity: node.quantity,
    price: formatPrice(
      node.merchandise.price.amount,
      node.merchandise.price.currencyCode
    )
  }))

  return {
    id: cartNode.id,
    checkoutUrl: cartNode.checkoutUrl,
    subtotal: formatPrice(
      cartNode.cost.subtotalAmount.amount,
      cartNode.cost.subtotalAmount.currencyCode
    ),
    lines
  }
}
