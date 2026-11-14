export interface CartLine {
  id: string
  variantId: string
  title: string
  handle: string
  imageUrl?: string
  imageAlt?: string
  quantity: number
  price: string
}

export interface Cart {
  id: string
  checkoutUrl: string
  subtotal: string
  lines: CartLine[]
}
