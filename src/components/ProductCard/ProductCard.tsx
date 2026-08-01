import type { Product } from '@/types/product'
import { Card, CardContent } from '@/components/ui/card'
import { Vegan } from 'lucide-react'
import { WheatOff } from 'lucide-react'
import { NutOff } from 'lucide-react'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="bg-theme-card overflow-hidden rounded-2xl shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 py-0 gap-0">
      <div className="aspect-square overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.imageAlt}
          className={`h-full p-4 w-full object-cover transition-transform duration-300 hover:scale-120 ${
            product.isSoldOut ? 'grayscale' : ''
          }`}
        />
      </div>

      <CardContent className="p-4 flex flex-col items-center">
        <h3 className="font-bold text-theme-base">{product.title}</h3>
        <p className="text-theme-base">
          {product.isSoldOut ? 'Sold out' : product.price}
        </p>

        <div className="flex gap-2 mt-2 h-5 self-start">
          <Vegan className="text-green-400" />
          <WheatOff className="text-yellow-400"/>
          <NutOff className="text-brown-400"/>
        </div>
      </CardContent>
    </Card>
  )
}
