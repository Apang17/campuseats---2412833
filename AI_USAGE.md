# AI usage log

## Week 1
- ## Week 1

- Tool(s): Claude and ChatGPT (Codex)

- What I asked for:
  I asked Claude to guide me step by step through Lab 1 Part B,
  including setting up the Vite project, pushing my project to
  GitHub, removing unnecessary boilerplate code and creating
  React components such as Header, VendorCard, MenuItemCard
  and Footer. I also asked for guidance on preparing AI_USAGE.md
  and REFLECTION.md. During a later review, I used ChatGPT to
  help me understand the reflection questions, draft answers
  and improve my grammar.

- What I kept, changed or rejected, and why:
  I followed Claude's guidance for setting up the project and
  using Git commands. However, after noticing that my lecturer
  had already provided the code in the lab checklist, I replaced
  several components suggested by Claude with my lecturer's
  version to ensure that my project followed the required
  structure and styling.

- One thing the AI got wrong and how I fixed it:
  Claude initially provided an App.jsx structure that did not
  include the required section elements and the "Popular items"
  section. Besides that, the Header component was missing
  className="cart" on the Cart link. I compared the suggested
  code with my lecturer's checklist and replaced it with the
  correct version.

## Week 2
- Tool(s): Claude

- What I asked for:
  I asked Claude to guide me step by step through creating
  vendors.js, passing props between components, rendering
  lists using .map() and implementing vendor selection using
  useState. I also asked for help implementing the Add to cart
  functionality and updating the cart badge whenever a user
  adds a menu item.

- What I kept, changed or rejected, and why:
  I followed the lecturer's code structure and used Claude's
  guidance to understand how data is passed from parent
  components to child components through props. I also kept
  the implementation of vendors.find() to retrieve the
  selected vendor and the spread operator (...prevCart) to
  add new items without directly modifying the existing cart
  array. I initially used the sample vendor data before
  replacing it with my own restaurant's data in Week 3.

- One thing the AI got wrong and how I fixed it:
  I did not identify any specific mistakes made by Claude
  during this week's lab. However, I encountered a Vite error
  stating "Failed to resolve import ./data/vendors.js".
  After checking my project files, I realised that I had
  accidentally named the file vendor.js instead of vendors.js.
  I corrected the filename to match the import statement,
  which resolved the error.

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

## Week 9
- Tool(s): Antigravity (Gemini)

- What I asked for: I asked for step-by-step guidance to complete Lab 9 Part B, which involved turning CampusEats into a Progressive Web App (PWA). This included adding app icons, creating the web manifest, improving the mobile layout, setting up the service worker for caching, adding the Install button, and configuring Firebase Hosting. I also asked for help adding the "My favourites" shortcut for Digit 3 and deploying the app.

- What I kept, changed or rejected, and why: I followed the guidance and created or edited each file myself. I checked each part before moving on to make sure I understood the changes and that everything worked properly. I also committed the "My favourites" shortcut separately before deploying the app to https://campuseats-2412833.web.app.

- One thing the AI got wrong and how I fixed it: For TODO 3, the AI provided the entire SHELL array when I only needed four lines for the app icons. This caused a syntax error because the array was declared twice. I asked the AI to review the file and removed the duplicate code. I also corrected the placement of the Install button in Header.jsx and the headers section in firebase.json before committing my changes.