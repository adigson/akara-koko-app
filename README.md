# 🍲 Akara & Koko — Local Food Ordering & MoMo PSB PWA

A lightweight, mobile-first Progressive Web App (PWA) built for **Akara & Koko** (Adeun, Abeokuta, Ogun State) to support walk-in QR ordering, direct **MoMo PSB** transfer instructions, and transparent **WhatsApp** order drafts—deployed as a static site on **Vercel** with full **English / Yorùbá** bilingual support and **Day / Night / Auto** adaptive theming.

**Live App:** `https://akara-koko-app.vercel.app`

---

## ✨ Key Features

- **Digital Menu & Cart:** Browse freshly fried *Àkàrà* and hot *Kókó / Ògì* (bottled or servable) with live quantity controls, delivery-zone pricing, and grand-total calculation.
- **Honest Two-Step Checkout (Free-Tier Safe):** Separates WhatsApp draft handoffs from transfer claims so no UI toast or message implies payment has cleared:
  - **Open WhatsApp Order Draft (`#sendWhatsappDraftBtn`):** Logs a `draft_only` record and opens `wa.me` prefixed with `[DRAFT - UNVERIFIED PAYMENT]`.
  - **Pending Verification Action (`#markPendingTransferBtn`):** Moves the local order record to `pending_momo_verification` (`verified: false`) without marking it paid.
  - **Status Banner (`#paymentStatusBanner`):** Displays theme-aware `status-unverified` and `status-pending` states in both English and Yorùbá.
- **Direct MoMo PSB Payment Flow:** Displays the vendor account (`8030416896` — `SAFIRIYU KAFAYAT BOLANLE`), one-tap copy, MTN MoMo USSD dial helper (`*671#`), and QR account details (with explicit non-verification disclaimers).
- **Printable Shop Counter QR Poster (`print-qr.html`):** Balanced A5/A4 counter standee pairing the QR code with payment disclaimers and the counter rule that WhatsApp drafts do not count as payment.
- **Bilingual UI (English & Standard Yorùbá):** Instant toggle via `localStorage` (`ak_lang`) across menus, buttons, themes, and payment status banners.
- **3-Mode Theme Switcher:** Toggle across **Auto** (system preference), **Day (`Ọ̀sán`)**, and **Night (`Òru`)** using CSS custom properties in `css/style.css` (including `--warning-fg` for dark-mode readability).
- **Offline-Ready Static PWA:** Uses `manifest.json`, `service-worker.js`, and `localStorage` (`akaraKokoOrders`, `ak_orders`) for zero-backend hosting on Vercel.

---

## 🗂️ Project Structure

```text
akara-koko-app/
├── css/
│   └── style.css          # Responsive layout, theme tokens & status banners
├── data/                  # Menu & order reference data
├── images/                # Product visuals (akara.png, koko-bottle.png, koko-cup.png)
├── js/
│   └── app.js             # Cart, draft/pending state machine, WhatsApp handoff, i18n & theme
├── index.html             # Main storefront, MoMo PSB card & two-step checkout
├── print-qr.html          # Printable counter QR poster with verification rules
├── vercel.json            # Static build/output config for Vercel
├── manifest.json          # PWA metadata
├── service-worker.js      # Offline caching worker
├── .env.example           # Optional environment template (for non-static/local servers)
├── package.json           # Validated manifest & optional scripts
└── backend/               # Optional server code kept outside Vercel's static root
    └── server.js