// === VENDOR PAYMENT & WHATSAPP CONFIG ===
const VENDOR_CONFIG = {
  shopName: "Akara & Koko — Adeun",
  whatsappNumber: "2348030416896", // Vendor WhatsApp in international format (no +)
  momoAccountNumber: "8030416896", // 10-digit MoMo PSB account number
  momoAccountName: "SAFIRIYU KAFAYAT BOLANLE",
  bankName: "MoMo Payment Service Bank (MoMo PSB)",
  liveMenuUrl: window.location.origin
};

const MOMO_CONFIG = {
  accountNumber: VENDOR_CONFIG.momoAccountNumber,
  accountName: VENDOR_CONFIG.momoAccountName,
  whatsapp: VENDOR_CONFIG.whatsappNumber,
};

// Copy MoMo account number with instant feedback
function copyMomoAccount() {
  const btn = document.getElementById("copy-momo-btn");
  const copiedLabel = translations[language]?.copied || "Copied!";
  const fallbackCopy = () => {
    const temp = document.createElement("textarea");
    temp.value = VENDOR_CONFIG.momoAccountNumber;
    temp.setAttribute("readonly", "");
    temp.style.position = "absolute";
    temp.style.left = "-9999px";
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    document.body.removeChild(temp);
  };

  const onCopied = () => {
    if (!btn) return;
    const original = btn.textContent;
    btn.textContent = `${copiedLabel} ✓`;
    setTimeout(() => {
      btn.textContent = original;
    }, 2000);
  };

  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(VENDOR_CONFIG.momoAccountNumber).then(onCopied).catch(() => {
      fallbackCopy();
      onCopied();
    });
  } else {
    fallbackCopy();
    onCopied();
  }
}

// Launch MTN MoMo USSD dialer directly on mobile devices
function dialMomoUSSD(amount = "") {
  const ussd = amount
    ? `tel:*671*1*${VENDOR_CONFIG.momoAccountNumber}*${amount}%23`
    : "tel:*671%23";
  window.location.href = ussd;
}

// Format cart items and open WhatsApp with pre-filled order + payment note
function sendOrderToWhatsApp(cartItems, totalAmount, customerName = "", deliveryNote = "Pickup at Shop") {
  if (!cartItems || cartItems.length === 0) {
    alert("Please add Akara or Koko to your order first.");
    return;
  }

  const lines = cartItems.map(
    (item, idx) => `${idx + 1}. ${item.name} x${item.qty} — ₦${(item.price * item.qty).toLocaleString()}`
  );

  const message = [
    `*NEW ORDER — ${VENDOR_CONFIG.shopName.toUpperCase()}* 🍲`,
    customerName ? `*Customer:* ${customerName}` : null,
    `*Mode:* ${deliveryNote}`,
    "--------------------------",
    ...lines,
    "--------------------------",
    `*Total Due (Unverified):* ₦${totalAmount.toLocaleString()}`,
    `*Pay To:* ${VENDOR_CONFIG.bankName} (${VENDOR_CONFIG.momoAccountNumber})`,
    "",
    "_[DRAFT - UNVERIFIED PAYMENT] Please attach transfer receipt/reference after sending._"
  ]
    .filter(Boolean)
    .join("\n");

  const waUrl = `https://wa.me/${VENDOR_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
}

let cart = [];
let total = 0;
let deliveryFee = 0;
let language = localStorage.getItem("ak_lang") || "en";
let adminToken = "";
const DEFAULT_ADMIN_PASS = "4arinpe@ADEUN)(";
let momoDetailsLoaded = false;

const translations = {
  en: {
    tagline: "Fresh • Hot • Bottled or Servable",
    admin: "Admin",
    menu: "Menu",
    akara5: "Akara (5 pcs)",
    koko: "Koko (Pap / Ogi)",
    add: "Add",
    addToCart: "Add to Cart / Order",
    cart: "Your Cart",
    location: "Delivery location",
    address: "Delivery Address",
    pickup: "Pickup at Shop",
    time: "Delivery date and time",
    payment: "Payment",
    checkout: "Checkout / Payment",
    cash: "WhatsApp / Cash on delivery",
    whatsappCash: "Pay via WhatsApp after delivery",
    momo: "MoMo PSB Transfer",
    accountNumber: "Account Number",
    copyAccount: "Copy Account Number",
    copied: "Copied!",
    scanQr: "Scan QR Code to Pay",
    printQr: "Download / Print QR Note",
    whatsapp: "Place order via WhatsApp",
    receipt: "Download receipt PDF",
    orders: "Orders",
    close: "Close",
    themeMode: "Day / Night / Auto Mode"
  },
  yo: {
    tagline: "Tútù-yọ̀ • Gbígbóná • Nínú Ìgò tàbí Abọ́",
    admin: "Alákòóso Ilé-Ìtajà",
    menu: "Àtòjọ Oúnjẹ",
    akara5: "Àkàrà (Ẹyọ Márùn-ún)",
    koko: "Kókó / Ògì Gbígbóná",
    add: "Fi kún",
    addToCart: "Fi Kún Àpò Ìrajà",
    cart: "Aṣayan rẹ",
    location: "Ibi fífiránṣẹ́",
    address: "Ibùdó Ìfijiṣẹ́ Oúnjẹ",
    pickup: "Ìgbàlọ́wọ́ ní Ilé-Ìtajà",
    time: "Ọjọ́ àti àsìkò fífiránṣẹ́",
    payment: "Ìsanwó",
    checkout: "Ìsanwó & Ìpàṣẹ Oúnjẹ",
    cash: "WhatsApp / Sanwo lẹ́yìn fífiránṣẹ́",
    whatsappCash: "Ìfitọ́nilétí WhatsApp / Sanwó Lẹ́yìn Ìfijiṣẹ́",
    momo: "Ìfowópamọ́sí / Ìfiránṣẹ́ Owó MoMo PSB",
    accountNumber: "Nọ́ńbà Àkọọ́lẹ̀ Owó",
    copyAccount: "Ṣe Àdàkọ Nọ́ńbà Àkọọ́lẹ̀",
    copied: "A Ti Ṣe Àdàkọ Rẹ̀!",
    scanQr: "Ṣe Àyẹ̀wò Àmì QR Láti Sanwó",
    printQr: "Tẹ Ìwé Àmì QR Jáde fún Ilé-Ìtajà",
    whatsapp: "Fi àṣẹ ranṣẹ́ nípasẹ̀ WhatsApp",
    receipt: "Ṣègbàwọ́lẹ̀ ìwé ìsanwó PDF",
    orders: "Àwọn àṣẹ",
    close: "Tì",
    themeMode: "Ìrísí Ọ̀sán / Ìrísí Òru / Àdáṣe"
  }
};

function getCopy(lang = language) {
  if (lang === "yo") {
    return {
      draftToast: "Àkọsílẹ̀ àṣẹ ṣí sínú WhatsApp — ìsanwó kò tíì jẹ́rìí sí.",
      pendingToast: "A ti fi àṣẹ sí ipò Ìdánwò MoMo (kì í ṣe ìsanwó parí).",
      bannerDraft: "Àkọsílẹ̀ nìkan — a kò tíì rí ìṣírí ìsanwó ní MoMo PSB.",
      bannerPending: "Ìṣírí ìsanwó wà ní ìdánwò — àṣẹ yóò bẹ̀rẹ̀ lẹ́yìn tí 8030416896 bá gbà á.",
      waPrefix: "[DRAFT - UNVERIFIED PAYMENT]",
    };
  }
  return {
    draftToast: "WhatsApp draft opened — awaiting transfer (not paid yet).",
    pendingToast: "Marked as Pending MoMo Verification (not confirmed paid).",
    bannerDraft: "Draft only — no payment has been verified yet.",
    bannerPending: "Pending MoMo PSB verification — kitchen starts only after credit to 8030416896.",
    waPrefix: "[DRAFT - UNVERIFIED PAYMENT]",
  };
}

function showToast(message) {
  const banner = document.getElementById("paymentStatusBanner");
  const momoStatus = document.getElementById("momoPaymentStatus");
  if (banner) {
    banner.textContent = message;
  } else if (momoStatus) {
    momoStatus.textContent = message;
  }
}

function buildOrderSnapshot() {
  const details = getOrderDetails();
  const locationEl = document.getElementById("deliveryLocation");
  const summary = cart
    .map(item => `${item.quantity} × ${item.name} (₦${item.price * item.quantity})`)
    .join(", ");

  return {
    id: Date.now().toString().slice(-6),
    items: cart,
    summary,
    total,
    deliveryFee,
    grandTotal: total + deliveryFee,
    location: locationEl?.options?.[locationEl.selectedIndex]?.text || details.location,
    deliveryTime: details.deliveryTime,
    customerName: document.getElementById("customerName")?.value.trim() || "",
    phone: document.getElementById("customerPhone")?.value.trim() || "",
    address: document.getElementById("customerAddress")?.value.trim() || "",
    payment: details.payment,
  };
}

function saveOrderRecord(order, paymentStatus) {
  const existing = JSON.parse(localStorage.getItem("akaraKokoOrders") || "[]");
  const record = {
    ...order,
    paymentStatus, // "draft_only" | "pending_momo_verification"
    verified: false,
    updatedAt: new Date().toISOString(),
  };
  existing.unshift(record);
  localStorage.setItem("akaraKokoOrders", JSON.stringify(existing.slice(0, 50)));
  return record;
}

function setPaymentBanner(state, lang = language) {
  const banner = document.getElementById("paymentStatusBanner");
  if (!banner) return;
  const copy = getCopy(lang);
  banner.classList.remove("status-unverified", "status-pending");

  if (state === "pending_momo_verification") {
    banner.classList.add("status-pending");
    banner.textContent = copy.bannerPending;
  } else {
    banner.classList.add("status-unverified");
    banner.textContent = copy.bannerDraft;
  }
}

function openWhatsAppDraft(order, lang = language) {
  const copy = getCopy(lang);
  saveOrderRecord(order, "draft_only");
  setPaymentBanner("draft_only", lang);

  const lines = [
    copy.waPrefix,
    `Order: ${order.summary}`,
    `Total: ₦${Number(order.grandTotal ?? order.total ?? 0).toLocaleString()}`,
    order.customerName ? `Customer: ${order.customerName}` : null,
    order.phone ? `Phone: ${order.phone}` : null,
    order.address ? `Address: ${order.address}` : null,
    order.location ? `Area: ${order.location}` : null,
    order.deliveryTime ? `Time: ${order.deliveryTime}` : null,
    `MoMo PSB: ${MOMO_CONFIG.accountNumber} (${MOMO_CONFIG.accountName})`,
    "Note: Please attach transfer receipt/reference after sending.",
  ].filter(Boolean);

  const url = `https://wa.me/${MOMO_CONFIG.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener,noreferrer");
  showToast(copy.draftToast);
}

function confirmTransferInitiated(order, lang = language) {
  const copy = getCopy(lang);
  saveOrderRecord(order, "pending_momo_verification");
  setPaymentBanner("pending_momo_verification", lang);
  showToast(copy.pendingToast);
}

function addToCart(name, price) {
  const item = cart.find(entry => entry.name === name && entry.price === price);
  if (item) item.quantity += 1;
  else cart.push({ name, price, quantity: 1 });
  renderCart();
}

function changeQuantity(index, amount) {
  cart[index].quantity += amount;
  if (cart[index].quantity <= 0) cart.splice(index, 1);
  renderCart();
}

function removeItem(index) {
  cart.splice(index, 1);
  renderCart();
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  cartItems.innerHTML = "";
  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.innerHTML = `<div class="cart-item-name"><strong>${item.name}</strong><small>₦${item.price} each</small></div><div class="quantity-control"><button onclick="changeQuantity(${index}, -1)" aria-label="Decrease ${item.name}">−</button><span>${item.quantity}</span><button onclick="changeQuantity(${index}, 1)" aria-label="Increase ${item.name}">+</button></div><strong>₦${item.price * item.quantity}</strong><button class="remove" onclick="removeItem(${index})" aria-label="Remove ${item.name}">✕</button>`;
    cartItems.appendChild(li);
  });
  updateOrderTotals();
}

function updateOrderTotals() {
  total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("total").textContent = `Food Total: ₦${total}`;
  document.getElementById("deliveryFee").textContent = deliveryFee;
  document.getElementById("grandTotal").textContent = total + deliveryFee;
}

function getOrderDetails() {
  return {
    location: document.getElementById("deliveryLocation").value,
    deliveryTime: document.getElementById("deliveryTime")?.value || "",
    payment: document.querySelector('input[name="payment"]:checked')?.value || "WhatsApp / Cash"
  };
}

function validateOrder() {
  const details = getOrderDetails();
  if (!cart.length) {
    alert("Your cart is empty!");
    return false;
  }
  if (!details.location) {
    alert("Please enter a delivery location.");
    document.getElementById("deliveryLocation").focus();
    return false;
  }
  if (!details.deliveryTime) {
    alert("Please choose a delivery time.");
    document.getElementById("deliveryTime").focus();
    return false;
  }
  return true;
}

function validateCheckoutForm() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return false;
  }

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const time = document.getElementById("deliveryTime").value;
  const location = document.getElementById("deliveryLocation");

  if (!name || !phone || !address || !time || !location.value) {
    alert("Please complete all delivery details.");
    return false;
  }
  if (!document.getElementById("acceptDeliveryPolicy").checked) {
    alert("Please read and accept the Delivery & Refund Policy before placing your order.");
    return false;
  }
  return true;
}

async function saveOrder(paymentStatus = "draft_only") {
  const details = getOrderDetails();
  const payload = {
    id: Date.now().toString().slice(-6),
    items: cart,
    total,
    deliveryFee,
    grandTotal: total + deliveryFee,
    location: details.location,
    deliveryTime: details.deliveryTime,
    customerName: document.getElementById("customerName").value.trim(),
    phone: document.getElementById("customerPhone").value.trim(),
    address: document.getElementById("customerAddress").value.trim(),
    payment: details.payment,
    paymentStatus,
    verified: false
  };

  if (window.location.protocol.startsWith("http")) {
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (response.ok) return await response.json();
    } catch {
      // Fall back to local persistence on static hosts (Vercel/Netlify)
    }
  }

  const localOrders = JSON.parse(localStorage.getItem("ak_orders") || "[]");
  const statusLabel =
    paymentStatus === "pending_momo_verification"
      ? "Pending MoMo Verification"
      : "Draft — Unverified Payment";
  const saved = { ...payload, status: statusLabel };
  localOrders.unshift(saved);
  localStorage.setItem("ak_orders", JSON.stringify(localOrders));
  return saved;
}

function updateDeliveryFee() {
  const location = document.getElementById("deliveryLocation");
  deliveryFee = Number(location.value) || 0;
  updateOrderTotals();
}

async function checkout() {
  if (!validateCheckoutForm()) return;

  const details = getOrderDetails();
  if (details.payment === "MoMo PSB transfer") {
    await loadMomoPaymentDetails();
  }

  await saveOrder("draft_only");
  openWhatsAppDraft(buildOrderSnapshot(), language);
}

async function handlePendingTransferClick() {
  if (!validateCheckoutForm()) return;

  const details = getOrderDetails();
  if (details.payment === "MoMo PSB transfer") {
    await loadMomoPaymentDetails();
  }

  await saveOrder("pending_momo_verification");
  confirmTransferInitiated(buildOrderSnapshot(), language);
}

async function downloadReceipt() {
  if (!validateOrder()) return;
  const details = getOrderDetails();
  const order = await saveOrder("draft_only");
  const receiptWindow = window.open("", "_blank");
  if (!receiptWindow) {
    alert("Please allow pop-ups to download the receipt.");
    return;
  }
  const items = cart.map(item => `<li>${item.quantity} × ${item.name} — ₦${item.price * item.quantity}</li>`).join("");
  receiptWindow.document.write(
    `<!doctype html><html><head><title>Receipt ${order.id}</title><style>body{font-family:Arial;max-width:600px;margin:30px auto;color:#333}h1{color:#8b0000}.total{font-size:1.2em;font-weight:bold}button{padding:.7rem 1rem}</style></head><body><h1>🥣 Akara & Koko</h1><p>Order #${order.id}</p><p><strong>Status:</strong> ${order.status || "Draft — Unverified Payment"}</p><ul>${items}</ul><p>Food Total: ₦${total}</p><p>Delivery Fee: ₦${deliveryFee}</p><p class="total">Grand Total: ₦${total + deliveryFee}</p><p><b>Delivery:</b><br>${details.location}<br>${details.deliveryTime}</p><p><b>Payment:</b> ${details.payment}</p><button onclick="print();close()">Save as PDF / Print</button></body></html>`
  );
  receiptWindow.document.close();
}

function applyLanguage(lang) {
  language = lang === "yo" ? "yo" : "en";
  localStorage.setItem("ak_lang", language);
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const text = translations[language][el.dataset.i18n];
    if (text) el.textContent = text;
  });
  const toggleBtn = document.getElementById("languageToggle");
  if (toggleBtn) toggleBtn.textContent = language === "en" ? "Yorùbá" : "English";
  applyTheme(localStorage.getItem("ak_theme_mode") || "auto");
  setPaymentBanner("draft_only", language);
}

function toggleLanguage() {
  applyLanguage(language === "en" ? "yo" : "en");
}

// === THEME TOGGLE (Auto / Day / Night) ===
const THEME_MODES = ["auto", "light", "dark"];

function applyTheme(mode) {
  const root = document.documentElement;
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved = mode === "auto" ? (systemPrefersDark ? "dark" : "light") : mode;

  root.setAttribute("data-theme", resolved);
  localStorage.setItem("ak_theme_mode", mode);

  const btn = document.getElementById("theme-toggle");
  if (btn) {
    const lang = localStorage.getItem("ak_lang") || language || "en";
    const labels =
      lang === "yo"
        ? { auto: "🌓 Àdáṣe", light: "☀️ Ọ̀sán", dark: "🌙 Òru" }
        : { auto: "🌓 Auto", light: "☀️ Day", dark: "🌙 Night" };
    btn.textContent = labels[mode];
  }
}

document.getElementById("theme-toggle")?.addEventListener("click", () => {
  const current = localStorage.getItem("ak_theme_mode") || "auto";
  const next = THEME_MODES[(THEME_MODES.indexOf(current) + 1) % THEME_MODES.length];
  applyTheme(next);
});

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
  if ((localStorage.getItem("ak_theme_mode") || "auto") === "auto") {
    applyTheme("auto");
  }
});

applyTheme(localStorage.getItem("ak_theme_mode") || "auto");

async function showAdmin() {
  const savedPass = localStorage.getItem("ak_admin_pass") || DEFAULT_ADMIN_PASS;
  const entered = prompt("Enter Admin Password (or type RESET to restore default):");
  if (entered === null) return;

  if (entered.trim() === "RESET") {
    localStorage.removeItem("ak_admin_pass");
    alert("Admin password reset to default. Click Admin again to log in.");
    return;
  }

  if (entered.trim() !== savedPass) {
    alert("Incorrect password.");
    return;
  }

  const panel = document.getElementById("adminPanel");
  if (panel) {
    panel.hidden = false;
    panel.classList.remove("hidden");
    panel.scrollIntoView({ behavior: "smooth" });
  }

  if (adminToken) {
    await renderOrders();
  }
}

function hideAdmin() {
  document.getElementById("adminPanel").hidden = true;
}

function getMomoQrUrl(size = 220) {
  const qrPayload = `MoMo PSB | ${VENDOR_CONFIG.momoAccountNumber} | ${VENDOR_CONFIG.momoAccountName}`;
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=4&data=${encodeURIComponent(qrPayload)}`;
}

async function loadMomoPaymentDetails() {
  const status = document.getElementById("momoPaymentStatus");
  const acctEl = document.getElementById("momoAccountNumber");
  const cardAcctEl = document.getElementById("momo-acct-display");
  const qrImg = document.getElementById("momoQr") || document.getElementById("momo-qr-img");

  if (acctEl) acctEl.textContent = VENDOR_CONFIG.momoAccountNumber;
  if (cardAcctEl) cardAcctEl.textContent = VENDOR_CONFIG.momoAccountNumber;
  if (qrImg) qrImg.src = getMomoQrUrl(220);
  if (status) status.textContent = "";

  if (!momoDetailsLoaded && window.location.protocol.startsWith("http")) {
    try {
      const response = await fetch("/api/payment-details");
      if (response.ok) {
        const details = await response.json();
        if (acctEl && details.accountNumber) acctEl.textContent = details.accountNumber;
        if (qrImg && details.qrCode) qrImg.src = details.qrCode;
      }
    } catch {
      // Static hosting mode — local VENDOR_CONFIG + QR URL already applied
    }
  }

  momoDetailsLoaded = true;
  return true;
}

async function printMomoPaymentSign() {
  const printWindow = window.open("print-qr.html", "_blank", "noopener,noreferrer");
  if (!printWindow) {
    alert("Please allow pop-ups to print the shop payment sign.");
  }
}

async function renderOrders() {
  if (!adminToken) return;
  const response = await fetch("/api/admin/orders", { headers: { Authorization: "Bearer " + adminToken } });
  if (!response.ok) return;
  const orders = await response.json();
  const container = document.getElementById("orders");
  container.innerHTML = orders.length
    ? orders.map(order => `<article class="order"><div><b>#${order.id}</b> <span>${order.status}</span></div><p>${order.items.map(item => `${item.quantity || 1} × ${item.name}`).join(", ")}</p><p><b>₦${order.total}</b> · ${order.location || "No area"} · ${order.deliveryTime}</p><p>Payment: ${order.payment}</p>${order.confirmationKey ? `<p><b>Confirmation key:</b> ${order.confirmationKey}</p>` : ""}<div class="order-actions"><button onclick="approveDelivery(${order.id})">Approve delivery</button><button class="decline" onclick="declineDelivery(${order.id})">Decline delivery</button><button onclick="completeDelivery(${order.id})">Complete delivery</button></div></article>`).join("")
    : "<p>No orders yet.</p>";
}

async function setDeliveryDecision(id, decision) {
  if (!adminToken) return;
  const response = await fetch(`/api/admin/orders/${id}/${decision}`, { method: "POST", headers: { Authorization: "Bearer " + adminToken } });
  if (!response.ok) return alert("Could not update the order.");
  await response.json();
  await renderOrders();
  if (decision === "approve") alert("Delivery confirmed.");
  else if (decision === "complete") alert("Delivery marked as completed.");
  else alert("Delivery declined. Online payment will not be accepted for this order.");
}

function approveDelivery(id) { return setDeliveryDecision(id, "approve"); }
function declineDelivery(id) { return setDeliveryDecision(id, "decline"); }
function completeDelivery(id) { return setDeliveryDecision(id, "complete"); }

function openDeliveryPolicy(event) {
  if (event) event.preventDefault();
  document.getElementById("deliveryPolicyDialog")?.showModal();
}

function closeDeliveryPolicy() {
  document.getElementById("deliveryPolicyDialog")?.close();
}

function acceptDeliveryPolicy() {
  document.getElementById("acceptDeliveryPolicy").checked = true;
  closeDeliveryPolicy();
}

window.addEventListener("DOMContentLoaded", () => {
  updateOrderTotals();
  applyLanguage(localStorage.getItem("ak_lang") || "en");
  applyTheme(localStorage.getItem("ak_theme_mode") || "auto");
  loadMomoPaymentDetails();

  document.getElementById("policyLink")?.addEventListener("click", openDeliveryPolicy);
  document.getElementById("whatsapp-confirm-btn")?.addEventListener("click", checkout);
  document.getElementById("sendWhatsappDraftBtn")?.addEventListener("click", checkout);
  document.getElementById("markPendingTransferBtn")?.addEventListener("click", handlePendingTransferClick);
  document.querySelectorAll('input[name="payment"]').forEach(input =>
    input.addEventListener("change", async () => {
      const details = document.getElementById("momoPaymentDetails");
      const showDetails = getOrderDetails().payment === "MoMo PSB transfer";
      details.hidden = !showDetails;
      if (showDetails) await loadMomoPaymentDetails();
    })
  );
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("service-worker.js"));
}