# Design notes

## Identity
- Brand: **Mamtess** (logo is a text treatment: "MAM" in dark, "TESS" in red).
- Style: minimal red and white, generous white space, rounded cards and buttons, quiet product cards. Farfetch was used as inspiration for the editorial feel.
- Colours: primary red `#E53935` (logo accent, nav underline), button red `#C62828` (white text on `#E53935` fails WCAG AA contrast), text `#222222`, secondary text `#737373` / `#555555`, background grey `#F7F7F7`, border `#EAEAEA`, white `#FFFFFF`.
- Fonts from Google Fonts: **Inter** (300 to 700, plus italic) is primary, for body text, controls and notes. **Montserrat** (600 to 900) is secondary, for headings, the logo, uppercase labels and large figures. Weights: black 900 for the landing hero, extra bold 800 for page titles and the logo, bold 700 for section headings, semi-bold 600 for small headings and buttons, light 300 for large intro text, italic for notes and hints.
- Accessibility target: WCAG 2.2 AA. Touch targets of 44 px or more, state shown in words and not by colour alone, motion switched off for `prefers-reduced-motion`.

## Screens (each has a desktop and a mobile version, with loading, empty and error states where they apply)
- Landing: `Landing` (live categories and stores are simulated; stats, partners and reviews are labelled sample content; scroll parallax on desktop and mobile)
- Browse: `Main` (desktop home) / `Mobile` (mobile home), `Categories`, `Listing` (Groceries), `Search` (suggestions, results, no results), `ProductDetail`
- Checkout: `Cart`, `AuthCheckout` and `VerifyCheckout` (sign-in required before checkout), `Fulfilment` (choose pickup or delivery), `Address` (delivery address and slot), `Pickup` (pickup point and time), `Payment`, `Review`, `PaymentResult` (success, pending, failed, cancelled), `Confirmation`
- Account and after-sale: `Auth`, `Verify`, `Recover`, `Account`, `Orders`, `OrderDetail`, `MissingItem`, `Returns`, `Help`
- Mall staff: `StaffAuth` (login and request access), `StaffOrders`, `StaffPack`, `StaffPickup`
- Admin: `AdminOverview`, `AdminProducts`, `AdminProductEdit`, `AdminPrices`, `AdminSales`, `AdminSaleEdit`, `AdminBanners`, `AdminStores`, `AdminStoreEdit`, `AdminStaff`, `AdminOrders`, `AdminActivity`

## Flows
- Shopper: Landing, Home, Category or Search, Product, Cart, **sign in (required before checkout)**, Pickup or delivery, Address and slot (delivery) or Pickup point and time (collection), Payment, Review, Payment result, Confirmation, Order history and details.
- After-sale: Missing item (accept a substitute or a refund), Returns and refunds, Help.
- Staff: pack the order (confirm stock per item), then pickup desk (verify customer code, or hand to a rider).
- Admin: products and stock, price updates, flash and holiday sales, banners and images (landing and home hero, sale and offer banners, category pictures: upload or pick from the library, description, link, optional dates, undo; admin only, view-only on phone), stores and categories (two tabs: Stores, Categories), staff and access requests, all orders, activity log.

## Rules decided with the owner
- Checkout always requires an account (login or sign-up) after items are in the cart.
- **Admin is edit-on-computer, view-on-phone.** On a phone the admin screens are view-only (stock, prices, sales, stores, categories, staff, orders and the activity log). Add, edit, remove, pause, approve and cancel actions exist on desktop only. The phone editor screens (add or edit product, price updates, create or edit sale, add or edit store) show an "Editing needs a computer" notice. Store staff and pickup desk staff still pack and hand over orders on a phone.
- Staff and admin accounts: **request access, admin approves**. Roles: Admin (whole mall), Store manager (own store), Store staff, Pickup desk staff.
- One order can mix several stores and is collected or delivered together.
- Product states: in stock, few left (5 or fewer in the demo), sold out (with "Notify me when back").

## Demo data (not real)
Stores: Fresh Basket, HomeCare Plus, Glow Corner, Little Steps, Tech Haven, The Daily Bakery. Currency is naira (₦). Delivery fee ₦1,500,
collection ready in about 45 minutes, delivery within 2 hours, 24-hour pickup hold, 30-day return window, refunds in 3 to 5 working days.
All of these are placeholders for the business to confirm. Anything in `[brackets]` on a screen is an unconfirmed detail.

## Documents in this package
`docs/design-system.html` (open it in a browser), `docs/developer-handoff.md` and `docs/launch-scope.md`. The launch scope (one mall, five categories) was approved on 14 Dec 2026.

## Not designed yet (from the original 10-stage brief)
Formal prototype test plan and validation. Category management is designed (Admin, Stores and categories, Categories tab: add, rename, hide, reorder, remove). The product list, home page and shop menu do not yet read from it, because the prototype cannot share data between screens. Screens deliberately left for later: wishlist,
notification centre, reviews and ratings, store directory, saved payment methods, social sign-in.
