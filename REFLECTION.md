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

## Week 7

QUESTION 1
LINE 1 - match /menu/{itemId} 

because of this block is written inside the match/vendor/{vendorId}, so the rule applied to every food item inside any shop's menu in the database. For example, vendors/2412833-mcdonalds/menu/2412833-m1 which means the rule is applied to my Big Mac in McDonalds. 
- {itemId} : means "any menu item ID." So, whenever someone tries to view or change a dish. Firestore will jumps straight to these rules to decide either yes or no to the changes. 

LINE 2 - allow read: if true;
- read : in the code mean, viewing or loading the menu items.  
- if true : means always allow
Meaning, everyone including students, vendors, admins, and even guests who haven't logged in yet are allowed to open CampusEats and be able to browse McDonald's menu and see prices. 

LINE 3 - allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
- write : make changes to the data such as adding new dish, editing a dish like change its price or availability or deleting a dish.
- the condition is using OR which means either one of them is true then Firebase will allow change 
1. isAdmin() : Firestore will look t the user's id and check if their role is "admin". If it's true, they are allow to change the data.
2. (signedIn() && vendorOwner(vendorId) == request.auth.uid) : using AND so both must meet the condition. first the user must logged in. Second, Firestore checks the ownerUid and compares it with the logged-in user's UID by using (request.auth.uid  ). If both UID match, it confirms that the user is the owner of the shop


QUESTION 2
1. Users 
- who can read: only the user themselves and admin. 
- who can write : 
           - Create : only that user when they first sign up. 
           - Update : an Admin can update anything, for example promoting a normal user to vendor. 
           - Delete : Admin only

2. Vendor
-  Who can read : 
            - everyone can see shops that are already approved by admin. 
            -Admin can see all shops including the one that unapproved yet
            -The shop's owner can see their own shop even while it's still pending approval
- Who can write : 
           - Create : Admin or any signed-in user that want to open a shop
           - Update : Admin or stall's owner  
           - Delete : Admin only

3. Menu
-  Who can read : 
            - everyone even without logging in, so anyone can browse menus and prices.
- Who can write : 
           - (create, update, delete): Only an admin, OR the signed-in vendor who owns that specific shop.
           - Students and owners of other shops are blocked.

4. Orders
-  Who can read : 
            - Only 3 signed-in people — the student who placed the order, the vendor who owns that stall, or an admin. Nobody else can view your order.
- Who can write : 
           - Create : Any signed-in student placing an order under their own studentUid
           - Update : Shop owner can change only the status field. The student who placed it can change only pickupTime, and only while status is still 'Received'
           - Delete (cancel) : Only the student who placed it, and only while status is still 'Received'. Once the vendor moves it to 'Preparing', the student can no longer delete it.

QUESTION 3
Hiding vendor buttons in React using Header and RoleRoute is not enough because React runs on the client side, which is the user's browser. Hiding these buttons only keeps the user interface tidy and does not provide actual security. A student can open the browser's Developer Tools (F12) and use updateDoc() to directly change a menu price in Firestore without going through the React interface. What actually prevents this is the Firestore Security Rules (firestore.rules), which run on Google's servers. These rules check whether the logged-in user is an admin or whether their UID (request.auth.uid) matches the shop owner's UID. Since the student is neither an admin nor the shop owner, Firestore rejects the request with a permission-denied error, and the menu price remains unchanged.


## Week 8

### 1. My tests: what each checks and what bug it catches
I wrote four Vitest test suites (11 passing tests in total) inside `src/__tests__/`. First, `validation.test.js` tests the pure `validateCheckout` function with a complete valid order, completely empty fields, and a pickup time outside opening hours (`23:15`), which would catch broken form validation such as allowing empty Mahallah selections or invalid midnight pickup times. Second, `MenuItemCard.test.jsx` mocks `useAuth` and `useCart` to verify that a dish displays its name and two-decimal price (`RM 7.50`), calls `addToCart` with the item when clicked, and disables the **Sold out** button when `available` is `false` — catching price formatting mistakes, broken cart handlers, or letting users order sold-out items. Third, `ProtectedRoute.test.jsx` mocks `useAuth` inside a `MemoryRouter` to check that guests visiting `/orders` are redirected to `/login` while signed-in users see the Orders page, which catches broken route guards or redirect loops. Fourth, `features.test.js` tests my Digit 3 pure function `toggleFavouriteList` for adding a new item without mutating the original array, removing an existing item, and toggling the same item twice back to the original list — catching duplicate favourite IDs, broken un-favouriting, or accidental state mutation.

### 2. My deployment: steps, live URL, and one problem with its fix
To deploy CampusEats online, I verified my Firebase CLI login with `firebase login` (`muhdarfan170305@gmail.com`) and ran `firebase init hosting` against my existing `campuseats-2412833` project, choosing `dist` as the public directory, enabling the single-page app rewrite (`**` → `/index.html`), and declining GitHub auto-deploys and overwriting `dist/index.html`. Next, I added `"firestore": { "rules": "firestore.rules" }` to `firebase.json` and `"deploy": "npm run build && firebase deploy"` to `package.json`, then ran `npm run deploy` to build the lazy-split production bundle, compile and release `firestore.rules`, and publish the app to Firebase Hosting. My live URL is **https://campuseats-2412833.web.app**, and opening `https://campuseats-2412833.web.app/orders` directly in a new tab loads cleanly instead of returning a 404 because of the SPA rewrite rule in `firebase.json`. One problem I hit during deployment was `npm error Missing script: "deploy"` on my first `npm run deploy` attempt because the `"deploy"` script in `package.json` and the `"firestore"` block in `firebase.json` had not been saved yet; saving both files fixed the issue immediately and allowed the full deploy to succeed.

### 3. One decision from Weeks 5–8 I would make differently now
If I were starting Weeks 5–8 again, I would plan the Firestore data structure and keep UI components more modular from the beginning instead of coupling data hooks directly inside card components. In Week 6, `FavouritesPage.jsx` broke after moving menus into Firestore subcollections (`vendors/{vendorId}/menu`) because it still assumed every vendor document had a `vendor.menu` array, so I had to rewrite it to fetch each vendor's `menu` subcollection. Later in Week 8, testing `MenuItemCard.jsx` required mocking both `useAuth` and `useCart` because the card called those hooks directly instead of receiving simple callback props like `onAdd`. I would also avoid hand-typing role values in the Firestore console — a single trailing space (`"vendor "` instead of `"vendor"`) hid my vendor dashboard until we spotted it — and rely on the admin approval flow and unit tests from earlier weeks.
