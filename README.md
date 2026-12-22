# Mamtess: digital shopping mall prototype

Clickable design prototype for **Mamtess**, a digital shopping mall with two ways to get an order:
**Click and Collect** at the mall, and **Home Delivery**. It contains 40 screens, each with a desktop and a mobile version (80 files):
a landing page, the shopper site, checkout, account and after-sale screens, mall staff screens and an admin dashboard.

## Read this first: what this project is, and is not

This is a **design prototype**, exported from a Claude "Design" canvas. It is not a production web app.

- There is **no backend, no database, no payment provider, no login system and no API**. Every product, price, store,
  order, person, code and time you see is **demo data** written into each screen's own script.
- Because of that there are **no environment variables you must set, no API keys and no third-party integrations** to
  configure. Nothing here can be "connected" until a real backend is built.
- Screens are `.dc.html` files. They need the runtime in `project/support.js` to draw. This file is the Design viewer's
  own runtime (it bundles React, MIT licence) copied from the Claude Design canvas. It is not code we wrote: keep it next to the screens, and
  treat it as a black box.
- Each screen is self-contained: markup, styles and its small `Component` script live in the same file.
  You can edit them as text, but this is not a React/Vue/Next project, and there is no build step.

To turn this into the real website you will rebuild these screens in your chosen stack (see "Next steps" below),
using the screens, copy, flows, colours and states as the specification.

## Requirements

- **Node.js 18 or newer** (only to run the tiny local server). Check with `node --version`.
- A current desktop browser (Chrome, Edge, Firefox or Safari).
- Internet access is recommended: the pages load Inter (primary) and Montserrat (headings) from Google Fonts. Without it they fall back to a system font.

## Install dependencies

None. There is no `npm install` step and no `node_modules`. `package.json` exists only to give you the `npm start` and `npm run check` commands.

## Environment variables

None are required. Two optional ones for the local server:

| Variable | Default | Meaning |
| --- | --- | --- |
| `PORT` | `3000` | Port to listen on |
| `HOST` | `127.0.0.1` | Address to listen on (use `0.0.0.0` to open it from a phone on your network) |

Example: `PORT=4000 npm start` (macOS/Linux), or in PowerShell `$env:PORT=4000; npm start`.

## Run it locally

```bash
cd mamtess-prototype
npm start
```

Then open <http://127.0.0.1:3000/>. The first page is an index of every screen. Good places to start:

- Landing page: `/project/Landing.dc.html`
- Shop home: `/project/Main.dc.html`
- Admin overview: `/project/AdminOverview.dc.html`

Without npm you can run `node server.js` directly. Do not open the `.html` files by double-clicking them: the images need
the server to resolve `/_blob/<id>` to `assets/<id>.svg`.

Mobile screens are designed for a 390 px wide window. View them in your browser's device toolbar (Chrome: F12, then the phone icon).

To verify the package is intact, run `npm run check`. It confirms that all screen links and image references resolve.

## Folder structure

```
mamtess-prototype/
  index.html          hub page that links to every screen
  server.js           zero-dependency static server (also maps /_blob/<id> to assets/<id>.svg)
  package.json        npm scripts only, no dependencies
  project/            the design source
    *.dc.html         40 screens, 80 files (desktop file + "Mobile" file for each), plus one blank artboard
    canvas.json       board index from the Claude canvas: titles, order, sizes and positions
    support.js        Design viewer runtime (not our code, see above)
  assets/             31 placeholder SVG illustrations
  scripts/            check-links.js
  docs/               DESIGN-NOTES.md (tokens, screen map, demo data), design-system.html, developer-handoff.md, launch-scope.md
```

File naming: `Main.dc.html` is the desktop home screen and `Mobile.dc.html` is the mobile home screen. Every other screen
is `Name.dc.html` and `NameMobile.dc.html`. `project/Artboard-u90r.dc.html` is a blank artboard from the canvas and can be deleted.

## Demo values you can try

- Cart promo code: `WELCOME10` (10% off).
- Account verification code: `123456`.
- Pickup desk (staff): customer code `MAM-4729`; rider code `RDR-208` (the screen has "Design preview" buttons that fill other cases in for you).
- Login, sign-up and staff request-access forms check the format of what you type, not real accounts.
- Most screens have a **Page state** strip (Normal, Loading, Error, Empty) and some have a **Design preview** strip.
  They are design-review controls and are not part of the final product.

## Editing a screen

Open the file in any editor. A screen has three parts:

1. Markup inside `<x-dc>`, using `{{ value }}` holes, `<sc-if>` and `<sc-for>`.
2. A `<helmet><style>` block with the styles.
3. A `<script type="text/x-dc" data-dc-script>` block with `class Component extends DCLogic { state; renderVals() }`, which holds the demo data and the behaviour.

Refresh the browser to see changes. Links between screens are plain relative links (`href="Cart.dc.html"`).
Images are referenced as `/_blob/<id>`: add a new SVG or image to `assets/` named `<32 hex characters>.svg` or change the reference.

## Documents

- `docs/design-system.html`: colours with measured contrast, type, components, states, motion, accessibility and a token block. Open it in a browser (fonts need internet).
- `docs/developer-handoff.md`: screen map and flow, business rules, data, roles and permissions, states, services to choose, build order and open questions.
- `docs/launch-scope.md`: the approved scope (one mall, five categories, approved 14 Dec 2026), what is in and out of release 1, and a launch checklist.

## Using the Claude canvas view

The side-by-side board view (all screens on one canvas) is a feature of Claude, not of this export. `project/canvas.json`
keeps the layout in case you re-import the files into a Claude Design canvas.

## Next steps to build the real site

See `docs/DESIGN-NOTES.md` for tokens, flows and open decisions. In short, a real build needs:

1. A stack decision, for example Next.js or Nuxt with a database.
2. Real catalogue, stores, stock and prices (the admin screens show what must be editable).
3. Accounts with verification, password reset and staff roles (Admin, Store manager, Store staff, Pickup desk staff).
4. A payment provider (the payment methods on screen are demo types, not confirmed ones).
5. Order flow with pickup codes, substitutions and refunds, plus SMS or email notifications.
6. Real photos, delivery areas and time slots, policies and support contacts (shown in `[brackets]` or as demo values).

## Status and open decisions

- The launch scope (one partner mall, five categories, collection and delivery) was **approved on 14 Dec 2026**. The mall's name and address and the list of stores that will sell are still to be given. An admin can add, rename, hide, reorder and remove categories on the **Stores and categories** screen (Categories tab), so more categories can be added after launch.
- The landing page stats, partners and reviews are invented sample content and are labelled as such. Replace them before launch.
- Only a sample of screens and states was checked in a browser during design. Expect small layout issues, and test everything you rely on.
- Several details are placeholders until the business confirms them: payment methods, mall address and hours, support contacts, returns policy, delivery fees and areas.
