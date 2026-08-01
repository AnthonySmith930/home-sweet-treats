import ProductCard from '@/components/ProductCard'
import { useProducts } from '@/graphql/hooks/useProducts'

export default function ProductsPage() {
  const { products, loading, error } = useProducts()

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>
  
  return (
    <div className="pt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
