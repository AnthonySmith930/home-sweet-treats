import { useProducts } from '@/graphql/hooks/useProducts'
import ProductCard from '../ProductCard'

export default function FeaturedProducts() {
  const { products, loading, error } = useProducts()

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <section className="px-6 py-16 bg-[radial-gradient(ellipse_1500px_900px_at_center,_#d854d1,_#722c6f)]">
      <h2 className="text-3xl font-bold font-castoro text-theme-base mb-8 text-center">
        Top Picks
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
