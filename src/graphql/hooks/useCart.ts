import { useEffect, useState, useCallback } from 'react'
import { useMutation, useQuery } from 'urql'
import { getCartQuery } from '@/graphql/queries/getCart'
import { createCartMutation } from '@/graphql/mutations/createCart'
import { addCartLinesMutation } from '@/graphql/mutations/addCartLines'
import { updateCartLinesMutation } from '@/graphql/mutations/updateCartLines'
import { removeCartLinesMutation } from '@/graphql/mutations/removeCartLines'
import { mapCart } from '@/graphql/mappers/mapCart'
import type { Cart } from '@/types/cart'

const CART_ID_STORAGE_KEY = 'cartId'

export function useCart() {
  const [cartId, setCartId] = useState<string | null>(() =>
    localStorage.getItem(CART_ID_STORAGE_KEY)
  )

  const [cartResult, refetchCart] = useQuery({
    query: getCartQuery,
    variables: { cartId: cartId ?? '' },
    pause: !cartId
  })

  const [, createCart] = useMutation(createCartMutation)
  const [, addLines] = useMutation(addCartLinesMutation)
  const [, updateLines] = useMutation(updateCartLinesMutation)
  const [, removeLines] = useMutation(removeCartLinesMutation)

  useEffect(() => {
    if (cartId) {
      localStorage.setItem(CART_ID_STORAGE_KEY, cartId)
    }
  }, [cartId])

  const addItem = useCallback(
    async (variantId: string, quantity = 1) => {
      if (!cartId) {
        const result = await createCart({
          lines: [{ merchandiseId: variantId, quantity }]
        })
        const newCartId = result.data?.cartCreate?.cart?.id
        if (newCartId) setCartId(newCartId)
        return
      }

      await addLines({
        cartId,
        lines: [{ merchandiseId: variantId, quantity }]
      })
      refetchCart({ requestPolicy: 'network-only' })
    },
    [cartId, createCart, addLines, refetchCart]
  )

  const updateItemQuantity = useCallback(
    async (lineId: string, quantity: number) => {
      if (!cartId) return
      await updateLines({ cartId, lines: [{ id: lineId, quantity }] })
      refetchCart({ requestPolicy: 'network-only' })
    },
    [cartId, updateLines, refetchCart]
  )

  const removeItem = useCallback(
    async (lineId: string) => {
      if (!cartId) return
      await removeLines({ cartId, lineIds: [lineId] })
      refetchCart({ requestPolicy: 'network-only' })
    },
    [cartId, removeLines, refetchCart]
  )

  const cart: Cart | null = cartResult.data?.cart
    ? mapCart(cartResult.data.cart)
    : null

  return {
    cart,
    loading: cartResult.fetching,
    addItem,
    updateItemQuantity,
    removeItem
  }
}
