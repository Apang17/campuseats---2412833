import { useCallback, useEffect, useMemo, useState } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'
import { setFavourite, subscribeToFavourites } from '../services/favourites.js'

const EMPTY_FAVS = []

export default function CartProvider({ children }) {
  const { user } = useAuth()
  const uid = user?.uid ?? null

  const [cart, setCart] = useLocalStorage('campuseats-cart', [])
  const [favs, setFavs] = useState(EMPTY_FAVS)

  // useCallback: the SAME function every render, so memo(MenuItemCard) can skip work.
  const addToCart = useCallback(
    (item) => {
      setCart((prev) => {
        const exists = prev.some((line) => line.item.id === item.id)
        if (exists) {
          return prev.map((line) =>
            line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line,
          )
        }
        return [...prev, { item, qty: 1 }]
      })
    },
    [setCart],
  )

  const changeQty = useCallback(
    (itemId, delta) => {
      setCart((prev) =>
        prev
          .map((line) =>
            line.item.id === itemId ? { ...line, qty: line.qty + delta } : line,
          )
          .filter((line) => line.qty > 0),
      )
    },
    [setCart],
  )

  const removeFromCart = useCallback(
    (itemId) => {
      setCart((prev) => prev.filter((line) => line.item.id !== itemId))
    },
    [setCart],
  )

  // TODO 1: clearCart wrapped in useCallback
  const clearCart = useCallback(() => {
    setCart([])
  }, [setCart])

  const favourites = uid ? favs : EMPTY_FAVS

  useEffect(() => {
    if (!uid) return
    const unsubscribe = subscribeToFavourites(uid, setFavs, (err) =>
      console.error('Favourites listener error:', err),
    )
    return unsubscribe
  }, [uid])

  // Digit 3 (Week 8): toggleFavourite wrapped in useCallback
  const toggleFavourite = useCallback(
    (itemId) => {
      if (!uid) return
      const isFav = favourites.includes(itemId)
      setFavourite(uid, itemId, !isFav)
    },
    [uid, favourites],
  )

  // useMemo: a new value object only when cart or favourites change.
  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0)
    const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)
    return {
      cart,
      count,
      total,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
      favourites,
      toggleFavourite,
    }
  }, [
    cart,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart,
    favourites,
    toggleFavourite,
  ])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}