(() => {
  "use strict";

  const PRODUCTS = [
    {
      id: "hoodie",
      sku: "MLD-001",
      name: "Oversized Existential Hoodie",
      price: 2499,
      popularity: 18,
      emotionalWeight: 94,
      tags: ["roughly beige", "probably washable", "heavy sighs"],
      filters: ["beige", "washable", "expensive"],
      variant: "top-button",
      description:
        "Too warm for indoors, too thin for wind. Pockets inexplicably tilted forward.",
      svg: `
        <svg viewBox="0 0 160 150" role="img" aria-label="Minimalist beige hoodie illustration">
          <path d="M54 24 C62 12, 98 12, 106 24 L132 42 L144 92 L120 98 L112 66 L112 132 L48 132 L48 66 L40 98 L16 92 L28 42 Z"
                fill="#e2d9c5" stroke="#161616" stroke-width="3" stroke-linejoin="round"/>
          <path d="M62 24 C66 44, 94 44, 98 24" fill="#d3c8af" stroke="#161616" stroke-width="2.5"/>
          <line x1="74" y1="36" x2="74" y2="58" stroke="#161616" stroke-width="2.2"/>
          <line x1="86" y1="36" x2="86" y2="53" stroke="#161616" stroke-width="2.2"/>
          <path d="M62 96 L98 96 L104 116 L56 116 Z" fill="#d7ccb5" stroke="#161616" stroke-width="2"/>
          <circle cx="80" cy="76" r="5" fill="#d9480f"/>
        </svg>
      `
    },
    {
      id: "mug",
      sku: "MLD-002",
      name: "Ceramic Mug of Mild Concern",
      price: 649,
      popularity: 11,
      emotionalWeight: 52,
      tags: ["has corners", "probably washable", "lukewarm"],
      filters: ["corners", "washable", "pocket"],
      variant: "evasive",
      description:
        "Holds exactly 270ml of tea you forgot about beside your laptop. Handle faces left.",
      svg: `
        <svg viewBox="0 0 160 140" role="img" aria-label="Minimalist ceramic mug illustration">
          <path d="M108 50 C134 50, 134 94, 108 94" fill="none" stroke="#161616" stroke-width="8" stroke-linecap="square"/>
          <rect x="34" y="34" width="76" height="82" rx="4" fill="#fbf9f4" stroke="#161616" stroke-width="3"/>
          <ellipse cx="72" cy="34" rx="38" ry="8" fill="#5e4b3c" stroke="#161616" stroke-width="3"/>
          <circle cx="60" cy="72" r="3.5" fill="#161616"/>
          <circle cx="84" cy="72" r="3.5" fill="#161616"/>
          <path d="M60 90 Q72 82 84 90" fill="none" stroke="#d9480f" stroke-width="3.2"/>
          <path d="M58 22 C56 14, 64 14, 62 6" fill="none" stroke="#8a8477" stroke-width="2" stroke-linecap="round"/>
          <path d="M82 22 C80 15, 88 15, 86 8" fill="none" stroke="#8a8477" stroke-width="2" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: "cap",
      sku: "MLD-003",
      name: "Unstructured Busy Cap",
      price: 899,
      popularity: 6,
      emotionalWeight: 41,
      tags: ["roughly beige", "pocket-sized (crushed)"],
      filters: ["beige", "pocket"],
      variant: "decoy",
      description:
        "Signals that you have a meeting in 4 minutes even on a Sunday afternoon.",
      svg: `
        <svg viewBox="0 0 160 130" role="img" aria-label="Minimalist baseball cap illustration">
          <path d="M28 84 C28 38, 122 32, 124 84 Z" fill="#cfc4ab" stroke="#161616" stroke-width="3"/>
          <path d="M28 84 L144 90 C138 102, 100 104, 72 96 Z" fill="#b9ad92" stroke="#161616" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="76" cy="40" r="4.5" fill="#d9480f" stroke="#161616" stroke-width="2"/>
          <line x1="76" y1="45" x2="76" y2="85" stroke="#161616" stroke-width="2" stroke-dasharray="4 4"/>
          <rect x="46" y="64" width="38" height="10" fill="#161616"/>
          <rect x="52" y="68" width="26" height="2" fill="#f4f1ea"/>
        </svg>
      `
    },
    {
      id: "tote",
      sku: "MLD-004",
      name: "Canvas Tote of Keys Only",
      price: 1199,
      popularity: 14,
      emotionalWeight: 78,
      tags: ["roughly beige", "has corners", "probably washable"],
      filters: ["beige", "corners", "washable", "expensive"],
      variant: "upside",
      description:
        "Rated for one house key, a crumpled receipt, and tremendous shoulder confidence.",
      svg: `
        <svg viewBox="0 0 160 155" role="img" aria-label="Minimalist canvas tote bag illustration">
          <path d="M56 54 C56 14, 104 14, 104 54" fill="none" stroke="#161616" stroke-width="4"/>
          <polygon points="34,54 126,54 118,136 42,136" fill="#e7decb" stroke="#161616" stroke-width="3" stroke-linejoin="round"/>
          <rect x="52" y="76" width="56" height="36" fill="#d9480f" stroke="#161616" stroke-width="2"/>
          <line x1="60" y1="88" x2="100" y2="88" stroke="#fbf9f4" stroke-width="3"/>
          <line x1="60" y1="98" x2="86" y2="98" stroke="#fbf9f4" stroke-width="3"/>
        </svg>
      `
    },
    {
      id: "socks",
      sku: "MLD-005",
      name: "Slightly Damp Crew Socks",
      price: 499,
      popularity: 3,
      emotionalWeight: 67,
      tags: ["pocket-sized", "probably washable"],
      filters: ["pocket", "washable"],
      variant: "checkbox",
      description:
        "Actually completely dry, just spiritually reminiscent of stepping near an ice cube.",
      svg: `
        <svg viewBox="0 0 160 150" role="img" aria-label="Minimalist crew socks illustration">
          <path d="M44 26 L78 26 L78 96 C78 110, 102 114, 108 124 C112 132, 102 138, 88 136 L44 122 Z"
                fill="#fbf9f4" stroke="#161616" stroke-width="3" stroke-linejoin="round"/>
          <rect x="44" y="34" width="34" height="8" fill="#d9480f"/>
          <rect x="44" y="48" width="34" height="6" fill="#161616"/>
          <path d="M88 20 L120 20 L120 84 C120 96, 138 100, 142 110 C145 118, 136 122, 124 120 L88 108 Z"
                fill="#e8e2d5" stroke="#161616" stroke-width="3" stroke-linejoin="round"/>
          <rect x="88" y="28" width="32" height="8" fill="#245c41"/>
          <rect x="88" y="42" width="32" height="6" fill="#161616"/>
        </svg>
      `
    },
    {
      id: "stickers",
      sku: "MLD-006",
      name: "Assorted Sighs Sticker Sheet",
      price: 349,
      popularity: 9,
      emotionalWeight: 29,
      tags: ["has corners", "pocket-sized"],
      filters: ["corners", "pocket"],
      variant: "scrambled",
      description:
        "Six matte stickers designed to peel slightly at one corner after three days.",
      svg: `
        <svg viewBox="0 0 160 150" role="img" aria-label="Minimalist sticker sheet illustration">
          <rect x="28" y="16" width="104" height="120" fill="#fbf9f4" stroke="#161616" stroke-width="3"/>
          <circle cx="60" cy="48" r="18" fill="#d9480f" stroke="#161616" stroke-width="2.5"/>
          <line x1="52" y1="48" x2="68" y2="48" stroke="#fbf9f4" stroke-width="3"/>
          <rect x="86" y="32" width="34" height="28" fill="#245c41" stroke="#161616" stroke-width="2.5" transform="rotate(6 103 46)"/>
          <polygon points="44,82 78,86 70,118 38,112" fill="#f6e7cb" stroke="#161616" stroke-width="2.5"/>
          <rect x="86" y="80" width="34" height="36" rx="6" fill="#161616"/>
          <circle cx="97" cy="96" r="2.6" fill="#f4f1ea"/>
          <circle cx="109" cy="96" r="2.6" fill="#f4f1ea"/>
          <line x1="96" y1="106" x2="110" y2="104" stroke="#d9480f" stroke-width="2.5"/>
        </svg>
      `
    }
  ];

  const SORT_COMMENTARY = {
    "least-popular":
      "Currently sorted by <strong>Least Popular</strong> — celebrating things nobody clicked on.",
    "vowel-density":
      "Sorted by <strong>Vowel Count</strong> — because 'e', 'o', and 'a' deserve recognition.",
    "third-letter":
      "Sorted by the <strong>3rd Letter</strong> of each item's name. Obviously.",
    "price-high":
      "Sorted by <strong>Most Regrettable Price First</strong> (still ₹0 at checkout).",
    "price-low":
      "Sorted by <strong>Least Impressive Price First</strong>.",
    "emotional-weight":
      "Sorted by <strong>Emotional Weight</strong>, measured in unspoken sighs."
  };

  const DEFAULT_STATE = () => ({
    sortBy: "least-popular",
    filterBy: "all",
    search: "",
    bag: {}, // { productId: quantity }
    bubbleWrapOptOut: false,
    couponCode: null, // "PLEASE100" | "NOPE10" | "REVERSE" | "STILLFREE"
    couponAttempts: 0,
    checkoutStep: 0, // 0 = closed, 1, 2, 3, 4 = receipt
    deliveryMethod: "Whenever I Remember",
    paymentMethod: "Virtual Goodwill",
    initials: "",
    // Quirky per-card states
    mugDodges: 0,
    toteArmed: false,
    socksAccepted: false,
    essayOpen: false
  });

  let state = DEFAULT_STATE();

  // Element cache
  const el = {
    toastRegion: document.getElementById("toast-region"),
    sortSelect: document.getElementById("sort-select"),
    searchInput: document.getElementById("unhelpful-search"),
    filterPills: Array.from(document.querySelectorAll(".filter-pill")),
    sortCommentary: document.getElementById("sort-commentary"),
    resetFiltersBtn: document.getElementById("reset-filters-btn"),
    productGrid: document.getElementById("product-grid"),
    visibleCountLabel: document.getElementById("visible-count-label"),
    emptyCatalogState: document.getElementById("empty-catalog-state"),
    undoEmptyFilterBtn: document.getElementById("undo-empty-filter-btn"),
    // Bag panel
    bagPanel: document.getElementById("shopping-bag-panel"),
    bagBackdrop: document.getElementById("bag-backdrop"),
    mobileBagToggle: document.getElementById("mobile-bag-toggle"),
    mobileBagClose: document.getElementById("mobile-bag-close"),
    headerBagCount: document.getElementById("header-bag-count"),
    bagRomanCount: document.getElementById("bag-roman-count"),
    bagEmptyState: document.getElementById("bag-empty-state"),
    quickFillBagBtn: document.getElementById("quick-fill-bag-btn"),
    bagItemsList: document.getElementById("bag-items-list"),
    couponInput: document.getElementById("coupon-input"),
    applyCouponBtn: document.getElementById("apply-coupon-btn"),
    couponFeedback: document.getElementById("coupon-feedback"),
    hintChips: Array.from(document.querySelectorAll(".hint-chip")),
    bubblewrapCheckbox: document.getElementById("bubblewrap-checkbox"),
    subtotalAmount: document.getElementById("subtotal-amount"),
    feeAmount: document.getElementById("fee-amount"),
    couponRowSummary: document.getElementById("coupon-row-summary"),
    couponSummaryLabel: document.getElementById("coupon-summary-label"),
    couponSummaryAmount: document.getElementById("coupon-summary-amount"),
    bagTotalAmount: document.getElementById("bag-total-amount"),
    openCheckoutBtn: document.getElementById("open-checkout-btn"),
    // Modal
    modalOverlay: document.getElementById("checkout-modal-overlay"),
    modalStepper: document.getElementById("modal-stepper"),
    modalXClose: document.getElementById("modal-x-close"),
    step1: document.getElementById("checkout-step-1"),
    step2: document.getElementById("checkout-step-2"),
    step3: document.getElementById("checkout-step-3"),
    receiptView: document.getElementById("checkout-receipt"),
    step1ItemCount: document.getElementById("step1-item-count"),
    fakeAckCheckbox: document.getElementById("fake-ack-checkbox"),
    step2Error: document.getElementById("step2-error"),
    step3Summary: document.getElementById("step3-summary"),
    fakeInitialsInput: document.getElementById("fake-initials-input"),
    // Receipt
    receiptOrderMeta: document.getElementById("receipt-order-meta"),
    receiptDate: document.getElementById("receipt-date"),
    receiptDelivery: document.getElementById("receipt-delivery"),
    receiptPayment: document.getElementById("receipt-payment"),
    receiptCoupon: document.getElementById("receipt-coupon"),
    receiptInitials: document.getElementById("receipt-initials"),
    receiptItemsList: document.getElementById("receipt-items-list"),
    receiptOriginalTotal: document.getElementById("receipt-original-total"),
    receiptWaiverAmount: document.getElementById("receipt-waiver-amount"),
    receiptBarcode: document.getElementById("receipt-barcode"),
    resetStoreBtn: document.getElementById("reset-store-btn"),
    closeReceiptOnlyBtn: document.getElementById("close-receipt-only-btn")
  };

  // Utilities
  function formatINR(num) {
    const abs = Math.abs(Math.round(num));
    const formatted = abs.toLocaleString("en-IN");
    return num < 0 ? `-₹${formatted}` : `₹${formatted}`;
  }

  function countVowels(str) {
    return (str.match(/[aeiou]/gi) || []).length;
  }

  function toRoman(num) {
    if (num <= 0) return "0";
    const map = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];
    let n = Math.min(num, 99);
    let out = "";
    for (const [val, sym] of map) {
      while (n >= val) {
        out += sym;
        n -= val;
      }
    }
    return out;
  }

  function reverseText(str) {
    return str.split("").reverse().join("");
  }

  function showToast(message, tone = "default") {
    const div = document.createElement("div");
    div.className = "toast" + (tone === "accent" ? " toast-accent" : tone === "sage" ? " toast-sage" : "");
    div.textContent = message;
    el.toastRegion.appendChild(div);
    setTimeout(() => {
      div.style.opacity = "0";
      div.style.transform = "translateY(8px)";
      setTimeout(() => div.remove(), 220);
    }, 2900);
  }

  function getProduct(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function getTotalBagCount() {
    return Object.values(state.bag).reduce((sum, qty) => sum + qty, 0);
  }

  function getBagPricing() {
    let subtotal = 0;
    for (const [id, qty] of Object.entries(state.bag)) {
      const p = getProduct(id);
      if (p && qty > 0) subtotal += p.price * qty;
    }

    const rawFee = subtotal > 0 && state.bubbleWrapOptOut ? 49 : 0;
    let couponLabel = "";
    let couponDelta = 0;

    if (subtotal > 0 && state.couponCode === "PLEASE100") {
      couponLabel = "PLEASE100 (100% Off)";
      couponDelta = -(subtotal + rawFee);
    } else if (subtotal > 0 && state.couponCode === "NOPE10") {
      couponLabel = "NOPE10 (Inconvenience Fee)";
      couponDelta = 10;
    } else if (subtotal > 0 && state.couponCode === "STILLFREE") {
      couponLabel = "STILLFREE (Fee Waived)";
      couponDelta = -rawFee;
    } else if (subtotal > 0 && state.couponCode === "REVERSE") {
      couponLabel = "REVERSE (Titles Backwards)";
      couponDelta = 0;
    }

    const total = Math.max(0, subtotal + rawFee + couponDelta);
    return { subtotal, rawFee, couponLabel, couponDelta, total };
  }

  // Filtering & Sorting
  function getFilteredSortedProducts() {
    const q = state.search.trim().toLowerCase();

    let list = PRODUCTS.filter((product) => {
      if (state.filterBy === "none") return false;
      if (state.filterBy !== "all" && !product.filters.includes(state.filterBy)) {
        return false;
      }
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    list = [...list];
    switch (state.sortBy) {
      case "least-popular":
        list.sort((a, b) => a.popularity - b.popularity);
        break;
      case "vowel-density":
        list.sort((a, b) => countVowels(b.name) - countVowels(a.name));
        break;
      case "third-letter":
        list.sort((a, b) => (a.name[2] || "").localeCompare(b.name[2] || ""));
        break;
      case "price-high":
        list.sort((a, b) => b.price - a.price);
        break;
      case "price-low":
        list.sort((a, b) => a.price - b.price);
        break;
      case "emotional-weight":
        list.sort((a, b) => b.emotionalWeight - a.emotionalWeight);
        break;
      default:
        break;
    }
    return list;
  }

  // Add item helper
  function addToBag(productId, sourceNote = "") {
    const p = getProduct(productId);
    if (!p) return;
    state.bag[productId] = (state.bag[productId] || 0) + 1;
    renderBag();
    showToast(`Added ${p.name}${sourceNote ? ` — ${sourceNote}` : ""}.`, "sage");
  }

  function setCardFeedback(cardEl, message, isGood = false) {
    const fb = cardEl.querySelector(".card-feedback");
    if (!fb) return;
    fb.textContent = message;
    fb.classList.toggle("is-good", isGood);
  }

  // Render Catalog (Part 2)
  function renderCatalog() {
    const items = getFilteredSortedProducts();
    el.sortCommentary.innerHTML = SORT_COMMENTARY[state.sortBy] || "";
    el.visibleCountLabel.textContent = `${items.length} of ${PRODUCTS.length} objects displayed`;

    el.filterPills.forEach((pill) => {
      pill.classList.toggle("is-active", pill.dataset.filter === state.filterBy);
    });

    if (items.length === 0) {
      el.productGrid.innerHTML = "";
      el.emptyCatalogState.hidden = false;
      return;
    }

    el.emptyCatalogState.hidden = true;
    el.productGrid.innerHTML = "";

    for (const p of items) {
      const card = document.createElement("article");
      card.className = `merch-card card-variant-${p.variant}`;
      card.setAttribute("role", "listitem");
      card.dataset.productId = p.id;

      const tagsHtml = p.tags.map((t) => `<span class="micro-tag">${t}</span>`).join("");

      if (p.variant === "top-button") {
        card.innerHTML = `
          <div class="awk-top-row">
            <button type="button" class="btn btn-dark btn-xs" data-add="${p.id}">Add to Bag (Up Here)</button>
            <span class="price-badge">${formatINR(p.price)}</span>
          </div>
          <div class="card-art-box">${p.svg}</div>
          <div class="awk-split-body">
            <div>
              <h2 class="card-title">${p.name}</h2>
              <span class="sku-tag">${p.sku}</span>
            </div>
            <p class="card-desc">${p.description}</p>
          </div>
          <div class="card-tags">${tagsHtml}</div>
          <p class="card-feedback" aria-live="polite"></p>
        `;
      } else if (p.variant === "evasive") {
        const dodgeDone = state.mugDodges >= 2;
        card.innerHTML = `
          <div class="awk-side-header">
            <div>
              <span class="sku-tag">${p.sku}</span>
              <h2 class="card-title" style="margin-top:6px;">${p.name}</h2>
              <div style="margin-top:8px;"><span class="price-badge">${formatINR(p.price)}</span></div>
            </div>
            <div class="card-art-box">${p.svg}</div>
          </div>
          <p class="card-desc">${p.description}</p>
          <div class="card-tags">${tagsHtml}</div>
          <div class="dodge-stage">
            <button type="button" class="btn btn-accent btn-sm dodge-btn" data-dodge-add="${p.id}">
              ${dodgeDone ? "Okay fine, Add to Bag" : "Add to Bag (Catch Me)"}
            </button>
          </div>
          <p class="card-feedback" aria-live="polite">${
            dodgeDone ? "Button is tired now. Click safely." : "Mildly shy button — stops dodging after 2 tries."
          }</p>
        `;
      } else if (p.variant === "decoy") {
        card.innerHTML = `
          <div class="card-art-box">${p.svg}</div>
          <div class="giant-price">${formatINR(p.price)}</div>
          <span class="sku-tag" style="align-self:flex-start;">${p.sku}</span>
          <h2 class="card-title">${p.name}</h2>
          <p class="card-desc">${p.description}</p>
          <div class="card-tags">${tagsHtml}</div>
          <div class="decoy-btn-pair">
            <button type="button" class="btn btn-dark" data-decoy-later="${p.id}">Maybe Later</button>
            <button type="button" class="btn btn-quiet btn-xs" data-add="${p.id}">Add</button>
          </div>
          <p class="card-feedback" aria-live="polite"></p>
        `;
      } else if (p.variant === "upside") {
        card.innerHTML = `
          <div class="price-row-upside">
            <span class="sku-tag">${p.sku}</span>
            <span class="price-badge upside-price" title="Hover to flip price upright">${formatINR(p.price)}</span>
          </div>
          <span class="tiny-hint">(hover price to read upright)</span>
          <div class="card-art-box">${p.svg}</div>
          <h2 class="card-title">${p.name}</h2>
          <p class="card-desc">${p.description}</p>
          <div class="card-tags">${tagsHtml}</div>
          <button type="button" class="btn ${state.toteArmed ? "btn-accent" : "btn-outline"} btn-sm" data-double-add="${p.id}">
            ${state.toteArmed ? "Click again to actually add!" : "Add to Bag (2 clicks)"}
          </button>
          <p class="card-feedback" aria-live="polite">${
            state.toteArmed ? "Armed. Prove you really want a tiny tote." : ""
          }</p>
        `;
      } else if (p.variant === "checkbox") {
        card.innerHTML = `
          <div class="sideways-layout">
            <div class="vertical-sku">${p.sku} · PAIR</div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <div class="card-art-box">${p.svg}</div>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                <h2 class="card-title">${p.name}</h2>
                <span class="price-badge">${formatINR(p.price)}</span>
              </div>
              <p class="card-desc">${p.description}</p>
              <label class="card-checkbox-label">
                <input type="checkbox" data-sock-check ${state.socksAccepted ? "checked" : ""} />
                <span>I accept that socks come in pairs.</span>
              </label>
              <button type="button" class="btn btn-dark btn-sm" data-sock-add="${p.id}">
                Add Socks to Bag
              </button>
              <p class="card-feedback" aria-live="polite"></p>
            </div>
          </div>
        `;
      } else if (p.variant === "scrambled") {
        card.innerHTML = `
          <div class="card-art-box">${p.svg}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="sku-tag">${p.sku}</span>
            <span class="price-badge">${formatINR(p.price)}</span>
          </div>
          <h2 class="card-title">${p.name}</h2>
          <p class="card-desc">${p.description}</p>
          <div class="card-tags">${tagsHtml}</div>
          <div class="scrambled-btn-stack">
            <button type="button" class="btn btn-quiet btn-xs" data-add="${p.id}">
              Put in Bag (Probably)
            </button>
            <button type="button" class="btn btn-dark btn-sm" data-essay-toggle>
              ${state.essayOpen ? "Hide Essay About Paper" : "Read 400 Words About Paper"}
            </button>
          </div>
          ${
            state.essayOpen
              ? `<div class="paper-essay-box">Paper was invented so stickers could feel slightly temporary. Actually that's only 11 words. You may use the quiet button below.</div>`
              : ""
          }
          <p class="card-feedback" aria-live="polite"></p>
        `;
      }

      bindCardEvents(card, p);
      el.productGrid.appendChild(card);
    }
  }

  function bindCardEvents(card, product) {
    const simpleAdd = card.querySelector("[data-add]");
    if (simpleAdd) {
      simpleAdd.addEventListener("click", () => {
        addToBag(product.id);
        setCardFeedback(card, "Fine, it's in the bag.", true);
      });
    }

    const decoyLater = card.querySelector("[data-decoy-later]");
    if (decoyLater) {
      decoyLater.addEventListener("click", () => {
        setCardFeedback(card, "Added to your conscience instead. Try 'Add'.");
        showToast("Decoy button clicked! Look right next to it.");
      });
    }

    const dodgeBtn = card.querySelector("[data-dodge-add]");
    if (dodgeBtn) {
      dodgeBtn.addEventListener("pointerenter", (ev) => {
        if (ev.pointerType !== "mouse" || state.mugDodges >= 2) return;
        state.mugDodges += 1;
        const shiftX = state.mugDodges === 1 ? 86 : -6;
        const shiftY = state.mugDodges === 1 ? -14 : 6;
        dodgeBtn.style.transform = `translate(${shiftX}px, ${shiftY}px)`;
        if (state.mugDodges >= 2) {
          setTimeout(() => {
            dodgeBtn.style.transform = "translate(0, 0)";
            dodgeBtn.textContent = "Okay fine, Add to Bag";
            setCardFeedback(card, "Caught it. Button surrendered.", true);
          }, 260);
        } else {
          setCardFeedback(card, `Dodge ${state.mugDodges}/2 — almost had it.`);
        }
      });

      dodgeBtn.addEventListener("click", () => {
        addToBag(product.id, "caught fair and square");
        state.mugDodges = 2;
        dodgeBtn.style.transform = "translate(0, 0)";
        dodgeBtn.textContent = "Okay fine, Add to Bag";
        setCardFeedback(card, "Mug secured in bag.", true);
      });
    }

    const doubleAddBtn = card.querySelector("[data-double-add]");
    if (doubleAddBtn) {
      doubleAddBtn.addEventListener("click", () => {
        if (!state.toteArmed) {
          state.toteArmed = true;
          doubleAddBtn.classList.remove("btn-outline");
          doubleAddBtn.classList.add("btn-accent");
          doubleAddBtn.textContent = "Click again to actually add!";
          setCardFeedback(card, "1/2 clicks complete. Commit?");
        } else {
          state.toteArmed = false;
          addToBag(product.id, "double-confirmed");
          doubleAddBtn.classList.remove("btn-accent");
          doubleAddBtn.classList.add("btn-outline");
          doubleAddBtn.textContent = "Add to Bag (2 clicks)";
          setCardFeedback(card, "Committed! Tote added.", true);
        }
      });
    }

    const sockCheck = card.querySelector("[data-sock-check]");
    if (sockCheck) {
      sockCheck.addEventListener("change", () => {
        state.socksAccepted = sockCheck.checked;
        if (sockCheck.checked) {
          setCardFeedback(card, "Thank you for trusting sock math.", true);
        }
      });
    }

    const sockAdd = card.querySelector("[data-sock-add]");
    if (sockAdd) {
      sockAdd.addEventListener("click", () => {
        if (!state.socksAccepted) {
          setCardFeedback(card, "Check the pair-agreement box first!");
          showToast("Socks withheld until you agree they come in pairs.", "accent");
          return;
        }
        addToBag(product.id);
        setCardFeedback(card, "Both socks added as 1 pair.", true);
      });
    }

    const essayToggle = card.querySelector("[data-essay-toggle]");
    if (essayToggle) {
      essayToggle.addEventListener("click", () => {
        state.essayOpen = !state.essayOpen;
        renderCatalog();
      });
    }
  }

  // Render Bag (Part 3)
  function renderBag() {
    const count = getTotalBagCount();
    const { subtotal, rawFee, couponLabel, couponDelta, total } = getBagPricing();

    el.headerBagCount.textContent = String(count);
    el.bagRomanCount.textContent = `(${count === 0 ? "0" : toRoman(count)} · ${count})`;
    el.bubblewrapCheckbox.checked = state.bubbleWrapOptOut;

    const entries = Object.entries(state.bag).filter(([, qty]) => qty > 0);
    if (entries.length === 0) {
      el.bagEmptyState.hidden = false;
      el.bagItemsList.hidden = true;
      el.bagItemsList.innerHTML = "";
      el.openCheckoutBtn.disabled = true;
    } else {
      el.bagEmptyState.hidden = true;
      el.bagItemsList.hidden = false;
      el.openCheckoutBtn.disabled = false;

      el.bagItemsList.innerHTML = "";
      for (const [id, qty] of entries) {
        const p = getProduct(id);
        if (!p) continue;
        const displayName = state.couponCode === "REVERSE" ? reverseText(p.name) : p.name;

        const li = document.createElement("li");
        li.className = "bag-item";
        li.innerHTML = `
          <div class="bag-item-top">
            <p class="bag-item-name">${displayName}</p>
            <span class="bag-item-price">${formatINR(p.price * qty)}</span>
          </div>
          <div class="bag-qty-controls">
            <div class="backwards-stepper" role="group" aria-label="Backwards quantity controls for ${p.name}">
              <button type="button" class="qty-btn qty-btn-plus" data-inc="${p.id}" title="Add 1 (intentionally on the left)">+</button>
              <span class="qty-readout">${qty}</span>
              <button type="button" class="qty-btn qty-btn-minus" data-dec="${p.id}" title="Remove 1 (intentionally on the right)">−</button>
            </div>
            <button type="button" class="drop-item-btn" data-drop="${p.id}">Drop Item</button>
          </div>
          <label class="qty-slider-wrap">
            <span>Fussy dial</span>
            <input type="range" min="1" max="9" value="${Math.min(qty, 9)}" data-slider="${p.id}" aria-label="Quantity slider for ${p.name}" />
            <span>${Math.min(qty, 9)}</span>
          </label>
        `;

        li.querySelector("[data-inc]").addEventListener("click", () => {
          state.bag[p.id] = (state.bag[p.id] || 0) + 1;
          renderBag();
        });
        li.querySelector("[data-dec]").addEventListener("click", () => {
          const next = (state.bag[p.id] || 1) - 1;
          if (next <= 0) {
            delete state.bag[p.id];
          } else {
            state.bag[p.id] = next;
          }
          renderBag();
        });
        li.querySelector("[data-drop]").addEventListener("click", () => {
          delete state.bag[p.id];
          renderBag();
          showToast(`Dropped ${p.name} back onto the shelf.`);
        });
        li.querySelector("[data-slider]").addEventListener("input", (ev) => {
          const val = parseInt(ev.target.value, 10);
          if (Number.isFinite(val) && val >= 1) {
            state.bag[p.id] = val;
            renderBag();
          }
        });

        el.bagItemsList.appendChild(li);
      }
    }

    el.subtotalAmount.textContent = formatINR(subtotal);
    el.feeAmount.textContent = formatINR(rawFee);

    if (couponLabel) {
      el.couponRowSummary.hidden = false;
      el.couponSummaryLabel.textContent = couponLabel;
      el.couponSummaryAmount.textContent = formatINR(couponDelta);
    } else {
      el.couponRowSummary.hidden = true;
    }

    el.bagTotalAmount.textContent = formatINR(total);
  }

  function applyCouponCode() {
    const raw = el.couponInput.value.trim();
    if (!raw) {
      el.couponFeedback.textContent = "You didn't type anything. Bold strategy.";
      el.couponFeedback.classList.remove("is-good");
      return;
    }

    state.couponAttempts += 1;

    // Fussy uppercase gate (concedes politely on lowercase after 3 tries!)
    const upper = raw.toUpperCase();
    if (raw !== upper && state.couponAttempts < 3) {
      el.couponFeedback.textContent = "Too polite. Shout it in ALL CAPS (or beg again).";
      el.couponFeedback.classList.remove("is-good");
      return;
    }

    if (upper === "PLEASE100") {
      state.couponCode = "PLEASE100";
      el.couponFeedback.textContent = "Accepted! 100% fake discount applied.";
      el.couponFeedback.classList.add("is-good");
      showToast("Coupon PLEASE100 applied — total is now ₹0.", "sage");
    } else if (upper === "NOPE10") {
      state.couponCode = "NOPE10";
      el.couponFeedback.textContent = "Applied! Added a ₹10 Inconvenience Fee.";
      el.couponFeedback.classList.remove("is-good");
      showToast("Coupon NOPE10 charged +₹10 for trying.", "accent");
    } else if (upper === "REVERSE") {
      state.couponCode = "REVERSE";
      el.couponFeedback.textContent = "Applied! Item names are now reversed.";
      el.couponFeedback.classList.add("is-good");
      showToast("Titles reversed in your bag.");
    } else if (upper === "STILLFREE") {
      state.couponCode = "STILLFREE";
      el.couponFeedback.textContent = "Applied! Imaginary bubble wrap fee waived.";
      el.couponFeedback.classList.add("is-good");
    } else {
      state.couponCode = null;
      el.couponFeedback.textContent = `Code "${upper}" rejected. Try PLEASE100 or NOPE10.`;
      el.couponFeedback.classList.remove("is-good");
    }

    renderBag();
  }

  // Mobile bag drawer helpers
  function openMobileBag() {
    el.bagPanel.classList.add("is-open");
    el.bagBackdrop.hidden = false;
    el.mobileBagToggle.setAttribute("aria-expanded", "true");
  }

  function closeMobileBag() {
    el.bagPanel.classList.remove("is-open");
    el.bagBackdrop.hidden = true;
    el.mobileBagToggle.setAttribute("aria-expanded", "false");
  }

  // Part 4: 3-Step Checkout Modal Chain & Receipt
  function setCheckoutStep(step) {
    state.checkoutStep = step;

    if (step === 0) {
      el.modalOverlay.hidden = true;
      document.body.style.overflow = "";
      return;
    }

    closeMobileBag();
    el.modalOverlay.hidden = false;
    document.body.style.overflow = "hidden";

    el.modalStepper.hidden = step === 4;
    el.step1.hidden = step !== 1;
    el.step2.hidden = step !== 2;
    el.step3.hidden = step !== 3;
    el.receiptView.hidden = step !== 4;

    // Update dots
    document.querySelectorAll("[data-step-dot]").forEach((dot) => {
      const n = parseInt(dot.dataset.stepDot, 10);
      dot.classList.toggle("is-active", n === step);
      dot.classList.toggle("is-done", n < step);
    });

    if (step === 1) {
      const count = getTotalBagCount();
      el.step1ItemCount.textContent = `${count} item${count === 1 ? "" : "s"}`;
    } else if (step === 2) {
      el.step2Error.textContent = "";
    } else if (step === 3) {
      renderStep3Summary();
    } else if (step === 4) {
      renderReceipt();
    }
  }

  function renderStep3Summary() {
    const { total, subtotal, rawFee, couponDelta } = getBagPricing();
    const pretendGross = Math.max(0, subtotal + rawFee + (couponDelta > 0 ? couponDelta : 0));
    const lines = [];

    for (const [id, qty] of Object.entries(state.bag)) {
      const p = getProduct(id);
      if (!p || qty <= 0) continue;
      lines.push(`
        <div class="step3-line">
          <span>${qty}× ${p.name}</span>
          <span><span class="strikethrough">${formatINR(p.price * qty)}</span> → ₹0</span>
        </div>
      `);
    }

    lines.push(`
      <div class="step3-line">
        <span>Delivery: ${state.deliveryMethod}</span>
        <span>₹0</span>
      </div>
      <div class="step3-line">
        <span>Fake Payment: ${state.paymentMethod}</span>
        <span>₹0</span>
      </div>
      <div class="step3-line">
        <span>Courtesy Waiver (was ${formatINR(pretendGross || total)})</span>
        <span>-${formatINR(pretendGross || total)}</span>
      </div>
      <div class="step3-line step3-line-total">
        <span>GRAND TOTAL</span>
        <span>₹0</span>
      </div>
    `);

    el.step3Summary.innerHTML = lines.join("");
  }

  function generateFakeBarcode() {
    const widths = [3, 1, 2, 4, 1, 2, 3, 1, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 2, 4, 1, 3, 2, 1, 3, 2];
    let x = 8;
    const rects = [];
    for (let i = 0; i < widths.length; i += 1) {
      const w = widths[i];
      if (i % 2 === 0) {
        rects.push(`<rect x="${x}" y="2" width="${w * 2.4}" height="38" fill="#161616" />`);
      }
      x += w * 2.4 + 2.2;
    }
    el.receiptBarcode.innerHTML = rects.join("");
  }

  function renderReceipt() {
    const { subtotal, rawFee, couponDelta } = getBagPricing();
    const originalPretend = Math.max(0, subtotal + rawFee + (couponDelta > 0 ? couponDelta : 0));
    const randomSuffix = String(Math.floor(100 + Math.random() * 900));
    const now = new Date();

    el.receiptOrderMeta.textContent = `ORDER #MLD-000-${randomSuffix}`;
    el.receiptDate.textContent = now.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
    el.receiptDelivery.textContent = state.deliveryMethod;
    el.receiptPayment.textContent = state.paymentMethod;
    el.receiptCoupon.textContent = state.couponCode || "None";
    el.receiptInitials.textContent = state.initials.trim().toUpperCase() || "ANONYMOUS SIGH";

    el.receiptItemsList.innerHTML = Object.entries(state.bag)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const p = getProduct(id);
        if (!p) return "";
        return `
          <li class="receipt-item-row">
            <span>${qty}× ${p.name}</span>
            <span>₹0</span>
          </li>
        `;
      })
      .join("");

    el.receiptOriginalTotal.textContent = formatINR(originalPretend);
    el.receiptWaiverAmount.textContent = `-${formatINR(originalPretend)}`;
    generateFakeBarcode();
  }

  // Full store reset
  function resetEntireStore() {
    state = DEFAULT_STATE();
    el.sortSelect.value = state.sortBy;
    el.searchInput.value = "";
    el.couponInput.value = "";
    el.couponFeedback.textContent = "";
    el.fakeAckCheckbox.checked = false;
    el.fakeInitialsInput.value = "";
    el.step2Error.textContent = "";

    document.querySelector('input[name="delivery"][value="Whenever I Remember"]').checked = true;
    document.querySelector('input[name="payment"][value="Virtual Goodwill"]').checked = true;

    setCheckoutStep(0);
    renderCatalog();
    renderBag();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("Store reset. Fresh mild regret ready.", "sage");
  }

  // Wire global events
  function initEvents() {
    el.sortSelect.addEventListener("change", () => {
      state.sortBy = el.sortSelect.value;
      renderCatalog();
    });

    el.searchInput.addEventListener("input", () => {
      state.search = el.searchInput.value;
      renderCatalog();
    });

    el.filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        state.filterBy = pill.dataset.filter;
        renderCatalog();
      });
    });

    const resetFilters = () => {
      state.sortBy = "least-popular";
      state.filterBy = "all";
      state.search = "";
      el.sortSelect.value = "least-popular";
      el.searchInput.value = "";
      renderCatalog();
      showToast("Filters restored to default confusion.");
    };

    el.resetFiltersBtn.addEventListener("click", resetFilters);
    el.undoEmptyFilterBtn.addEventListener("click", resetFilters);

    // Bag events
    el.mobileBagToggle.addEventListener("click", openMobileBag);
    el.mobileBagClose.addEventListener("click", closeMobileBag);
    el.bagBackdrop.addEventListener("click", closeMobileBag);

    el.quickFillBagBtn.addEventListener("click", () => {
      const shuffled = [...PRODUCTS].sort(() => Math.random() - 0.5).slice(0, 2);
      for (const p of shuffled) {
        state.bag[p.id] = (state.bag[p.id] || 0) + 1;
      }
      renderBag();
      showToast("Added 2 random regrets to your bag.", "sage");
    });

    el.applyCouponBtn.addEventListener("click", applyCouponCode);
    el.couponInput.addEventListener("keydown", (ev) => {
      if (ev.key === "Enter") applyCouponCode();
    });

    el.hintChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        el.couponInput.value = chip.dataset.code;
        el.couponFeedback.textContent = "Code pasted. Now click Beg.";
        el.couponFeedback.classList.remove("is-good");
      });
    });

    el.bubblewrapCheckbox.addEventListener("change", () => {
      state.bubbleWrapOptOut = el.bubblewrapCheckbox.checked;
      renderBag();
    });

    el.openCheckoutBtn.addEventListener("click", () => {
      if (getTotalBagCount() === 0) return;
      setCheckoutStep(1);
    });

    // Modal controls
    el.modalXClose.addEventListener("click", () => {
      setCheckoutStep(0);
      showToast("Checkout closed. Your bag waited patiently.");
    });

    document.querySelectorAll('[data-action="cancel-checkout"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        setCheckoutStep(0);
        showToast("Checkout canceled. Zero rupees spent.");
      });
    });

    document.querySelector('[data-action="to-step-2"]').addEventListener("click", () => {
      const selectedDelivery = document.querySelector('input[name="delivery"]:checked');
      state.deliveryMethod = selectedDelivery ? selectedDelivery.value : "Whenever I Remember";
      setCheckoutStep(2);
    });

    document.querySelector('[data-action="to-step-3"]').addEventListener("click", () => {
      if (!el.fakeAckCheckbox.checked) {
        el.step2Error.textContent = "Please check the fake-store acknowledgement box first.";
        return;
      }
      const selectedPayment = document.querySelector('input[name="payment"]:checked');
      state.paymentMethod = selectedPayment ? selectedPayment.value : "Virtual Goodwill";
      setCheckoutStep(3);
    });

    document.querySelector('[data-action="complete-order"]').addEventListener("click", () => {
      state.initials = el.fakeInitialsInput.value;
      setCheckoutStep(4);
      showToast("₹0 fake order complete!", "sage");
    });

    el.resetStoreBtn.addEventListener("click", resetEntireStore);
    el.closeReceiptOnlyBtn.addEventListener("click", () => {
      setCheckoutStep(0);
      showToast("Receipt tucked away. Reset anytime from the header or checkout.");
    });

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape" && state.checkoutStep > 0) {
        setCheckoutStep(0);
      }
    });
  }

  // Boot
  initEvents();
  renderCatalog();
  renderBag();
})();
