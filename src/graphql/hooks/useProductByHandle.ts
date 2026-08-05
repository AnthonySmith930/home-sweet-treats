import { useQuery } from 'urql'
import { getProductByHandleQuery } from '@/graphql/queries/getProductByHandle'
import { mapProductDetail } from '@/graphql/mappers/mapProductDetail'
import type { ProductDetail } from '@/types/product'

interface UseProductByHandleResult {
  product: ProductDetail | null
  loading: boolean
  error?: string
}

export function useProductByHandle(handle: string): UseProductByHandleResult {
  const [result] = useQuery({
    query: getProductByHandleQuery,
    variables: { handle }
  })
  const { data, fetching, error } = result

  const product = data?.productByHandle
    ? mapProductDetail(data.productByHandle)
    : null

  return {
    product,
    loading: fetching,
    error: error?.message
  }
}
