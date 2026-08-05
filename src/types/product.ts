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
}
