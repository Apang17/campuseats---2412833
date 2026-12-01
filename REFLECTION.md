# Week 1 reflection

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

2. Why must a component name start with a capital letter?

3. What does a fragment <>...</> do, and why not just use a <div>?

4. Name one benefit of splitting the UI into small components.


## Week 6

### 1. What happens from clicking "Place order" until the new order appears on the Orders page
When I click **Place order**, `CheckoutForm` validates the inputs and calls `handlePlaceOrder(details)` in `src/pages/CartPage.jsx`. That function calls `await placeOrders(user, cart, details)` in `src/services/orders.js`, which groups the cart items by `vendorId` and uses a Firestore `writeBatch` (`batch.set` + `batch.commit()`) to create one order document per vendor in the top-level `orders` collection with `status: 'Received'` and `createdAt: serverTimestamp()`. Once the batch commits, `handlePlaceOrder` calls `clearCart()` from `CartProvider.jsx` to empty the cart and `navigate('/orders')` to open `OrdersPage.jsx`. When `OrdersPage` mounts, it calls `useMyOrders()` (`src/hooks/useMyOrders.js`), which runs a `useEffect` that calls `subscribeToMyOrders(user.uid, ...)` in `src/services/orders.js`. Inside `subscribeToMyOrders`, Firestore's `onSnapshot` listens to `query(collection(db, 'orders'), where('studentUid', '==', uid))`, sorts the returned documents newest-first, and passes them into `onData`, which calls `setOrders(data)` inside `useMyOrders`. I never call `setOrders` myself in `CartPage` or `OrderActions` because the `onSnapshot` listener automatically pushes every new, updated, or deleted order from Firestore back into `useMyOrders`.

### 2. Why `orders` is a top-level collection and why each order copies `vendorName`, item `name`, and `price`
`orders` is a top-level collection instead of a subcollection under each vendor because a single student's Orders page needs to list all of their orders across every vendor in one query (`where('studentUid', '==', uid)`), and vendors can also query their own orders (`where('vendorId', '==', vendorId)`) without scanning every user or shop. Each order copies `vendorName` and each item's `name` and `price` (denormalization) instead of storing only IDs so that displaying the Orders page only needs one query without extra reads to `vendors` and `menu` documents. Copying those fields also preserves an accurate historical receipt: if a vendor later renames a dish or changes its price in the menu, past orders still show the exact name and price the student paid at checkout.

### 3. Personal feature (Digit 3: Favourite items) — Firestore path, fields, and reading line
My personal feature stores each signed-in user's favourites in the Firestore document `favourites/{uid}`, with a single array field `items` containing the favourited menu item IDs (written with `setDoc(..., { items: ... }, { merge: true })` using `arrayUnion` and `arrayRemove`). The line in `src/services/favourites.js` that reads it live is:

```js
return onSnapshot(doc(db, 'favourites', uid), (snap) => onData(snap.exists() ? (snap.data().items ?? []) : []), onError)
```
