import { useEffect, useState } from 'react'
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

  // derived values, never stored
  const count = cart.reduce((sum, line) => sum + line.qty, 0)
  const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)

  function addToCart(item) {
    setCart((prev) => {
      const exists = prev.some((line) => line.item.id === item.id)
      if (exists) {
        return prev.map((line) =>
          line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line
        )
      }
      return [...prev, { item, qty: 1 }]
    })
  }

  function changeQty(itemId, delta) {
    setCart((prev) =>
      prev
        .map((line) =>
          line.item.id === itemId ? { ...line, qty: line.qty + delta } : line
        )
        .filter((line) => line.qty > 0)
    )
  }

  function removeFromCart(itemId) {
    setCart((prev) => prev.filter((line) => line.item.id !== itemId))
  }

  function clearCart() {
    setCart([])
  }

  const favourites = uid ? favs : EMPTY_FAVS

  useEffect(() => {
    if (!uid) return
    const unsubscribe = subscribeToFavourites(uid, setFavs, (err) =>
      console.error('Favourites listener error:', err),
    )
    return unsubscribe
  }, [uid])

  function toggleFavourite(itemId) {
    if (!uid) return
    const isFav = favourites.includes(itemId)
    setFavourite(uid, itemId, !isFav)
  }

  const value = {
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

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}