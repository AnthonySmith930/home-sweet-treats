import { useProducts } from '@/graphql/hooks/useProducts'

export default function FeaturedProducts() {
  const { products, loading, error } = useProducts()

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <section className="px-6 py-16 bg-white">
      <h2 className="text-3xl font-bold text-amber-900 mb-8 text-center">
        Top Picks
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col items-center text-center"
          >
            <img
              src={product.imageUrl}
              alt={product.imageAlt}
              className="w-full aspect-square object-cover rounded"
            />
            <p className="mt-2 font-medium text-amber-900">{product.title}</p>
            <p className="text-amber-700">{product.price}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
