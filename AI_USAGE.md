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

## Week 5
- Tool(s): Antigravity (Gemini) / Claude
- What I asked for: Step-by-step help setting up Firebase Authentication (`src/firebase.js`, `AuthProvider.jsx`, `auth-context.js`, `useAuth.js`, `authErrors.js`), building `LoginPage.jsx` and `RegisterPage.jsx`, adding `ProtectedRoute.jsx` in `App.jsx`, updating `Header.jsx` with login/logout state, and scoping my Digit 3 Favourite items feature to signed-in users in `CartProvider.jsx` and `MenuItemCard.jsx`.
- What I kept, changed or rejected, and why: I kept the Firebase Auth context pattern and friendly error mapping in `authErrors.js`, and kept a login link in `MenuItemCard.jsx` for guests so only signed-in users can save favourites.
- One thing the AI got wrong and how I fixed it: Some early imports referenced an uppercase `Components/` folder name that did not match the rest of the project structure, so I renamed the folder to lowercase `components/` and verified all imports in `App.jsx`.

## Week 6
- Tool(s): Antigravity (Gemini)
- What I asked for: Step-by-step help with Lab 6 (Cloud Firestore CRUD and real-time listeners): adding the dev-only `/seed` route in `App.jsx`, creating `useVendor.js` (`TODO 2`), updating `VendorPage.jsx`, implementing `src/services/orders.js` (`TODO 3` and `TODO 5`), updating `CartProvider.jsx` and `CartPage.jsx` (`TODO 4`), adding `OrderStatus.jsx`, `OrderActions.jsx`, and `OrdersPage.jsx`, implementing my personal feature (Digit 3: Favourite items in `favourites/{uid}`), and preparing `REFLECTION.md`.
- What I kept, changed or rejected, and why: I kept all Firestore calls inside `src/services/` (`vendors.js`, `orders.js`, `favourites.js`) as required, and asked to go file-by-file in B5 so I could understand how `updateDoc`, `deleteDoc`, and `onSnapshot` work together before moving on.
- One thing the AI got wrong and how I fixed it: When adding the `.status-steps` and `.order-actions` CSS in `src/index.css`, it matched an existing `.status-steps` rule and duplicated the block at the bottom of the file; we checked `index.css` and removed the duplicate so the styles only live under `/* Week 6 additions */`.

Tool(s): Antigravity (Gemini)
What I asked for: I asked the AI to check where I had stopped in Lab 7, verify my Lab 6 and Lab 7 screenshots, and guide me step by step instead of writing the code directly. With its guidance, I completed the remaining Lab 7 parts: finishing AdminPage.jsx and the role-protected routes in App.jsx, updating orders.js and VendorPage.jsx, building the vendor dashboard (DashboardPage.jsx, VendorOrders.jsx, and MenuManager.jsx), completing firestore.rules (TODO 4–6 and my Digit 3 favourites/{uid} rule), testing the rules in the Rules Playground, and understanding each security rule so I could write my REFLECTION.md answers in my own words.
What I kept, changed or rejected, and why: I chose to type and update the React components and firestore.rules myself so I could understand how role-based routing, vendor ownership, and Firestore rules work. I only asked the AI to directly fix a duplicate export default error in MenuManager.jsx, rename my screenshot files cleanly inside docs/m2/, and draft the completed firestore.rules TODOs for me to review and paste into my file and Firebase Console.
One thing the AI got wrong and how I fixed it: First, when I asked where to find the Rules Playground in Firebase Console, the AI initially told me to click the "Develop and Test" button, which opened an Emulator Suite popup instead; I closed it and scrolled to the bottom-left of the Rules editor to open Rules Playground. Second, when giving me my UID for the Rules Playground simulation, the AI misread the capital I in 86XIFoDgIMaA17c0tpz6RMfnMbn1 as a lowercase l, which caused my allowed-read test to fail until I checked the exact document ID in Firestore Data and copied it directly.

## Week 8
- Tool(s): Antigravity (Gemini)
- What I asked for: Step-by-step guidance through Lab 8: installing and configuring Vitest (`vite.config.js`, `src/setupTests.js`), adding performance optimizations (`memo` in `MenuItemCard.jsx`, `useCallback` and `useMemo` in `CartProvider.jsx`, `React.lazy` in `App.jsx`, and `Suspense` in `Layout.jsx`), moving checkout validation to `src/validation.js`, writing the four Vitest suites (`validation.test.js`, `MenuItemCard.test.jsx`, `ProtectedRoute.test.jsx`, and Digit 3 `features.test.js`), deploying to Firebase Hosting, renaming M2 screenshots, and preparing my Week 8 reflection and documentation.
- What I kept, changed or rejected, and why: I configured Vitest, edited `MenuItemCard.jsx`, `App.jsx`, `Layout.jsx`, `validation.js`, `CheckoutForm.jsx`, and `ProtectedRoute.test.jsx` myself, while asking the AI to help draft `CartProvider.jsx` (keeping my Digit 3 `favourites` intact), `MenuItemCard.test.jsx` (mocking `useAuth` and `useCart` to match my component), `features.js` + `features.test.js`, and the `firebase.json`/`package.json` deploy additions. I also skipped the optional A4/A5 practice deploy so I could deploy the full CampusEats app in B3.
- One thing the AI got wrong and how I fixed it: When guiding me to take the `fig-4-2-hosting-console.png` screenshot, the AI's navigation note assumed Hosting was only under the sidebar dropdown, and earlier when I hit a Vitest startup error it was because my `test` block was placed outside `defineConfig` in `vite.config.js` and my setup file was named `setupTest.js` instead of `setupTests.js`. We verified the exact filenames and Hosting dashboard in Firebase Console, fixed `vite.config.js` and `setupTests.js`, and confirmed all 4 test files (11 tests) and the live deploy at `https://campuseats-2412833.web.app` passed cleanly.
