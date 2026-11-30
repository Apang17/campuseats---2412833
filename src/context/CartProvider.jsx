import { useEffect, useMemo, useState } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useAuth } from '../hooks/useAuth.js'

const EMPTY_FAVS = []

function readFavs(uid) {
  if (!uid) return EMPTY_FAVS
  try {
    const saved = localStorage.getItem(`ce-favs-${uid}`)
    return saved !== null ? JSON.parse(saved) : EMPTY_FAVS
  } catch {
    return EMPTY_FAVS
  }
}

export default function CartProvider({ children }) {
  const { user } = useAuth()
  const uid = user?.uid ?? null

  const [cart, setCart] = useLocalStorage('campuseats-cart', [])
  const [orders, setOrders] = useLocalStorage('campuseats-orders', [])
  const [favsByUid, setFavsByUid] = useState({})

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

  function placeOrder(details) {
    const order = {
      id: Date.now(),
      ...details,
      lines: cart,
      total,
      placedAt: new Date().toISOString(),
    }
    setOrders((prev) => [order, ...prev])
    setCart([])
  }

  const savedFavs = useMemo(() => readFavs(uid), [uid])
  const favourites = uid ? (favsByUid[uid] ?? savedFavs) : EMPTY_FAVS

  useEffect(() => {
    if (!uid || !favsByUid[uid]) return
    try {
      localStorage.setItem(`ce-favs-${uid}`, JSON.stringify(favsByUid[uid]))
    } catch {
      // storage full or blocked: ignore
    }
  }, [uid, favsByUid])

  function toggleFavourite(itemId) {
    if (!uid) return
    setFavsByUid((prev) => {
      const current = prev[uid] ?? readFavs(uid)
      const next = current.includes(itemId)
        ? current.filter((id) => id !== itemId)
        : [...current, itemId]
      return { ...prev, [uid]: next }
    })
  }

  const value = {
    cart,
    orders,
    count,
    total,
    addToCart,
    changeQty,
    removeFromCart,
    placeOrder,
    favourites,
    toggleFavourite,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}