# 🍲 Akara & Koko — Local Food Ordering & MoMo PSB PWA

A lightweight, mobile-first Progressive Web App (PWA) built for **Akara & Koko** (Adeun, Abeokuta, Ogun State) to streamline walk-in QR ordering, direct **MoMo PSB** bank transfers, and instant **WhatsApp** order confirmations—with full **English / Yorùbá** bilingual support and **Day / Night / Auto** adaptive theming.

---

## ✨ Key Features

- **Digital Menu & Cart:** Browse freshly fried *Àkàrà* and hot *Kókó / Ògì* (bottled or servable) with instant quantity and total calculation.
- **Direct MoMo PSB Payment Flow:** Displays the vendor's 10-digit MoMo PSB account number, one-tap copy button, MTN MoMo USSD dial trigger (`*671#`), and scannable QR code.
- **One-Tap WhatsApp Order & Receipt Alert:** Formats the customer's itemized cart, delivery mode, and MoMo transfer note into a pre-filled WhatsApp message sent directly to the vendor.
- **Printable Shop Counter QR Poster (`print-qr.html`):** Print-ready A5/A4 counter standee allowing walk-in customers to scan with their phone camera, view the menu, and transfer directly to MoMo PSB.
- **Bilingual UI (English & Standard Yorùbá):** Instant toggle between English and tone-marked, idiomatic Yorùbá (*Àtòjọ Oúnjẹ*, *Ìsanwó*, *Àdàkọ Nọ́ńbà Àkọọ́lẹ̀*).
- **3-Mode Theme Switcher:** Seamless toggle across **Auto** (follows device system theme), **Day (`Ọ̀sán`)**, and **Night (`Òru`)** modes.
- **Offline-Ready PWA:** Includes `manifest.json` and `service-worker.js` for home-screen installation and fast repeat loads on low-bandwidth mobile connections.

---

## 🗂️ Project Structure

```text
akara-koko-app/
├── css/
│   └── style.css          # Responsive layout & Light/Dark theme variables
├── data/                  # Menu & order data store
├── images/                # Product visuals (akara.png, koko-bottle.png, koko-cup.png)
├── js/
│   └── app.js             # Cart logic, MoMo PSB config, WhatsApp dispatch, i18n & theme toggle
├── index.html             # Main storefront & checkout interface
├── print-qr.html          # Printable vendor counter QR standee
├── manifest.json          # PWA metadata
├── service-worker.js      # Offline caching worker
├── server.js              # Optional Node.js/Express backend server
├── .env.example           # Environment variable template
└── package.json