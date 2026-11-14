import { useParams } from 'react-router-dom'
import { useProductByHandle } from '@/graphql/hooks/useProductByHandle'
import { Astroid, CircleSmall } from 'lucide-react'
import { useCart } from '@/graphql/hooks/useCart'

export default function ProductDetailPage() {
  const { handle } = useParams<{ handle: string }>()
  const { product, loading, error } = useProductByHandle(handle ?? '')
  const { cart, addItem } = useCart()

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>
  if (!product) return <div>Product not found.</div>

  const ingredients = [
    'Flour',
    'Sugar',
    'Vanilla extract',
    'Salt',
    'Butter',
    'Cocoa powder'
  ]

  const allergens = ['Milk', 'Eggs', 'Wheat']

  const Header = () => {
    return (
      <div>
        <h1 className="font-castoro py-20 text-5xl">{product.title}</h1>
      </div>
    )
  }

  const Gallery = () => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {product.images.map((image) => (
          <img
            src={image.url}
            alt={image.alt}
            width={500}
            className="rounded-2xl"
          />
        ))}
      </div>
    )
  }

  const Ingredients = () => {
    return (
      <div className="bg-white/60 border border-blue-200 rounded-lg p-4">
        <h2 className="font-medium font-castoro text-base mb-2">Ingredients</h2>
        <ul className="space-y-2">
          {ingredients.map((ingredient) => (
            <li
              key={ingredient}
              className="flex font-castoro items-center gap-2"
            >
              <Astroid size={14} className="text-blue-500 shrink-0" />
              <span className="text-sm text-base">{ingredient}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  const AllergenInfo = () => {
    return (
      <div className="bg-white/60 border border-blue-200 rounded-lg p-4">
        <h3 className="font-medium text-base mb-2">Allergens</h3>
        <ul className="space-y-1 text-sm text-base">
          {allergens.map((allergen) => (
            <li key={allergen} className="flex items-center gap-2">
              <CircleSmall size={14} className="text-blue-500 shrink-0" />
              <span>{allergen}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center bg-theme-main h-full pb-16">
      <Header />
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8">
        <div className="hidden lg:block" />

        <div className="flex flex-col justify-center items-center">
          <Gallery />
          <button
            onClick={() => addItem(product.variantId)}
            className="bg-amber-700 text-white px-4 py-2 rounded"
          >
            Test Add to Cart
          </button>
          <pre className="text-xs mt-4">{JSON.stringify(cart, null, 2)}</pre>
        </div>

        <aside className="hidden lg:block w-72 bg-white/70 border border-blue-200 rounded-lg p-6 h-fit justify-self-center self-center">
          <div className="flex flex-col justify-center gap-6">
            <Ingredients />
            <AllergenInfo />
          </div>
        </aside>
      </div>
    </div>
  )
}
