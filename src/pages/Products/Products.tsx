import ProductCard from '@/components/ProductCard'
import { useProducts } from '@/graphql/hooks/useProducts'
import CookieRow from '@/assets/cookie_row.png'
import { Link } from 'react-router-dom'

export default function ProductsPage() {
  const { products, loading, error } = useProducts()

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <div>
      <img
        src={CookieRow}
        alt="Cookie Row"
        className="col-span-2 md:col-span-4 w-full"
      />
      <div className="pt-20 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {products.map((product) => (
          <Link to={`/products/${product.handle}`} key={product.id}>
          <ProductCard key={product.id} product={product} />
          </Link>
        ))}
      </div>
    </div>
  )
}
