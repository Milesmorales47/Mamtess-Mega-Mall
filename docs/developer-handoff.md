# Mamtess developer handoff

Dec 14, 2026

## What is handed over

The handoff is a clickable prototype of the Mamtess shopping mall: 40 screens, each with a desktop and a mobile version. It is a specification to rebuild from, not code to deploy. It has no backend, no database and no real integrations.

- **Screens:** one file per screen, desktop and mobile, with loading, empty and error states. A "Design preview" or "Page state" strip at the top of most screens switches between states; it is for review only and is not part of the product.
- **Demo data:** every product, price, order, code, person and time is made up and lives inside each screen's script. Treat all of it as placeholder.
- **Images:** 31 original placeholder illustrations. Real product photos replace them.
- **Type and colour:** Inter for body text and Montserrat for headings; primary red #E53935 for the logo accent and navigation underline, #C62828 for buttons because white on #E53935 fails WCAG AA contrast.
- **Behaviour shown:** flows, form checks, stock states, totals and the cart rules work in the prototype, so a developer can click through to see what each screen should do.
- **Not decided:** the launch scope (one partner mall, five categories) was approved on 14 Dec 2026; see the launch scope doc. The mall's name and its stores are still to be given.

## Screen map and main flows

A customer moves from the landing page to the shop, signs in at checkout, chooses collection or delivery, pays, and then tracks the order. Mall staff and admins use separate screens behind their own login.

```mermaid
flowchart LR
  A[Landing page] --> B[Browse and search] --> C[Cart] --> D{{Log in and verify - required before checkout}}
  D --> E{Pickup or delivery?}
  E -- delivery --> F[Delivery address and slot] --> G[Payment]
  E -- collection --> H[Pickup point and time] --> G
  G --> I[Review order] --> J[Payment result] --> K[Order confirmed with pickup code]
  K --> L[Order details and tracking] --> M[Staff pack the order] --> N[Pickup desk or rider handover] --> O[Collected or delivered]
```
The sign-in gate sits between the cart and the choice of pickup or delivery. Delivery and collection use different screens but meet again at payment, and staff screens take over once the order is paid.

Each screen is one file with a desktop version; the mobile version adds "Mobile" to the file name, except the home screen (`Main` for desktop, `Mobile` for mobile).

| Area | Screens (file name) |
| --- | --- |
| Landing | Landing page (Landing) |
| Browse | Home (Main), All categories (Categories), Product list (Listing), Search (Search), Product details (ProductDetail) |
| Cart and sign-in | Cart (Cart), Checkout log in or sign up (AuthCheckout), Checkout verification (VerifyCheckout) |
| Checkout | Pickup or delivery (Fulfilment), Delivery address and slot (Address), Pickup point and time (Pickup), Payment (Payment), Review order (Review) |
| After payment | Payment result (PaymentResult), Order confirmation (Confirmation), Order history (Orders), Order details and tracking (OrderDetail) |
| After sale | Missing item (MissingItem), Returns and refunds (Returns), Help and FAQs (Help) |
| Account | Log in or sign up (Auth), Verification (Verify), Password recovery (Recover), Account home (Account) |
| Mall staff | Staff log in or request access (StaffAuth), Incoming orders (StaffOrders), Confirm stock and pack (StaffPack), Pickup desk (StaffPickup) |
| Admin | Overview (AdminOverview), Products and stock (AdminProducts), Add or edit product (AdminProductEdit), Price updates (AdminPrices), Flash and holiday sales (AdminSales), Sale editor (AdminSaleEdit), Banners and images (AdminBanners), Stores and categories (AdminStores), Store editor (AdminStoreEdit), Staff and access (AdminStaff), All orders (AdminOrders), Activity log (AdminActivity) |

## Business rules the screens enforce

These rules are built into the prototype. A developer should implement them on the server, not only in the browser.

| Area | Rule |
| --- | --- |
| Checkout access | A customer must log in or create an account, and verify it, before checkout. The cart is kept while they sign in. |
| One order | One cart can hold items from several stores and still becomes one order with one pickup or delivery. |
| Pickup or delivery | The customer chooses once for the whole order. Collection is free; delivery has a fee. |
| Stock | An item with 5 or fewer left shows "Only N left" and the quantity stops at what is available. A sold-out item cannot be bought; it offers "Notify me when back". |
| Sold-out in cart | Checkout stays disabled until the sold-out item is removed or saved for later. |
| Continue buttons | "Continue" stays disabled until required fields are valid, with a line saying what is missing. |
| Delivery area | An area Mamtess does not deliver to shows a warning and offers collection instead. |
| Time slots | Slots can be fully booked and cannot be chosen. Same-day "fastest" slots exist for today only. |
| Pay at pickup | Offered for collection orders only, never for delivery. |
| Pickup | Staff hand over only after the pickup code matches and they have checked the collector's photo ID. |
| Rider handover | Staff hand bags to a rider only after the rider's code matches and the bags are counted and checked. |
| Cancel | A customer can cancel only while the order is being packed, and must give a reason. |
| Missing item | When an item is out of stock, the customer picks a substitute or a refund per item; no reply in the time limit means a refund. |
| Returns | Only items inside the return window; fresh food only if damaged, spoiled or wrong. |
| Promo code | One code per order; the demo code gives 10% off. |
| Verification | A 6-digit code with limited tries, a wait before resending and an expiry. |
| Staff accounts | New staff request access; an admin approves and assigns one of four roles. |
| Admin changes | Price updates, stock changes, hiding or removing products, pausing stores, changing categories, and ending sales are recorded in an activity log. A category that still has products can only be removed after they are moved to another category, and a hidden category disappears from the shop menu together with its products. |
| Banners and images | Admins can set pictures for the landing and home hero, flash sale, holiday sale and offer banners, and the five category pictures. JPG, PNG or WebP, up to 2 MB, with a required picture description and an optional link and start and end dates. Pictures under the recommended width get a warning, not a block. Changes can be undone, and removing a picture shows a plain colour. Admin only. The phone version is view-only. |

The numbers in these rules (5 or fewer, 15-minute reply window, 30-day returns, 3 tries, 30-second resend) are demo values to be set by Mamtess.

## Data the product needs

The fields below come from what the screens show and edit. Names are suggestions; the developer owns the final schema.

| Entity | Main fields | Notes |
| --- | --- | --- |
| Store | name, logo, status (active, paused), contact | Pausing a store hides its products. |
| Category | name, picture, subcategories | Five at launch. |
| Product | name, brand, store, category, price, old price, stock, "few left" level, photos, visible, SKU, sizes | Sizes change the price and SKU. |
| Sale | title, type (flash or holiday), dates, discount, products, status (live, scheduled, paused, ended) | Flash sales also show a countdown and units left. |
| Customer | name, email, phone, password, email and phone verified, saved addresses, default address |  |
| Cart | customer, lines (product, quantity), saved-for-later lines, promo code | Kept while the customer signs in. |
| Order | number, customer, fulfilment (collection or delivery), address or pickup point, time slot, collector (name, phone), lines grouped by store, subtotal, fee, discount, total, payment method and status, order status | Statuses: placed, being packed, packed or ready, out for delivery, collected or delivered, cancelled. |
| Pickup code | order, code, state (waiting, collected) | Shown to the customer after payment. |
| Missing-item choice | order line, substitute offered, customer choice (substitute or refund), amount difference |  |
| Return | order, items, reason, method (bring in or collect), status (requested, refunded, rejected), refund amount |  |
| Staff user | name, email, role, store, status (pending, active, suspended) | Roles in the next section. |
| Activity log entry | who, what changed, when, store | Filterable by person and kind. |
| Support message | contact, optional order number, message |  |

## Roles and permissions

There are four staff roles, chosen by an admin when approving an access request. The prototype only demonstrates the role difference on the Admin overview (a "viewing as" strip) and in where each role lands after login. The table below is the intended rule set for the developer to enforce, and Mamtess should confirm it.

| Capability | Admin | Store manager | Store staff | Pickup desk staff |
| --- | --- | --- | --- | --- |
| See all stores and the whole mall overview | Yes | Own store only | No | No |
| Add, edit, hide or remove products | Yes | Own store | No | No |
| Change stock (in stock, few left, sold out) | Yes | Own store | No | No |
| Update prices | Yes | Own store | No | No |
| Create, edit, pause or end flash and holiday sales | Yes | No | No | No |
| Add, pause or remove stores, and add, hide, reorder or remove categories | Yes | No | No | No |
| Approve access requests, set roles, suspend staff | Yes | No | No | No |
| See all orders and escalate or cancel | Yes | Own store | No | No |
| Pack orders (confirm stock, offer substitutes) | Yes | Yes | Own store | No |
| Verify pickup codes and hand over to rider | Yes | Yes | No | Yes |
| See the activity log | Yes | Own store | No | No |

A staff member who is pending or suspended cannot log in. After login, each role goes to its own first screen: Admin to the overview, Store manager to Products and stock for their own store, Store staff to incoming orders, Pickup desk staff to the pickup desk.

## States every screen must handle

Every screen was designed with these states. The "Page state" strip on each prototype screen switches between them.

| State | What the user sees | Example |
| --- | --- | --- |
| Loading | Grey placeholder shapes that match the real layout; no spinner over blank space | Flash sales and Popular products on the home screen |
| Empty | A friendly message and one clear next action | "You have no orders yet" with "Start shopping" |
| Error | What went wrong in plain words, whether their data is safe, and "Try again" | "We could not load this order. Your order is safe." |
| Failure banner | A message above the form, keeping what the user typed | "Your card was declined" on Payment |
| Field error | A message under the field once the user leaves it or presses continue | "Use MM/YY" |
| Disabled action | A greyed button with a line saying what is missing | "To continue, choose a delivery time." |
| Stock | In stock, "Only N left", "Sold out" with "Notify me"; always in words, not colour alone | Product cards and product page |
| Success | A clear confirmation with the next step | "Order confirmed" with the pickup code |

Accessibility rules applied throughout: text meets WCAG 2.2 AA contrast, buttons and tap targets are at least 44 px, status is never shown by colour alone, and animation switches off for people who ask their device to reduce motion.

## Integrations and services to choose

Nothing is connected in the prototype. Each row is a service the real product needs, and Mamtess has not chosen any of them yet.

| Need | Used by | Decision to make |
| --- | --- | --- |
| Payments | Payment, Payment result, refunds | Which provider, and which methods: card, bank transfer, pay at pickup |
| Refunds | Missing item, Returns, cancel | Refund to the original method, and how long it takes |
| Email and text messages | Verification, order updates, password reset, notify me | One provider for email and one for SMS or WhatsApp |
| Delivery | Delivery slots, rider handover | Own riders or a delivery partner; areas, fees, time windows |
| Image storage | Product photos, store logos | Where photos are stored and resized |
| Search | Search screen | Built into the database at first, or a search service later |
| Maps | Delivery address, pickup directions | Whether to use a map service or keep a static pickup description |
| Authentication | Customer and staff login | Own login with email or phone, or a managed service |
| Hosting and database | Everything | Where the site and data run |

The verification code and promo code in the prototype (123456 and WELCOME10) are demo values and must be replaced by real logic.

## Suggested build order

This order gets a customer from browsing to a collected order first, and leaves the back-office tools until real orders exist to manage.

1. **Foundation:** design tokens (colours, Inter and Montserrat), shared components, the database, and login for customers and staff.
2. **Catalogue:** stores, categories, products, stock and photos, with a basic way to add them (the admin product screens).
3. **Browse:** home, all categories, product list, search and product details.
4. **Cart and checkout sign-in:** cart rules, sold-out handling and the account gate.
5. **Fulfilment and payment:** pickup or delivery choice, address and slots, pickup point and time, payment, review, payment result.
6. **Order lifecycle:** confirmation with pickup code, order history, order details and tracking, cancel.
7. **Mall staff tools:** incoming orders, pack and confirm stock, pickup desk and rider handover.
8. **After sale:** missing item (substitute or refund), returns and refunds, help and FAQs.
9. **Admin:** overview, prices, flash and holiday sales, stores and categories, staff and access requests, all orders, activity log.
10. **Landing page and polish:** landing page with live data, flash and holiday sales on the home page, loading, empty and error states checked on every screen.
11. **Launch checks:** end-to-end orders with real stores, accessibility check, and a trial with a small group at the mall.

The prototype does not give time or cost estimates; the developer should size each step.

## Open questions and known gaps

Questions for Mamtess

- [ ] Launch scope approved on 14 Dec 2026 (one mall, five categories). Which mall, and will more categories be added soon? Admins add, rename, hide, reorder and remove categories on the Stores and categories screen (Categories tab).
- [ ] What are the mall's name, address, opening hours and pickup desk location?
- [ ] Which stores sell on Mamtess, and does each store pack its own items or does the mall pack centrally?
- [ ] Which payment provider and which payment methods?
- [ ] Which areas, time windows and fee for delivery, and who delivers?
- [ ] What are the real returns, refund and pickup-hold policies?
- [ ] What are the support phone, email and hours?
- [ ] Which sign-in providers, if any, besides email and phone?
- [ ] Should a new customer be able to check out before verifying their phone or email? The prototype requires verification.
- [ ] Is the Store manager's limit to their own store the right rule?

Known gaps in the prototype

- All content is demo content: products, prices, brands, stores, people, codes and times.
- Product pictures are original placeholder illustrations, not photos; there are no store logos.
- The prototype was checked in a browser emulator and a sample of screens was looked at; not every state on every screen was reviewed by eye.
- Screens do not pass data to each other, so for example the pickup code on Confirmation is not the one on the Pickup desk screen.
- Wishlist, product reviews, store pages and an in-site notification centre are not designed.
- Admin screens other than the Overview show the full admin view; the Store manager view is not shown on every screen.
- Landing page stats, partners and reviews are labelled sample content and must be replaced.
- The type uses Google Fonts, which need an internet connection.
