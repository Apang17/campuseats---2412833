import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase.js'
import { useVendors } from '../hooks/useVendors.js'
import { useCart } from '../hooks/useCart.js'
import MenuItemCard from '../components/MenuItemCard.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function FavouritesPage() {
  const { vendors, loading: vendorsLoading, error, reload } = useVendors()
  const { favourites } = useCart()
  const [allItems, setAllItems] = useState([])
  const [menuLoading, setMenuLoading] = useState(true)

  useEffect(() => {
    if (vendorsLoading) return
    let cancelled = false

    // Menus live in the vendors/{vendorId}/menu subcollection, not on vendor.menu
    Promise.all(
      vendors.map(async (vendor) => {
        const snap = await getDocs(collection(db, 'vendors', vendor.id, 'menu'))
        return snap.docs.map((d) => ({
          id: d.id,
          vendorId: vendor.id,
          vendorName: vendor.name,
          vendorOwnerUid: vendor.ownerUid ?? null,
          ...d.data(),
        }))
      }),
    )
      .then((lists) => {
        if (!cancelled) {
          setAllItems(lists.flat())
          setMenuLoading(false)
        }
      })
      .catch(() => {
        if (!cancelled) setMenuLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [vendors, vendorsLoading])

  if (vendorsLoading || menuLoading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  const favouriteItems = allItems.filter((item) => favourites.includes(item.id))

  return (
    <section>
      <h2 className="section-title">My favourites</h2>
      {favouriteItems.length === 0 ? (
        <p className="muted">
          No favourites yet. Tap the heart on a menu item, or <Link to="/">browse vendors</Link>.
        </p>
      ) : (
        <div className="grid">
          {favouriteItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  )
}

export default FavouritesPage
