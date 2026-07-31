export interface Product {
  id: string
  title: string
  handle: string
  description: string
  imageUrl?: string
  imageAlt?: string
  price: string
  isSoldOut: boolean
}