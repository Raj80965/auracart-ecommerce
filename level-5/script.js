const PRODUCTS = [
  {
    id: "headphones",
    name: "Studio Wireless Headphones",
    category: "Electronics",
    badgeClass: "badge-electronics",
    price: 2499,
    rating: 4.8,
    reviews: 142,
    variantLabel: "Color",
    variants: ["Midnight Black", "Ocean Teal", "Slate Grey"],
    image: "../assets/images/headphones.svg",
    description: "Rich acoustic sound with active noise isolation and 20-hour battery life.",
    details: [
      "Bluetooth 5.3 low-latency connection",
      "USB-C fast charging (10 min = 3 hrs)",
      "1-year manufacturer warranty"
    ],
    initialReviews: [
      { author: "Aarav M.", rating: 5, comment: "Crisp vocals and great battery backup for daily calls.", date: "24 Nov 2026" },
      { author: "Sneha R.", rating: 5, comment: "Comfortable cushions even after 4 hours of coding.", date: "19 Nov 2026" }
    ]
  },
  {
    id: "smartwatch",
    name: "Smart Fitness Watch",
    category: "Electronics",
    badgeClass: "badge-electronics",
    price: 3299,
    rating: 4.7,
    reviews: 98,
    variantLabel: "Strap Color",
    variants: ["Obsidian Black", "Teal Sport", "Steel Blue"],
    image: "../assets/images/smartwatch.svg",
    description: "AMOLED display with heart-rate tracking, step counter, and 7-day battery.",
    details: [
      "IP68 water and dust resistant",
      "24/7 heart rate & sleep monitor",
      "Compatible with Android & iOS"
    ],
    initialReviews: [
      { author: "Rohan K.", rating: 5, comment: "AMOLED screen is super bright outdoors.", date: "26 Nov 2026" },
      { author: "Priya D.", rating: 4, comment: "Accurate step counter and solid week-long battery.", date: "14 Nov 2026" }
    ]
  },
  {
    id: "hoodie",
    name: "Organic Cotton Hoodie",
    category: "Clothing",
    badgeClass: "badge-clothing",
    price: 1499,
    rating: 4.9,
    reviews: 215,
    variantLabel: "Size",
    variants: ["S", "M", "L", "XL"],
    image: "../assets/images/hoodie.svg",
    description: "Heavyweight 320 GSM brushed fleece hoodie designed for all-day comfort.",
    details: [
      "100% GOTS-certified organic cotton",
      "Pre-shrunk relaxed fit (Sizes S–XL)",
      "Reinforced kangaroo pocket"
    ],
    initialReviews: [
      { author: "Karan S.", rating: 5, comment: "Thick fleece fabric and perfect fit in size M.", date: "28 Nov 2026" },
      { author: "Neha V.", rating: 5, comment: "Soft inside and didn't shrink after wash.", date: "20 Nov 2026" }
    ]
  },
  {
    id: "tshirt",
    name: "Minimalist Crewneck Tee",
    category: "Clothing",
    badgeClass: "badge-clothing",
    price: 699,
    rating: 4.5,
    reviews: 176,
    variantLabel: "Size",
    variants: ["S", "M", "L", "XL"],
    image: "../assets/images/tshirt.svg",
    description: "Breathable combed cotton t-shirt with a crisp tailored everyday fit.",
    details: [
      "180 GSM soft-wash combed cotton",
      "Ribbed crew collar retains shape",
      "Machine washable, fade-resistant"
    ],
    initialReviews: [
      { author: "Vikram T.", rating: 5, comment: "Breathable cotton, great value for daily wear.", date: "22 Nov 2026" },
      { author: "Ananya P.", rating: 4, comment: "Clean stitching and nice collar grip.", date: "11 Nov 2026" }
    ]
  },
  {
    id: "backpack",
    name: "Everyday Tech Backpack",
    category: "Accessories",
    badgeClass: "badge-accessories",
    price: 1899,
    rating: 4.8,
    reviews: 119,
    variantLabel: "Color",
    variants: ["Charcoal", "Navy Slate", "Olive"],
    image: "../assets/images/backpack.svg",
    description: "Water-resistant canvas pack with padded 15-inch laptop sleeve and organizer.",
    details: [
      "22L capacity with 3 compartments",
      "Padded ergonomic shoulder straps",
      "Hidden anti-theft rear pocket"
    ],
    initialReviews: [
      { author: "Siddharth J.", rating: 5, comment: "Easily fits my 15-inch laptop, charger, and notebook.", date: "27 Nov 2026" }
    ]
  },
  {
    id: "sunglasses",
    name: "Polarized Aviator Sunglasses",
    category: "Accessories",
    badgeClass: "badge-accessories",
    price: 999,
    rating: 4.6,
    reviews: 84,
    variantLabel: "Tint",
    variants: ["Teal Polarized", "Smoke Black", "Amber Gold"],
    image: "../assets/images/sunglasses.svg",
    description: "Lightweight alloy frame with UV400 polarized lenses for glare protection.",
    details: [
      "100% UVA/UVB protection (UV400)",
      "Scratch-resistant polarized lenses",
      "Includes microfiber pouch & case"
    ],
    initialReviews: [
      { author: "Meera G.", rating: 5, comment: "Very lightweight frame and cuts afternoon glare nicely.", date: "18 Nov 2026" }
    ]
  }
];

const CART_STORAGE_KEY = "auracart_saved_cart";
const WISHLIST_STORAGE_KEY = "auracart_wishlist";
const ORDERS_STORAGE_KEY = "auracart_orders";
const REVIEWS_STORAGE_KEY = "auracart_reviews";
const THEME_STORAGE_KEY = "auracart_theme";

const FREE_SHIPPING_THRESHOLD = 999;
const STANDARD_SHIPPING_FEE = 79;
const ORDER_TRACKER_STEPS = ["Placed", "Packed", "Shipped", "Delivered"];

const COUPONS = {
  WELCOME10: { type: "percent", value: 10, minSubtotal: 0, label: "10% off" },
  SAVE100: { type: "flat", value: 100, minSubtotal: 999, label: "₹100 off" }
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

function formatINR(amount) {
  return `\u20B9${amount.toLocaleString("en-IN")}`;
}

function makeCartKey(productId, variant) {
  return `${productId}__${variant}`;
}

function parseCartKey(key) {
  const sepIndex = key.indexOf("__");
  if (sepIndex === -1) {
    const product = PRODUCTS.find((p) => p.id === key);
    return {
      productId: key,
      variant: product ? product.variants[0] : "Standard"
    };
  }
  return {
    productId: key.slice(0, sepIndex),
    variant: key.slice(sepIndex + 2)
  };
}

document.addEventListener("DOMContentLoaded", () => {
  const themeToggleBtn = document.getElementById("theme-toggle");
  const productGrid = document.getElementById("product-grid");
  const emptyCatalogState = document.getElementById("empty-catalog-state");
  const resetFiltersBtn = document.getElementById("reset-filters-btn");
  const searchInput = document.getElementById("search-input");
  const sortSelect = document.getElementById("sort-select");
  const filterButtons = document.querySelectorAll(".filter-btn");

  const cartCountElement = document.getElementById("cart-count");
  const openCartButton = document.getElementById("open-cart-btn");
  const resetCartButton = document.getElementById("reset-cart");
  const wishlistCountElement = document.getElementById("wishlist-count");
  const openWishlistButton = document.getElementById("open-wishlist-btn");

  const menuToggle = document.getElementById("menu-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  // Product detail modal
  const productModal = document.getElementById("product-modal");
  const closeProductModalBtn = document.getElementById("close-product-modal");
  const modalImg = document.getElementById("modal-product-img");
  const modalCategory = document.getElementById("modal-product-category");
  const modalTitle = document.getElementById("modal-product-title");
  const modalRating = document.getElementById("modal-product-rating");
  const modalPrice = document.getElementById("modal-product-price");
  const modalDesc = document.getElementById("modal-product-desc");
  const modalVariantLabel = document.getElementById("modal-variant-label");
  const modalVariantOptions = document.getElementById("modal-variant-options");
  const modalSpecs = document.getElementById("modal-product-specs");
  const modalAddCartBtn = document.getElementById("modal-add-cart");
  const modalWishlistBtn = document.getElementById("modal-wishlist-btn");
  const modalOpenCartBtn = document.getElementById("modal-open-cart");

  // Reviews inside modal
  const modalReviewsList = document.getElementById("modal-reviews-list");
  const reviewForm = document.getElementById("review-form");
  const reviewAuthorInput = document.getElementById("review-author");
  const reviewRatingSelect = document.getElementById("review-rating");
  const reviewCommentInput = document.getElementById("review-comment");
  const reviewFeedback = document.getElementById("review-feedback");

  // Cart drawer
  const cartDrawer = document.getElementById("cart-drawer");
  const closeCartBtn = document.getElementById("close-cart-btn");
  const cartItemsContainer = document.getElementById("cart-items-container");
  const shippingProgressText = document.getElementById("shipping-progress-text");
  const shippingProgressFill = document.getElementById("shipping-progress-fill");
  const couponForm = document.getElementById("coupon-form");
  const couponInput = document.getElementById("coupon-input");
  const removeCouponBtn = document.getElementById("remove-coupon-btn");
  const couponFeedback = document.getElementById("coupon-feedback");
  const drawerTotalItems = document.getElementById("drawer-total-items");
  const drawerSubtotal = document.getElementById("drawer-subtotal");
  const drawerDiscountRow = document.getElementById("drawer-discount-row");
  const appliedCouponLabel = document.getElementById("applied-coupon-label");
  const drawerDiscount = document.getElementById("drawer-discount");
  const drawerShipping = document.getElementById("drawer-shipping");
  const drawerTotalPrice = document.getElementById("drawer-total-price");
  const drawerClearBtn = document.getElementById("drawer-clear-btn");
  const drawerCheckoutBtn = document.getElementById("drawer-checkout-btn");
  const checkoutFeedback = document.getElementById("checkout-feedback");

  // Wishlist drawer
  const wishlistDrawer = document.getElementById("wishlist-drawer");
  const closeWishlistBtn = document.getElementById("close-wishlist-btn");
  const wishlistItemsContainer = document.getElementById("wishlist-items-container");
  const clearWishlistBtn = document.getElementById("clear-wishlist-btn");

  // Orders drawer
  const openOrdersButton = document.getElementById("open-orders-btn");
  const ordersCountElement = document.getElementById("orders-count");
  const ordersDrawer = document.getElementById("orders-drawer");
  const closeOrdersBtn = document.getElementById("close-orders-btn");
  const ordersListContainer = document.getElementById("orders-list-container");
  const clearOrdersBtn = document.getElementById("clear-orders-btn");

  // Checkout modal
  const checkoutModal = document.getElementById("checkout-modal");
  const closeCheckoutModalBtn = document.getElementById("close-checkout-modal");
  const checkoutFormView = document.getElementById("checkout-form-view");
  const orderReceiptView = document.getElementById("order-receipt-view");
  const checkoutPayableTotal = document.getElementById("checkout-payable-total");
  const checkoutForm = document.getElementById("checkout-form");
  const paymentMethodNote = document.getElementById("payment-method-note");
  const placeOrderBtn = document.getElementById("place-order-btn");
  const checkoutFormError = document.getElementById("checkout-form-error");
  const receiptOrderId = document.getElementById("receipt-order-id");
  const receiptDetails = document.getElementById("receipt-details");
  const receiptPrintBtn = document.getElementById("receipt-print-btn");
  const receiptViewOrdersBtn = document.getElementById("receipt-view-orders-btn");
  const receiptDoneBtn = document.getElementById("receipt-done-btn");

  // Printable invoice & toast
  const printableInvoice = document.getElementById("printable-invoice");
  const cartToast = document.getElementById("cart-toast");
  const toastMessage = document.getElementById("toast-message");
  const toastViewCartBtn = document.getElementById("toast-view-cart");

  const cartCounts = readStorage(CART_STORAGE_KEY, {});
  const wishlistIds = new Set(readStorage(WISHLIST_STORAGE_KEY, []));
  const orderHistory = readStorage(ORDERS_STORAGE_KEY, []);
  const customReviews = readStorage(REVIEWS_STORAGE_KEY, {});

  const selectedVariants = {};
  PRODUCTS.forEach((p) => {
    selectedVariants[p.id] = p.variants[0];
  });

  let activeCategory = "All";
  let searchQuery = "";
  let sortMode = "featured";
  let appliedCouponCode = null;
  let activeModalProductId = null;
  let lastPlacedOrder = null;
  let toastTimer = null;

  // Theme management
  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    themeToggleBtn.textContent = isDark ? "\u2600" : "\u263E";
    themeToggleBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  }

  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "light";
  } catch {
    savedTheme = "light";
  }
  applyTheme(savedTheme);

  themeToggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  function showToast(message, showCartLink = true) {
    toastMessage.textContent = message;
    toastViewCartBtn.hidden = !showCartLink;
    cartToast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      cartToast.hidden = true;
    }, 3500);
  }

  function getProductReviews(product) {
    const extra = customReviews[product.id] || [];
    return [...extra, ...product.initialReviews];
  }

  function getProductRatingStats(product) {
    const extra = customReviews[product.id] || [];
    if (extra.length === 0) {
      return { rating: product.rating, count: product.reviews };
    }
    const extraSum = extra.reduce((sum, r) => sum + Number(r.rating), 0);
    const totalCount = product.reviews + extra.length;
    const avg = (product.rating * product.reviews + extraSum) / totalCount;
    return { rating: avg, count: totalCount };
  }

  function getProductTotalInCart(productId) {
    return Object.entries(cartCounts).reduce((sum, [key, qty]) => {
      const parsed = parseCartKey(key);
      return parsed.productId === productId ? sum + qty : sum;
    }, 0);
  }

  function calculateTotals() {
    let totalItems = 0;
    let subtotal = 0;
    const entries = [];

    Object.entries(cartCounts).forEach(([key, qty]) => {
      if (qty <= 0) return;
      const { productId, variant } = parseCartKey(key);
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      totalItems += qty;
      subtotal += product.price * qty;
      entries.push({ key, product, variant, qty });
    });

    let discount = 0;
    if (appliedCouponCode && COUPONS[appliedCouponCode]) {
      const rule = COUPONS[appliedCouponCode];
      if (subtotal >= rule.minSubtotal) {
        discount =
          rule.type === "percent"
            ? Math.round((subtotal * rule.value) / 100)
            : Math.min(rule.value, subtotal);
      } else {
        appliedCouponCode = null;
      }
    }

    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping =
      totalItems === 0 || afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const totalPayable = afterDiscount + shipping;

    return { totalItems, subtotal, discount, shipping, totalPayable, entries };
  }

  function syncModalButtons() {
    if (!activeModalProductId) return;
    const variant = selectedVariants[activeModalProductId];
    const cartKey = makeCartKey(activeModalProductId, variant);
    const count = cartCounts[cartKey] || 0;

    if (count > 0) {
      modalAddCartBtn.classList.add("is-added");
      modalAddCartBtn.textContent = `Added ${variant} (${count})`;
    } else {
      modalAddCartBtn.classList.remove("is-added");
      modalAddCartBtn.textContent = "Add to Cart";
    }

    const isSaved = wishlistIds.has(activeModalProductId);
    modalWishlistBtn.textContent = isSaved ? "\u2665 Saved" : "\u2661 Save";
    modalWishlistBtn.classList.toggle("is-saved", isSaved);
  }

  function renderVariantButtons(container, product, onSelect) {
    container.innerHTML = "";
    const activeVariant = selectedVariants[product.id];
    product.variants.forEach((variant) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `variant-pill${variant === activeVariant ? " is-selected" : ""}`;
      btn.textContent = variant;
      btn.addEventListener("click", () => {
        selectedVariants[product.id] = variant;
        onSelect(variant);
      });
      container.appendChild(btn);
    });
  }

  function updateWishlistDisplay() {
    wishlistCountElement.textContent = String(wishlistIds.size);
    writeStorage(WISHLIST_STORAGE_KEY, Array.from(wishlistIds));
    syncModalButtons();
    renderWishlistDrawer();
  }

  function updateCartDisplay() {
    const totals = calculateTotals();
    cartCountElement.textContent = String(totals.totalItems);
    resetCartButton.hidden = totals.totalItems === 0;
    writeStorage(CART_STORAGE_KEY, cartCounts);
    syncModalButtons();
    renderCartDrawer(totals);
  }

  function addProductToCart(product, explicitVariant = null) {
    const variant = explicitVariant || selectedVariants[product.id] || product.variants[0];
    const key = makeCartKey(product.id, variant);
    cartCounts[key] = (cartCounts[key] || 0) + 1;
    checkoutFeedback.textContent = "";
    updateCartDisplay();
    renderProducts();
    showToast(`Saved "${product.name} (${variant})" to cart`);
  }

  function toggleWishlist(product) {
    if (wishlistIds.has(product.id)) {
      wishlistIds.delete(product.id);
      showToast(`Removed "${product.name}" from wishlist`, false);
    } else {
      wishlistIds.add(product.id);
      showToast(`Saved "${product.name}" to wishlist`, false);
    }
    updateWishlistDisplay();
    renderProducts();
  }

  function clearCart() {
    Object.keys(cartCounts).forEach((key) => delete cartCounts[key]);
    appliedCouponCode = null;
    couponInput.value = "";
    couponFeedback.textContent = "";
    removeCouponBtn.hidden = true;
    checkoutFeedback.textContent = "";
    updateCartDisplay();
    renderProducts();
  }

  function renderModalReviews(product) {
    const stats = getProductRatingStats(product);
    modalRating.textContent = `\u2605 ${stats.rating.toFixed(1)} (${stats.count} reviews)`;

    modalReviewsList.innerHTML = "";
    const reviews = getProductReviews(product);
    reviews.forEach((rev) => {
      const item = document.createElement("div");
      item.className = "review-item";

      const header = document.createElement("div");
      header.className = "review-header";
      const author = document.createElement("strong");
      author.textContent = `${rev.author} • ${rev.date}`;
      const stars = document.createElement("span");
      stars.className = "review-stars";
      stars.textContent = "\u2605".repeat(Number(rev.rating));
      header.append(author, stars);

      const comment = document.createElement("p");
      comment.className = "review-comment";
      comment.textContent = rev.comment;

      item.append(header, comment);
      modalReviewsList.appendChild(item);
    });
  }

  function openProductModal(product) {
    activeModalProductId = product.id;
    modalImg.src = product.image;
    modalImg.alt = product.name;
    modalCategory.className = `category-badge ${product.badgeClass}`;
    modalCategory.textContent = product.category;
    modalTitle.textContent = product.name;
    modalPrice.textContent = formatINR(product.price);
    modalDesc.textContent = product.description;

    modalVariantLabel.textContent = `${product.variantLabel}: ${selectedVariants[product.id]}`;
    renderVariantButtons(modalVariantOptions, product, () => {
      openProductModal(product);
      renderProducts();
    });

    modalSpecs.innerHTML = "";
    product.details.forEach((spec) => {
      const li = document.createElement("li");
      li.textContent = spec;
      modalSpecs.appendChild(li);
    });

    reviewFeedback.textContent = "";
    renderModalReviews(product);
    syncModalButtons();
    productModal.hidden = false;
  }

  function closeProductModal() {
    productModal.hidden = true;
    activeModalProductId = null;
  }

  function openCartDrawer() {
    cartToast.hidden = true;
    wishlistDrawer.hidden = true;
    ordersDrawer.hidden = true;
    renderCartDrawer(calculateTotals());
    cartDrawer.hidden = false;
  }

  function closeCartDrawer() {
    cartDrawer.hidden = true;
  }

  function openWishlistDrawer() {
    cartToast.hidden = true;
    cartDrawer.hidden = true;
    ordersDrawer.hidden = true;
    renderWishlistDrawer();
    wishlistDrawer.hidden = false;
  }

  function closeWishlistDrawer() {
    wishlistDrawer.hidden = true;
  }

  function openOrdersDrawer() {
    cartToast.hidden = true;
    cartDrawer.hidden = true;
    wishlistDrawer.hidden = true;
    primaryNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    renderOrdersDrawer();
    ordersDrawer.hidden = false;
  }

  function closeOrdersDrawer() {
    ordersDrawer.hidden = true;
  }

  function updateOrdersDisplay() {
    ordersCountElement.textContent = String(orderHistory.length);
    clearOrdersBtn.hidden = orderHistory.length === 0;
    writeStorage(ORDERS_STORAGE_KEY, orderHistory);
    renderOrdersDrawer();
  }

  function printInvoice(order) {
    printableInvoice.innerHTML = "";

    const header = document.createElement("div");
    header.className = "invoice-header";
    const left = document.createElement("div");
    const brandH1 = document.createElement("h1");
    brandH1.textContent = "AuraCart Store — Order Invoice";
    const sub = document.createElement("p");
    sub.textContent = "42 Residency Road, Bengaluru 560025 • support@auracart.example";
    left.append(brandH1, sub);

    const right = document.createElement("div");
    const ordP = document.createElement("p");
    ordP.textContent = `Order ID: #${order.orderId}`;
    const dateP = document.createElement("p");
    dateP.textContent = `Date: ${order.placedAt}`;
    right.append(ordP, dateP);
    header.append(left, right);

    const meta = document.createElement("div");
    meta.className = "invoice-meta";
    const cust = document.createElement("div");
    const custTitle = document.createElement("strong");
    custTitle.textContent = "Billed / Delivered To:";
    const custName = document.createElement("p");
    custName.textContent = `${order.customerName} (${order.phone})`;
    const custAddr = document.createElement("p");
    custAddr.textContent = order.address;
    cust.append(custTitle, custName, custAddr);

    const pay = document.createElement("div");
    const payTitle = document.createElement("strong");
    payTitle.textContent = "Payment & Status:";
    const payMethod = document.createElement("p");
    payMethod.textContent = order.paymentMethod;
    const payStatus = document.createElement("p");
    payStatus.textContent = `Status: ${order.status}`;
    pay.append(payTitle, payMethod, payStatus);
    meta.append(cust, pay);

    const table = document.createElement("table");
    table.className = "invoice-table";
    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    ["Item", "Variant", "Qty", "Unit Price", "Total"].forEach((col) => {
      const th = document.createElement("th");
      th.textContent = col;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);

    const tbody = document.createElement("tbody");
    order.items.forEach((item) => {
      const tr = document.createElement("tr");
      [
        item.name,
        item.variant || "Standard",
        String(item.qty),
        formatINR(item.price),
        formatINR(item.price * item.qty)
      ].forEach((val) => {
        const td = document.createElement("td");
        td.textContent = val;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.append(thead, tbody);

    const totalsBox = document.createElement("div");
    totalsBox.className = "invoice-totals";
    const summaryLines = [
      `Subtotal: ${formatINR(order.subtotal)}`,
      order.discount > 0 ? `Discount (${order.couponCode}): -${formatINR(order.discount)}` : null,
      `Shipping: ${order.shipping === 0 ? "FREE" : formatINR(order.shipping)}`,
      `${order.paymentMethod === "Cash on Delivery" ? "Amount Due (COD)" : "Total Paid"}: ${formatINR(order.totalPayable)}`
    ].filter(Boolean);

    summaryLines.forEach((line, idx) => {
      const p = document.createElement(idx === summaryLines.length - 1 ? "strong" : "p");
      p.textContent = line;
      totalsBox.appendChild(p);
    });

    printableInvoice.append(header, meta, table, totalsBox);
    window.print();
  }

  function renderOrdersDrawer() {
    ordersListContainer.innerHTML = "";

    if (orderHistory.length === 0) {
      const emptyMsg = document.createElement("p");
      emptyMsg.className = "empty-cart-msg";
      emptyMsg.textContent = "No placed orders yet. Checkout from your cart to see your orders here.";
      ordersListContainer.appendChild(emptyMsg);
      return;
    }

    orderHistory.forEach((order) => {
      const card = document.createElement("div");
      card.className = "order-card";

      const header = document.createElement("div");
      header.className = "order-card-header";

      const idWrap = document.createElement("div");
      const idEl = document.createElement("p");
      idEl.className = "order-id";
      idEl.textContent = `#${order.orderId}`;
      const dateEl = document.createElement("p");
      dateEl.className = "order-date";
      dateEl.textContent = order.placedAt;
      idWrap.append(idEl, dateEl);

      const statusPill = document.createElement("span");
      statusPill.className = `order-status-pill${order.cancelled ? " is-cancelled" : ""}`;
      statusPill.textContent = order.status;

      header.append(idWrap, statusPill);

      // Order Status Tracker
      let trackerEl;
      if (order.cancelled) {
        trackerEl = document.createElement("div");
        trackerEl.className = "tracker-cancelled";
        trackerEl.textContent = "Order Cancelled";
      } else {
        trackerEl = document.createElement("div");
        trackerEl.className = "order-tracker";
        const stepProgress = order.trackerStep ?? 1;
        ORDER_TRACKER_STEPS.forEach((label, idx) => {
          const step = document.createElement("div");
          step.className = `tracker-step${idx <= stepProgress ? " is-done" : ""}`;
          step.textContent = label;
          trackerEl.appendChild(step);
        });
      }

      const itemsList = document.createElement("ul");
      itemsList.className = "order-items-list";
      order.items.forEach((item) => {
        const li = document.createElement("li");
        li.className = "order-item-row";
        const nameSpan = document.createElement("span");
        const variantLabel = item.variant ? ` [${item.variant}]` : "";
        nameSpan.textContent = `${item.name}${variantLabel} × ${item.qty}`;
        const priceStrong = document.createElement("strong");
        priceStrong.textContent = formatINR(item.price * item.qty);
        li.append(nameSpan, priceStrong);
        itemsList.appendChild(li);
      });

      const metaBox = document.createElement("div");
      metaBox.className = "order-meta-info";
      const metaRows = [
        `Deliver to: ${order.customerName} (${order.phone})`,
        `Address: ${order.address}`,
        `Payment: ${order.paymentMethod}`
      ];
      if (order.couponCode) {
        metaRows.push(`Promo: ${order.couponCode} (-${formatINR(order.discount)})`);
      }
      metaRows.forEach((line) => {
        const p = document.createElement("p");
        p.textContent = line;
        metaBox.appendChild(p);
      });

      const footer = document.createElement("div");
      footer.className = "order-card-footer";
      const totalSpan = document.createElement("strong");
      const isCodOrder = order.paymentMethod === "Cash on Delivery";
      totalSpan.textContent = order.cancelled
        ? `Total: ${formatINR(order.totalPayable)}`
        : isCodOrder
          ? `COD Due: ${formatINR(order.totalPayable)}`
          : `Paid: ${formatINR(order.totalPayable)}`;

      const actionsGroup = document.createElement("div");
      actionsGroup.className = "order-actions-group";

      const printBtn = document.createElement("button");
      printBtn.type = "button";
      printBtn.className = "btn-details";
      printBtn.textContent = "Invoice";
      printBtn.addEventListener("click", () => printInvoice(order));
      actionsGroup.appendChild(printBtn);

      if (!order.cancelled) {
        const cancelBtn = document.createElement("button");
        cancelBtn.type = "button";
        cancelBtn.className = "btn-cancel-order";
        cancelBtn.textContent = "Cancel";
        cancelBtn.addEventListener("click", () => {
          order.cancelled = true;
          order.status = "Cancelled";
          updateOrdersDisplay();
        });
        actionsGroup.appendChild(cancelBtn);
      }

      const reorderBtn = document.createElement("button");
      reorderBtn.type = "button";
      reorderBtn.className = "btn-details";
      reorderBtn.textContent = "Reorder";
      reorderBtn.addEventListener("click", () => {
        order.items.forEach((item) => {
          const prod = PRODUCTS.find((p) => p.id === item.id);
          if (!prod) return;
          const variant = item.variant || prod.variants[0];
          const key = makeCartKey(item.id, variant);
          cartCounts[key] = (cartCounts[key] || 0) + item.qty;
        });
        updateCartDisplay();
        renderProducts();
        closeOrdersDrawer();
        openCartDrawer();
        showToast(`Added items from #${order.orderId} to cart`);
      });
      actionsGroup.appendChild(reorderBtn);

      footer.append(totalSpan, actionsGroup);
      card.append(header, trackerEl, itemsList, metaBox, footer);
      ordersListContainer.appendChild(card);
    });
  }

  function renderCartDrawer(totals = calculateTotals()) {
    cartItemsContainer.innerHTML = "";

    if (totals.subtotal === 0) {
      shippingProgressText.textContent = `Add ${formatINR(FREE_SHIPPING_THRESHOLD)} or more for FREE shipping!`;
      shippingProgressFill.style.width = "0%";
    } else if (totals.subtotal >= FREE_SHIPPING_THRESHOLD) {
      shippingProgressText.textContent = "Unlocked: FREE Express Shipping!";
      shippingProgressFill.style.width = "100%";
    } else {
      const remaining = FREE_SHIPPING_THRESHOLD - totals.subtotal;
      const pct = Math.min(100, Math.round((totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100));
      shippingProgressText.textContent = `Add ${formatINR(remaining)} more for FREE shipping`;
      shippingProgressFill.style.width = `${pct}%`;
    }

    totals.entries.forEach(({ key, product, variant, qty }) => {
      const lineTotal = product.price * qty;
      const item = document.createElement("div");
      item.className = "cart-item";

      const img = document.createElement("img");
      img.src = product.image;
      img.alt = product.name;
      img.className = "cart-item-img";
      img.title = "Click to view full product details";
      img.addEventListener("click", () => {
        closeCartDrawer();
        openProductModal(product);
      });

      const info = document.createElement("div");
      info.className = "cart-item-info";

      const title = document.createElement("h4");
      title.textContent = product.name;
      title.title = "Click to view full product details";
      title.addEventListener("click", () => {
        closeCartDrawer();
        openProductModal(product);
      });

      const meta = document.createElement("p");
      meta.className = "cart-item-meta";
      meta.textContent = `${product.variantLabel}: ${variant} • ${formatINR(product.price)} each • Subtotal: ${formatINR(lineTotal)}`;

      const specsList = document.createElement("ul");
      specsList.className = "cart-item-specs";
      product.details.forEach((spec) => {
        const li = document.createElement("li");
        li.textContent = spec;
        specsList.appendChild(li);
      });

      const controls = document.createElement("div");
      controls.className = "cart-item-controls";

      const qtyGroup = document.createElement("div");
      qtyGroup.className = "qty-group";

      const decBtn = document.createElement("button");
      decBtn.type = "button";
      decBtn.className = "qty-btn";
      decBtn.setAttribute("aria-label", `Decrease quantity of ${product.name}`);
      decBtn.textContent = "\u2212";
      decBtn.addEventListener("click", () => {
        if (cartCounts[key] > 1) {
          cartCounts[key] -= 1;
        } else {
          delete cartCounts[key];
        }
        updateCartDisplay();
        renderProducts();
      });

      const qtyValue = document.createElement("span");
      qtyValue.textContent = String(qty);

      const incBtn = document.createElement("button");
      incBtn.type = "button";
      incBtn.className = "qty-btn";
      incBtn.setAttribute("aria-label", `Increase quantity of ${product.name}`);
      incBtn.textContent = "+";
      incBtn.addEventListener("click", () => {
        cartCounts[key] = (cartCounts[key] || 0) + 1;
        updateCartDisplay();
        renderProducts();
      });

      qtyGroup.append(decBtn, qtyValue, incBtn);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-btn";
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => {
        delete cartCounts[key];
        updateCartDisplay();
        renderProducts();
      });

      controls.append(qtyGroup, removeBtn);
      info.append(title, meta, specsList, controls);
      item.append(img, info);
      cartItemsContainer.appendChild(item);
    });

    if (totals.totalItems === 0) {
      const emptyMsg = document.createElement("p");
      emptyMsg.className = "empty-cart-msg";
      emptyMsg.textContent = "Your cart is currently empty. Add products to view details, apply coupons, or checkout.";
      cartItemsContainer.appendChild(emptyMsg);
    }

    drawerTotalItems.textContent = String(totals.totalItems);
    drawerSubtotal.textContent = formatINR(totals.subtotal);
    drawerShipping.textContent = totals.shipping === 0 ? "FREE" : formatINR(totals.shipping);
    drawerTotalPrice.textContent = formatINR(totals.totalPayable);

    if (totals.discount > 0 && appliedCouponCode) {
      drawerDiscountRow.hidden = false;
      appliedCouponLabel.textContent = appliedCouponCode;
      drawerDiscount.textContent = `-${formatINR(totals.discount)}`;
      removeCouponBtn.hidden = false;
    } else {
      drawerDiscountRow.hidden = true;
      removeCouponBtn.hidden = true;
    }
  }

  function renderWishlistDrawer() {
    wishlistItemsContainer.innerHTML = "";
    const savedProducts = PRODUCTS.filter((p) => wishlistIds.has(p.id));

    if (savedProducts.length === 0) {
      const emptyMsg = document.createElement("p");
      emptyMsg.className = "empty-cart-msg";
      emptyMsg.textContent = "No saved products yet. Click the heart icon on any product to save it for later.";
      wishlistItemsContainer.appendChild(emptyMsg);
      return;
    }

    savedProducts.forEach((product) => {
      const item = document.createElement("div");
      item.className = "cart-item";

      const img = document.createElement("img");
      img.src = product.image;
      img.alt = product.name;
      img.className = "cart-item-img";
      img.addEventListener("click", () => {
        closeWishlistDrawer();
        openProductModal(product);
      });

      const info = document.createElement("div");
      info.className = "cart-item-info";

      const title = document.createElement("h4");
      title.textContent = product.name;
      title.addEventListener("click", () => {
        closeWishlistDrawer();
        openProductModal(product);
      });

      const meta = document.createElement("p");
      meta.className = "cart-item-meta";
      meta.textContent = `${product.category} • ${formatINR(product.price)}`;

      const controls = document.createElement("div");
      controls.className = "cart-item-controls";

      const moveBtn = document.createElement("button");
      moveBtn.type = "button";
      moveBtn.className = "btn-details";
      moveBtn.style.marginBottom = "0";
      moveBtn.textContent = "Add to Cart";
      moveBtn.addEventListener("click", () => {
        addProductToCart(product);
      });

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-btn";
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => {
        wishlistIds.delete(product.id);
        updateWishlistDisplay();
        renderProducts();
      });

      controls.append(moveBtn, removeBtn);
      info.append(title, meta, controls);
      item.append(img, info);
      wishlistItemsContainer.appendChild(item);
    });
  }

  function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";
    card.addEventListener("click", (event) => {
      if (event.target.closest("button")) return;
      openProductModal(product);
    });

    const topRow = document.createElement("div");
    topRow.className = "card-top-row";

    const badge = document.createElement("span");
    badge.className = `category-badge ${product.badgeClass}`;
    badge.textContent = product.category;

    const isWishlisted = wishlistIds.has(product.id);
    const wishBtn = document.createElement("button");
    wishBtn.type = "button";
    wishBtn.className = `btn-wishlist${isWishlisted ? " is-saved" : ""}`;
    wishBtn.setAttribute("aria-label", isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`);
    wishBtn.textContent = isWishlisted ? "\u2665" : "\u2661";
    wishBtn.addEventListener("click", () => toggleWishlist(product));

    topRow.append(badge, wishBtn);

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.className = "product-image";
    img.title = "Click to view full product details";

    const body = document.createElement("div");
    body.className = "product-body";

    const title = document.createElement("h3");
    title.className = "product-name";
    title.textContent = product.name;
    title.title = "Click to view full product details";

    const stats = getProductRatingStats(product);
    const rating = document.createElement("p");
    rating.className = "product-rating";
    rating.textContent = `\u2605 ${stats.rating.toFixed(1)} (${stats.count})`;

    const desc = document.createElement("p");
    desc.className = "product-description";
    desc.textContent = product.description;

    const variantBlock = document.createElement("div");
    variantBlock.className = "card-variant-row";
    const variantLabel = document.createElement("span");
    variantLabel.className = "variant-label";
    variantLabel.textContent = `${product.variantLabel}: ${selectedVariants[product.id]}`;
    const variantOpts = document.createElement("div");
    variantOpts.className = "variant-options";
    renderVariantButtons(variantOpts, product, () => {
      renderProducts();
    });
    variantBlock.append(variantLabel, variantOpts);

    const detailsBtn = document.createElement("button");
    detailsBtn.type = "button";
    detailsBtn.className = "btn-details";
    detailsBtn.setAttribute("aria-expanded", "false");
    detailsBtn.textContent = "Show Details";

    const detailsBox = document.createElement("div");
    detailsBox.className = "product-details";
    detailsBox.hidden = true;

    const detailsList = document.createElement("ul");
    product.details.forEach((spec) => {
      const li = document.createElement("li");
      li.textContent = spec;
      detailsList.appendChild(li);
    });
    detailsBox.appendChild(detailsList);

    detailsBtn.addEventListener("click", () => {
      const willOpen = detailsBox.hidden;
      detailsBox.hidden = !willOpen;
      detailsBtn.setAttribute("aria-expanded", String(willOpen));
      detailsBtn.textContent = willOpen ? "Hide Details" : "Show Details";
    });

    body.append(title, rating, desc, variantBlock, detailsBtn, detailsBox);

    const footer = document.createElement("div");
    footer.className = "product-footer";

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = formatINR(product.price);

    const cartBtn = document.createElement("button");
    cartBtn.type = "button";
    cartBtn.className = "btn-cart";

    const existingCount = getProductTotalInCart(product.id);
    if (existingCount > 0) {
      cartBtn.classList.add("is-added");
      cartBtn.textContent = `Added (${existingCount})`;
    } else {
      cartBtn.textContent = "Add to Cart";
    }

    cartBtn.addEventListener("click", () => addProductToCart(product));

    footer.append(price, cartBtn);
    card.append(topRow, img, body, footer);
    return card;
  }

  function getVisibleProducts() {
    const query = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    if (sortMode === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortMode === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortMode === "rating-desc") {
      list = [...list].sort(
        (a, b) => getProductRatingStats(b).rating - getProductRatingStats(a).rating
      );
    }

    return list;
  }

  function renderProducts() {
    const visible = getVisibleProducts();
    productGrid.innerHTML = "";

    if (visible.length === 0) {
      emptyCatalogState.hidden = false;
      return;
    }

    emptyCatalogState.hidden = true;
    visible.forEach((product) => {
      productGrid.appendChild(createProductCard(product));
    });
  }

  // Search, sort & category filters
  searchInput.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    renderProducts();
  });

  sortSelect.addEventListener("change", (event) => {
    sortMode = event.target.value;
    renderProducts();
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      filterButtons.forEach((btn) => btn.classList.remove("is-active"));
      button.classList.add("is-active");
      renderProducts();
    });
  });

  resetFiltersBtn.addEventListener("click", () => {
    activeCategory = "All";
    searchQuery = "";
    sortMode = "featured";
    searchInput.value = "";
    sortSelect.value = "featured";
    filterButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.category === "All");
    });
    renderProducts();
  });

  // Coupon handling
  couponForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const code = couponInput.value.trim().toUpperCase();
    const totals = calculateTotals();

    if (!code) {
      couponFeedback.textContent = "Enter a promo code (e.g. WELCOME10).";
      couponFeedback.className = "coupon-feedback error";
      return;
    }

    const rule = COUPONS[code];
    if (!rule) {
      couponFeedback.textContent = "Invalid code. Try WELCOME10 or SAVE100.";
      couponFeedback.className = "coupon-feedback error";
      return;
    }

    if (totals.subtotal < rule.minSubtotal) {
      couponFeedback.textContent = `${code} requires a minimum subtotal of ${formatINR(rule.minSubtotal)}.`;
      couponFeedback.className = "coupon-feedback error";
      return;
    }

    appliedCouponCode = code;
    couponFeedback.textContent = `Applied ${code} (${rule.label})!`;
    couponFeedback.className = "coupon-feedback success";
    updateCartDisplay();
  });

  removeCouponBtn.addEventListener("click", () => {
    appliedCouponCode = null;
    couponInput.value = "";
    couponFeedback.textContent = "";
    updateCartDisplay();
  });

  // Product Modal & Reviews listeners
  closeProductModalBtn.addEventListener("click", closeProductModal);
  productModal.addEventListener("click", (event) => {
    if (event.target === productModal) closeProductModal();
  });
  modalAddCartBtn.addEventListener("click", () => {
    const product = PRODUCTS.find((item) => item.id === activeModalProductId);
    if (product) addProductToCart(product);
  });
  modalWishlistBtn.addEventListener("click", () => {
    const product = PRODUCTS.find((item) => item.id === activeModalProductId);
    if (product) toggleWishlist(product);
  });
  modalOpenCartBtn.addEventListener("click", () => {
    closeProductModal();
    openCartDrawer();
  });

  reviewForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const product = PRODUCTS.find((item) => item.id === activeModalProductId);
    if (!product) return;

    const author = reviewAuthorInput.value.trim();
    const rating = Number(reviewRatingSelect.value);
    const comment = reviewCommentInput.value.trim();

    if (!author || !comment) {
      reviewFeedback.textContent = "Please enter your name and review comment.";
      reviewFeedback.className = "form-feedback error";
      return;
    }

    const date = new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });

    if (!customReviews[product.id]) {
      customReviews[product.id] = [];
    }
    customReviews[product.id].unshift({ author, rating, comment, date });
    writeStorage(REVIEWS_STORAGE_KEY, customReviews);

    reviewForm.reset();
    reviewRatingSelect.value = "5";
    reviewFeedback.textContent = "Review posted!";
    reviewFeedback.className = "form-feedback success";
    renderModalReviews(product);
    renderProducts();
  });

  // Drawers
  openCartButton.addEventListener("click", openCartDrawer);
  toastViewCartBtn.addEventListener("click", openCartDrawer);
  closeCartBtn.addEventListener("click", closeCartDrawer);
  cartDrawer.addEventListener("click", (event) => {
    if (event.target === cartDrawer) closeCartDrawer();
  });
  resetCartButton.addEventListener("click", clearCart);
  drawerClearBtn.addEventListener("click", clearCart);

  openWishlistButton.addEventListener("click", openWishlistDrawer);
  closeWishlistBtn.addEventListener("click", closeWishlistDrawer);
  wishlistDrawer.addEventListener("click", (event) => {
    if (event.target === wishlistDrawer) closeWishlistDrawer();
  });
  clearWishlistBtn.addEventListener("click", () => {
    wishlistIds.clear();
    updateWishlistDisplay();
    renderProducts();
  });

  openOrdersButton.addEventListener("click", openOrdersDrawer);
  closeOrdersBtn.addEventListener("click", closeOrdersDrawer);
  ordersDrawer.addEventListener("click", (event) => {
    if (event.target === ordersDrawer) closeOrdersDrawer();
  });
  clearOrdersBtn.addEventListener("click", () => {
    orderHistory.length = 0;
    updateOrdersDisplay();
  });

  function updatePaymentNote(payableAmount) {
    const selected = checkoutForm.querySelector('input[name="paymentMethod"]:checked');
    const method = selected ? selected.value : "UPI (GPay / PhonePe)";
    const formatted = formatINR(payableAmount);

    if (method === "Cash on Delivery") {
      paymentMethodNote.textContent = `Cash on Delivery selected: Pay ${formatted} in cash or UPI at your doorstep on delivery (no advance payment needed).`;
      paymentMethodNote.className = "payment-note is-cod";
      placeOrderBtn.textContent = "Confirm COD Order";
    } else if (method === "Credit / Debit Card") {
      paymentMethodNote.textContent = `Card selected: ${formatted} payable via Visa, Mastercard, or RuPay.`;
      paymentMethodNote.className = "payment-note";
      placeOrderBtn.textContent = `Pay ${formatted} & Place Order`;
    } else {
      paymentMethodNote.textContent = `UPI selected: ${formatted} payable via GPay, PhonePe, or Paytm.`;
      paymentMethodNote.className = "payment-note";
      placeOrderBtn.textContent = `Pay ${formatted} & Place Order`;
    }
  }

  checkoutForm.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      updatePaymentNote(calculateTotals().totalPayable);
    });
  });

  function openCheckoutModal() {
    const totals = calculateTotals();
    if (totals.totalItems === 0) {
      checkoutFeedback.textContent = "Please add at least one product before checkout.";
      return;
    }
    closeCartDrawer();
    checkoutPayableTotal.textContent = formatINR(totals.totalPayable);
    updatePaymentNote(totals.totalPayable);
    checkoutFormError.textContent = "";
    checkoutFormView.hidden = false;
    orderReceiptView.hidden = true;
    checkoutModal.hidden = false;
  }

  function closeCheckoutModal() {
    checkoutModal.hidden = true;
  }

  drawerCheckoutBtn.addEventListener("click", openCheckoutModal);
  closeCheckoutModalBtn.addEventListener("click", closeCheckoutModal);
  checkoutModal.addEventListener("click", (event) => {
    if (event.target === checkoutModal) closeCheckoutModal();
  });
  receiptDoneBtn.addEventListener("click", closeCheckoutModal);
  receiptViewOrdersBtn.addEventListener("click", () => {
    closeCheckoutModal();
    openOrdersDrawer();
  });
  receiptPrintBtn.addEventListener("click", () => {
    if (lastPlacedOrder) {
      printInvoice(lastPlacedOrder);
    }
  });

  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("checkout-name").value.trim();
    const phone = document.getElementById("checkout-phone").value.trim();
    const address = document.getElementById("checkout-address").value.trim();
    const paymentMethod = checkoutForm.querySelector('input[name="paymentMethod"]:checked').value;

    if (!name || !address) {
      checkoutFormError.textContent = "Please enter your name and delivery address.";
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      checkoutFormError.textContent = "Please enter a valid 10-digit mobile number.";
      return;
    }

    const totals = calculateTotals();
    const orderNumber = `AC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const orderedItemsList = totals.entries.map(({ product, variant, qty }) => ({
      id: product.id,
      name: product.name,
      variant,
      price: product.price,
      qty
    }));
    const orderedItemsSummary = orderedItemsList
      .map((i) => `${i.name} (${i.variant}) × ${i.qty}`)
      .join(", ");

    const placedAt = new Date().toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });

    const isCod = paymentMethod === "Cash on Delivery";
    const orderStatus = isCod ? "Confirmed (COD)" : "Confirmed (Paid)";

    lastPlacedOrder = {
      orderId: orderNumber,
      placedAt,
      customerName: name,
      phone,
      address,
      paymentMethod,
      items: orderedItemsList,
      subtotal: totals.subtotal,
      discount: totals.discount,
      couponCode: appliedCouponCode,
      shipping: totals.shipping,
      totalPayable: totals.totalPayable,
      status: orderStatus,
      trackerStep: 1,
      cancelled: false
    };

    orderHistory.unshift(lastPlacedOrder);
    updateOrdersDisplay();

    receiptOrderId.textContent = `#${orderNumber}`;
    receiptDetails.innerHTML = "";

    const rows = [
      ["Customer", name],
      ["Phone", phone],
      ["Delivery Address", address],
      ["Payment Method", paymentMethod],
      ["Order Status", orderStatus],
      ["Items", orderedItemsSummary],
      [isCod ? "Amount Due on Delivery" : "Total Paid", formatINR(totals.totalPayable)]
    ];
    rows.forEach(([label, val]) => {
      const p = document.createElement("p");
      const strong = document.createElement("strong");
      strong.textContent = `${label}: `;
      p.append(strong, document.createTextNode(val));
      receiptDetails.appendChild(p);
    });

    checkoutForm.reset();
    clearCart();
    checkoutFormView.hidden = true;
    orderReceiptView.hidden = false;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!productModal.hidden) closeProductModal();
      if (!cartDrawer.hidden) closeCartDrawer();
      if (!wishlistDrawer.hidden) closeWishlistDrawer();
      if (!ordersDrawer.hidden) closeOrdersDrawer();
      if (!checkoutModal.hidden) closeCheckoutModal();
    }
  });

  // Mobile navigation toggle
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Contact form validation & submission feedback
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !email || !message) {
      formFeedback.textContent = "Please fill in your name, email, and message.";
      formFeedback.className = "form-feedback error";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formFeedback.textContent = "Please enter a valid email address.";
      formFeedback.className = "form-feedback error";
      return;
    }

    formFeedback.textContent = `Thank you, ${name}! Your message has been received.`;
    formFeedback.className = "form-feedback success";
    contactForm.reset();
  });

  renderProducts();
  updateWishlistDisplay();
  updateCartDisplay();
  updateOrdersDisplay();
});
