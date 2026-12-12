# AI usage log

## Week 1
- Tool(s):
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

## Week 2
- Tool(s): Claude
- What I asked for: Step-by-step help creating data/vendors.js, passing props to MenuItemCard, MenuList and VendorCard, adding vendor selection with useState, and the Add to cart badge.
- What I kept, changed or rejected, and why: I followed the lecturer's code for each component and used my own restaurant's data in vendors.js.
- One thing the AI got wrong and how I fixed it: [write your own, see below]

## Week 3
- Tool(s): Claude
- What I asked for: Step-by-step help adding the checkout form with validation, fetching vendors from vendors.json with loading and error states, and the real cart with quantities.
- What I kept, changed or rejected, and why: I kept the lecturer's starter code and filled in the TODOs. I added my friends' vendors to vendors.json and credited them in README.md. I added a CSS fix to align the Add to cart buttons.
- One thing the AI got wrong and how I fixed it: [write your own, e.g. it told me to delete vendors.js before App.jsx was updated, so the import broke]

## Week 4
- Tool(s): Claude
- What I asked for: Step-by-step help with custom hooks (useLocalStorage, useVendors, useCart), the cart context, React Router pages, and the favourites page.
- What I kept, changed or rejected, and why: I kept my own favourites button design but moved its data into CartProvider. I replaced the old App.jsx with the route table.
- One thing the AI got wrong and how I fixed it: Its instructions told me to replace files that wiped my Week 3 favourites code, and it placed the Favourites link inside the Cart link, so the two ran together. I found the nested NavLink and moved it beside Cart.

## Week 4
### 4. One Thing AI Got Wrong
- Initially, the Favourite feature caused an error because the favourites array was not passed correctly to MenuList. I checked the browser console and corrected the props in App.jsx.


## Week 6
- Tool(s): Antigravity (Gemini)
- What I asked for: Step-by-step help with Lab 6 (Cloud Firestore CRUD and real-time listeners): adding the dev-only `/seed` route in `App.jsx`, creating `useVendor.js` (`TODO 2`), updating `VendorPage.jsx`, implementing `src/services/orders.js` (`TODO 3` and `TODO 5`), updating `CartProvider.jsx` and `CartPage.jsx` (`TODO 4`), adding `OrderStatus.jsx`, `OrderActions.jsx`, and `OrdersPage.jsx`, implementing my personal feature (Digit 3: Favourite items in `favourites/{uid}`), and preparing `REFLECTION.md`.
- What I kept, changed or rejected, and why: I kept all Firestore calls inside `src/services/` (`vendors.js`, `orders.js`, `favourites.js`) as required, and asked to go file-by-file in B5 so I could understand how `updateDoc`, `deleteDoc`, and `onSnapshot` work together before moving on.
- One thing the AI got wrong and how I fixed it: When adding the `.status-steps` and `.order-actions` CSS in `src/index.css`, it matched an existing `.status-steps` rule and duplicated the block at the bottom of the file; we checked `index.css` and removed the duplicate so the styles only live under `/* Week 6 additions */`.

Tool(s): Antigravity (Gemini)
What I asked for: I asked the AI to check where I had stopped in Lab 7, verify my Lab 6 and Lab 7 screenshots, and guide me step by step instead of writing the code directly. With its guidance, I completed the remaining Lab 7 parts: finishing AdminPage.jsx and the role-protected routes in App.jsx, updating orders.js and VendorPage.jsx, building the vendor dashboard (DashboardPage.jsx, VendorOrders.jsx, and MenuManager.jsx), completing firestore.rules (TODO 4–6 and my Digit 3 favourites/{uid} rule), testing the rules in the Rules Playground, and understanding each security rule so I could write my REFLECTION.md answers in my own words.
What I kept, changed or rejected, and why: I chose to type and update the React components and firestore.rules myself so I could understand how role-based routing, vendor ownership, and Firestore rules work. I only asked the AI to directly fix a duplicate export default error in MenuManager.jsx, rename my screenshot files cleanly inside docs/m2/, and draft the completed firestore.rules TODOs for me to review and paste into my file and Firebase Console.
One thing the AI got wrong and how I fixed it: First, when I asked where to find the Rules Playground in Firebase Console, the AI initially told me to click the "Develop and Test" button, which opened an Emulator Suite popup instead; I closed it and scrolled to the bottom-left of the Rules editor to open Rules Playground. Second, when giving me my UID for the Rules Playground simulation, the AI misread the capital I in 86XIFoDgIMaA17c0tpz6RMfnMbn1 as a lowercase l, which caused my allowed-read test to fail until I checked the exact document ID in Firestore Data and copied it directly.
