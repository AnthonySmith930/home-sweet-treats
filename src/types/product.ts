export interface Product {
  id: string
  title: string
  handle: string
  description: string
  imageUrl?: string
  imageAlt?: string
  price: string
  isSoldOut: boolean
  variantId: string
}

export interface ProductImage {
  url: string
  alt: string
}

export interface ProductDetail {
  id: string
  title: string
  handle: string
  description: string
  price: string
  isSoldOut: boolean
  images: ProductImage[]
  variantId: string
}