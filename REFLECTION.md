# Week 1 reflection

1. The key difference between building a UI imperatively and declaratively is how the UI is updated. In the imperative approach, we explain step by step how to update the UI by manually manipulating DOM elements. Meanwhile, in the declarative approach, we describe what the UI should display based on the current data, and React manages the DOM updates automatically. For example, in my MenuItemCard.jsx, I use a ternary operator to display either "Add to cart" or "Sold out" based on item.available without having to manually change the button's text.

2. So that React can distinguish between built-in HTML elements and custom React components. For example, <header> represents a standard HTML element, while <Header /> refers to the custom component that I created in Header.jsx . If I use a lowercase letter for to call my components, HTML will treat it as an HTML tag and my component <Header /> will not be rendered. 

3. A fragment <>...</> is used to group multiple JSX elements together without adding an extra HTML element, For example, I used a fragment in App.jsx to group the <Header />, <main> and <Footer /> elements together. Although is I use a <div> would also work, it would create an additional HTML element that is unnecessary and could affect the CSS layout. 

4. One of the benefits of splitting the UI into small components is that it makes the code reusable and easier to maintain. For example, I created MenuItemCard.jsx to display the information of each menu item. I can reuse the same component for different menu items without having to write the same code over and over. Besides that, if I want to make any changes to the menu item card, I only need to modify one component, which saves time and reduce duplication of the codes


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

## WEEK 8
QUESTION 1

1. validation.test.js (validateCheckout — 3 tests):
- What it checks: Checks that valid checkout details return no errors, empty fields return errors for name, mahallah, and pickupTime, and pickup times outside operating hours (07:00–22:00) return an error message containing between.
- Bug it catches: Prevents students from submitting orders with missing information or selecting pickup times outside the shop's operating hours.

2. MenuItemCard.test.jsx (MenuItemCard — 3 tests):
- What it checks: Checks that the food name (Nasi Lemak Ayam) and price (RM 7.50) are displayed correctly, clicking the Add to cart button calls the addToCart(item) function, and unavailable food displays a disabled Sold out button.
- Bug it catches: Detects incorrect price formatting, problems with the Add to cart button, and prevents students from ordering food that is sold out.

3. ProtectedRoute.test.jsx (ProtectedRoute — 2 tests):
- What it checks: Checks that users who have not logged in are redirected to the login page when trying to access the Orders page, while logged-in users can access it successfully.
- Bug it catches: Prevents guests from accessing private pages and detects problems that might stop logged-in users from accessing their own orders.

4. features.test.js (Digit 3: toggleFavouriteList — 3 tests):
- What it checks: Checks that users can add an item to their favourites without changing the original array, remove an existing favourite item, and return to the original favourites list when toggling the same item twice.
- Bug it catches: Detects duplicate items in the favourites list, problems with removing favourite items, and unwanted changes to the original array that could cause React to display incorrect information.


QUESTION 2
1. Steps you ran:
1. Ran firebase login to check that I was logged in to my Firebase account (muhdarfan170305@gmail.com).
2. Ran firebase init hosting and selected my existing Firebase project, campuseats-2412833. I set the public directory to dist, selected Yes for single-page app rewrites, No for GitHub automatic deployment, and No for overwriting dist/index.html.
3. Added "firestore": { "rules": "firestore.rules" } to firebase.json and "deploy": "npm run build && firebase deploy" to package.json.
4. Ran npm run deploy to build the application for production, publish the Firestore Security Rules, and upload the application to Firebase Hosting.
2. Live URL:

**https://campuseats-2412833.web.app**

I also tested the /orders page by opening its URL directly in a new tab. The page loaded successfully without a 404 error because of the single-page app rewrite configuration.

3. One problem you hit and how you fixed it:
- When I first ran npm run deploy, I received a Missing script: "deploy" error because I had not saved the changes in package.json and firebase.json.
- To fix this problem, I made sure both configuration files were updated and saved correctly. Then, I ran npm run deploy again, and both Firebase Hosting and Firestore Security Rules were successfully deployed without any errors.

QUESTION 3 
One decision I would make differently is to plan the Firestore data structure and React components earlier. In Week 6, when I moved from vendors.json to Firestore, the Favourites page stopped working because it was still using the old data structure. In Week 8, testing MenuItemCard was more complicated because I had to mock the useAuth() and useCart() hooks. If I could do it again, I would plan the Firestore data structure from the beginning and design components that receive data through props instead of depending heavily on hooks. This would make the application easier to update, maintain, and test while reducing unnecessary problems during development.