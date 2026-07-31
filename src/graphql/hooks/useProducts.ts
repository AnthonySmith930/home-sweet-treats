import { useQuery } from 'urql'
import { getProductsQuery } from '@/graphql/queries/getProducts'
import { mapProduct } from '@/graphql/mappers/mapProduct'
import type { Product } from '@/types/product'

interface UseProductsResult {
  products: Product[]
  loading: boolean
  error?: string
}

export function useProducts(): UseProductsResult {
  const [result] = useQuery({ query: getProductsQuery })
  const { data, fetching, error } = result

  const products = data?.products.edges.map(({ node }) => mapProduct(node)) ?? []

  return {
    products,
    loading: fetching,
    error: error?.message,
  }
}