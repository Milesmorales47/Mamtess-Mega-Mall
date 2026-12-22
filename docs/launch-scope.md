# Mamtess launch scope

Dec 14, 2026

## Decision: approved on 14 Dec 2026

Approved: launch Mamtess at **one partner mall with five categories**, instead of city-wide or national. Every screen is designed to that size.

- **Approved:** one mall, five categories (Groceries, Household, Beauty and care, Baby, Electronics), collection and home delivery.
- **To change it later:** name a different mall, add or drop a category, or widen the area. Tell me which and I will adjust the screens and counts.
- **Needed from you either way:** the mall's name and address, and which stores will sell on Mamtess.

## Launch scope

Release 1 is one mall, one pickup desk, five categories and several stores selling through a single cart. One order can mix items from different stores and still arrives as one pickup or one delivery.

| Area | Release 1 | Status |
| --- | --- | --- |
| Mall | One partner mall, name and address to be given | Needs your input |
| Categories | Groceries, Household, Beauty and care, Baby, Electronics | Approved |
| Stores | Several stores in that mall; the six on the screens are demo names | Needs your input |
| Getting the order | Collection at the mall pickup desk, or home delivery | Approved |
| Collection | Pickup code plus photo ID at the desk | Demo wording, to confirm |
| Delivery | Limited delivery areas and time windows | Demo areas, to confirm |
| Orders | One order, one pickup or delivery, even with several stores | Designed |
| Accounts | Customers must log in or sign up before checkout | Designed |
| Mall team | Admin, Store manager, Store staff and Pickup desk staff, with admin approval of new staff | Designed |

The prototype uses demo times (collection ready in about 45 minutes, delivery within 2 hours), a demo delivery fee of ₦1,500 and a demo 24-hour pickup hold. These are placeholders, not Mamtess policy.

## In release 1

The design has 40 screens, each with a desktop and a mobile version: 25 customer screens (including the landing page and the two checkout sign-in screens), 4 mall staff screens and 11 admin screens. Every screen has loading, empty and error states where they apply.

| Area | Screens |
| --- | --- |
| Landing | Landing page with live categories and stores, stats, partners and reviews (all sample content) |
| Browse | Home with flash and holiday sales, All categories, Product list, Search, Product details |
| Buy | Cart, checkout sign-in, Pickup or delivery, Delivery address and slot, Pickup point and time, Payment, Review order |
| After payment | Payment result, Order confirmation with pickup code, Order history, Order details and tracking with cancel |
| After sale | Missing item (substitute or refund), Returns and refunds, Help and FAQs |
| Account | Sign up and login, Verification, Password recovery, Account home |
| Mall staff | Staff login, Incoming orders, Confirm stock and pack, Pickup desk (verify code or hand to rider) |
| Admin | Overview, Products and stock, Add or edit product, Price updates, Flash and holiday sales, Sale editor, Stores and categories, Store editor, Staff and access, All orders, Activity log |

## Not in release 1

These were left out on purpose to keep the first launch small. Each can be added once the first mall is running.

- **Wishlist and saved products** as a full feature (the heart on cards is visual only).
- **Product reviews and ratings** on product pages.
- **Store directory** pages for each store.
- **Notification centre** inside the site (order messages go by email or text instead).
- **Sign-in with Google, Facebook or similar**, until you choose providers.
- **Saved payment methods and notification settings** in the account.
- **Customers, promo codes and reports** in the admin; only the core admin set is designed.
- **More malls and more cities. Extra categories can be added later by an admin on Stores and categories; launch itself stays at five.**
- **Privacy, terms and returns policy** as full pages; they can be plain text pages at launch.

## Assumptions and facts still to confirm

Every value below is demo content in the prototype. None of it is a Mamtess fact until you confirm it.

| Item | Demo value on the screens | Who confirms |
| --- | --- | --- |
| Mall name, address, opening hours | Bracketed placeholders; hours shown as 9 am to 8 pm | You |
| Stores | Fresh Basket, The Daily Bakery, HomeCare Plus, Glow Corner, Little Steps, Tech Haven | You and the stores |
| Prices, brands and stock | Made-up products with ₦ prices | Each store |
| Collection time | Ready in about 45 minutes | Mall and stores |
| Delivery | Within 2 hours, ₦1,500 fee, "Nearby area 1 to 3" | You and a delivery partner |
| Pickup hold time | 24 hours | You |
| Return window and refund time | 30 days; 3 to 5 working days | You |
| Payment methods | Card, bank transfer, pay at pickup (demo types) | You and a payment provider |
| Support phone, email and hours | Bracketed placeholders | You |
| Landing page stats, partners and reviews | Sample figures, sample partners, sample reviews | Replace with real ones before launch |
| Staff roles and who sees what | Four roles; only the Overview shows the Store manager view | You |

One rule to check: I assumed each store packs only its own items. If packing happens in one central place at the mall, the staff screens need to change.

## Launch readiness checklist

The design is not the same as a live shop. These need to happen before customers can order.

- [ ] Keep to the approved scope (one mall, five categories) unless a change is agreed
- [ ] Confirm the mall, its address, hours and the pickup desk location
- [ ] Sign up the first stores and agree who packs which orders
- [ ] Replace demo products, prices and stock with real ones, and real photos
- [ ] Choose a payment provider and the payment methods to offer
- [ ] Set delivery areas, time windows, fee and delivery partner or riders
- [ ] Write the returns, refund, privacy and terms pages
- [ ] Set the support phone, email and hours
- [ ] Replace the landing page sample stats, partners and reviews with real ones
- [ ] Create the first admin account and approve the first staff
- [ ] Build the site from the screens and test with real orders end to end
- [ ] Test with a small group of customers at the mall before opening to everyone
