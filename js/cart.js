/**
 * Uncle K Confectionary - Cart & Ordering Manager
 * Manages cart state (localStorage), item customization modal,
 * drawer visibility, quantity updates, and WhatsApp order generator.
 */

import { MENU_ITEMS } from "./menu-data.js";

const CART_STORAGE_KEY = "uncle_k_cart_v1";
const WHATSAPP_PHONE = "2348000000000"; // Uncle K official WhatsApp order line

class CartManager {
  constructor() {
    this.cart = this.loadCart();
    this.activeCustomizingItem = null;
    this.selectedOptions = {};
    this.customizingQuantity = 1;
  }

  loadCart() {
    try {
      const data = localStorage.getItem(CART_STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error("Failed to load cart from storage", e);
      return [];
    }
  }

  saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.cart));
    } catch (e) {
      console.error("Failed to persist cart", e);
    }
    this.renderCartUI();
  }

  getItemById(id) {
    return MENU_ITEMS.find((item) => item.id === id);
  }

  // Format Nigerian Naira currency
  formatPrice(amount) {
    return "₦" + Number(amount).toLocaleString("en-NG");
  }

  // Open customization modal before adding to cart
  openCustomizer(itemId) {
    const item = this.getItemById(itemId);
    if (!item) return;

    this.activeCustomizingItem = item;
    this.customizingQuantity = 1;
    this.selectedOptions = {};

    // Set defaults
    if (item.options) {
      Object.keys(item.options).forEach((optKey) => {
        const list = item.options[optKey];
        if (optKey === "addons") {
          // Addons can be multiple checkboxes, default empty
          this.selectedOptions.addons = [];
        } else {
          // Radio groups: pick the default or first
          const defaultOpt = list.find((o) => o.default) || list[0];
          if (defaultOpt) {
            this.selectedOptions[optKey] = defaultOpt;
          }
        }
      });
    }

    this.renderCustomizerModal();
    const modal = document.getElementById("item-modal");
    if (modal) {
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    }
  }

  closeCustomizer() {
    const modal = document.getElementById("item-modal");
    if (modal) {
      modal.classList.remove("open");
    }
    this.activeCustomizingItem = null;
    document.body.style.overflow = "";
  }

  calculateItemUnitTotal() {
    if (!this.activeCustomizingItem) return 0;
    let total = this.activeCustomizingItem.price;

    Object.keys(this.selectedOptions).forEach((key) => {
      if (key === "addons" && Array.isArray(this.selectedOptions.addons)) {
        this.selectedOptions.addons.forEach((addon) => {
          total += addon.extra || 0;
        });
      } else if (this.selectedOptions[key] && this.selectedOptions[key].extra) {
        total += this.selectedOptions[key].extra;
      }
    });

    return total;
  }

  renderCustomizerModal() {
    const item = this.activeCustomizingItem;
    if (!item) return;

    const modalBody = document.getElementById("item-modal-content");
    if (!modalBody) return;

    const unitPrice = this.calculateItemUnitTotal();
    const totalPrice = unitPrice * this.customizingQuantity;

    let optionsHtml = "";

    if (item.options) {
      Object.keys(item.options).forEach((optKey) => {
        const list = item.options[optKey];
        const title =
          optKey.charAt(0).toUpperCase() + optKey.slice(1).replace("_", " ");

        if (optKey === "addons") {
          // Checkboxes
          optionsHtml += `
            <div class="customizer-group">
              <label class="customizer-label">Optional Add-ons</label>
              <div class="customizer-options-list">
                ${list
                  .map((addon, idx) => {
                    const isChecked = (this.selectedOptions.addons || []).some(
                      (a) => a.label === addon.label
                    );
                    return `
                      <label class="customizer-option-card ${
                        isChecked ? "selected" : ""
                      }">
                        <input type="checkbox" name="addon_${idx}" ${
                      isChecked ? "checked" : ""
                    } onchange="window.cartManager.toggleAddon(${idx})"/>
                        <span class="opt-name">${addon.label}</span>
                        <span class="opt-price">+${this.formatPrice(
                          addon.extra
                        )}</span>
                      </label>
                    `;
                  })
                  .join("")}
              </div>
            </div>
          `;
        } else {
          // Radio selection
          const currentSelected = this.selectedOptions[optKey];
          optionsHtml += `
            <div class="customizer-group">
              <label class="customizer-label">Choose ${title}</label>
              <div class="customizer-options-list">
                ${list
                  .map((opt, idx) => {
                    const isSelected =
                      currentSelected && currentSelected.label === opt.label;
                    return `
                      <label class="customizer-option-card ${
                        isSelected ? "selected" : ""
                      }">
                        <input type="radio" name="opt_${optKey}" value="${idx}" ${
                      isSelected ? "checked" : ""
                    } onchange="window.cartManager.selectOption('${optKey}', ${idx})"/>
                        <span class="opt-name">${opt.label}</span>
                        ${
                          opt.extra > 0
                            ? `<span class="opt-price">+${this.formatPrice(
                                opt.extra
                              )}</span>`
                            : `<span class="opt-included">Included</span>`
                        }
                      </label>
                    `;
                  })
                  .join("")}
              </div>
            </div>
          `;
        }
      });
    }

    modalBody.innerHTML = `
      <div class="customizer-header">
        <div class="customizer-img-wrap">
          <img src="${item.img}" alt="${item.name}" referrerpolicy="no-referrer"/>
          ${
            item.badge
              ? `<span class="customizer-badge">${item.badge}</span>`
              : ""
          }
        </div>
        <div class="customizer-intro">
          <span class="customizer-cat">${item.category.toUpperCase()}</span>
          <h2 class="customizer-title">${item.name}</h2>
          <p class="customizer-desc">${item.desc}</p>
          <div class="customizer-base-price">Base: <strong>${this.formatPrice(
            item.price
          )}</strong></div>
        </div>
      </div>

      <div class="customizer-options">
        ${optionsHtml}
      </div>

      <div class="customizer-footer">
        <div class="customizer-qty-ctrl">
          <button type="button" class="qty-btn" onclick="window.cartManager.changeCustomizerQty(-1)" aria-label="Decrease quantity">−</button>
          <span class="qty-number">${this.customizingQuantity}</span>
          <button type="button" class="qty-btn" onclick="window.cartManager.changeCustomizerQty(1)" aria-label="Increase quantity">+</button>
        </div>
        <button type="button" class="btn btn-primary customizer-submit-btn" onclick="window.cartManager.confirmAddToCart()">
          <span>Add to Cart</span>
          <span class="btn-price-tag">${this.formatPrice(totalPrice)}</span>
        </button>
      </div>
    `;
  }

  selectOption(optKey, index) {
    if (!this.activeCustomizingItem) return;
    const opt = this.activeCustomizingItem.options[optKey][index];
    this.selectedOptions[optKey] = opt;
    this.renderCustomizerModal();
  }

  toggleAddon(index) {
    if (!this.activeCustomizingItem) return;
    const addon = this.activeCustomizingItem.options.addons[index];
    if (!this.selectedOptions.addons) this.selectedOptions.addons = [];

    const existingIdx = this.selectedOptions.addons.findIndex(
      (a) => a.label === addon.label
    );
    if (existingIdx >= 0) {
      this.selectedOptions.addons.splice(existingIdx, 1);
    } else {
      this.selectedOptions.addons.push(addon);
    }
    this.renderCustomizerModal();
  }

  changeCustomizerQty(delta) {
    const next = this.customizingQuantity + delta;
    if (next >= 1 && next <= 20) {
      this.customizingQuantity = next;
      this.renderCustomizerModal();
    }
  }

  confirmAddToCart() {
    const item = this.activeCustomizingItem;
    if (!item) return;

    const unitPrice = this.calculateItemUnitTotal();

    // Create a unique key based on item id and options selected
    const optionsSummary = [];
    Object.keys(this.selectedOptions).forEach((k) => {
      if (k === "addons") {
        if (
          this.selectedOptions.addons &&
          this.selectedOptions.addons.length > 0
        ) {
          optionsSummary.push(
            this.selectedOptions.addons.map((a) => a.label).join(", ")
          );
        }
      } else if (this.selectedOptions[k]) {
        optionsSummary.push(this.selectedOptions[k].label);
      }
    });

    const configSignature = `${item.id}|${optionsSummary.sort().join("|")}`;

    const existingIndex = this.cart.findIndex(
      (cartItem) => cartItem.signature === configSignature
    );

    if (existingIndex >= 0) {
      this.cart[existingIndex].quantity += this.customizingQuantity;
    } else {
      this.cart.push({
        id: item.id,
        name: item.name,
        category: item.category,
        img: item.img,
        unitPrice: unitPrice,
        quantity: this.customizingQuantity,
        options: { ...this.selectedOptions },
        optionsText: optionsSummary.join(" • ") || "Standard",
        signature: configSignature,
      });
    }

    this.saveCart();
    this.closeCustomizer();
    this.showToast(`✓ Added ${this.customizingQuantity}x ${item.name} to cart!`);
    this.openDrawer();
  }

  // Quick add without opening customizer (uses default choices)
  quickAddToCart(itemId) {
    const item = this.getItemById(itemId);
    if (!item) return;

    // If item has options, open the customizer so they can choose
    if (item.options && Object.keys(item.options).length > 0) {
      this.openCustomizer(itemId);
      return;
    }

    const configSignature = `${item.id}|standard`;
    const existingIndex = this.cart.findIndex(
      (ci) => ci.signature === configSignature
    );

    if (existingIndex >= 0) {
      this.cart[existingIndex].quantity += 1;
    } else {
      this.cart.push({
        id: item.id,
        name: item.name,
        category: item.category,
        img: item.img,
        unitPrice: item.price,
        quantity: 1,
        options: {},
        optionsText: "Standard",
        signature: configSignature,
      });
    }

    this.saveCart();
    this.showToast(`✓ Added ${item.name} to cart!`);
    this.openDrawer();
  }

  updateQuantity(signature, delta) {
    const itemIndex = this.cart.findIndex((ci) => ci.signature === signature);
    if (itemIndex < 0) return;

    const nextQty = this.cart[itemIndex].quantity + delta;
    if (nextQty <= 0) {
      this.cart.splice(itemIndex, 1);
    } else {
      this.cart[itemIndex].quantity = nextQty;
    }
    this.saveCart();
  }

  removeItem(signature) {
    this.cart = this.cart.filter((ci) => ci.signature !== signature);
    this.saveCart();
  }

  clearCart() {
    this.cart = [];
    this.saveCart();
  }

  getTotalCount() {
    return this.cart.reduce((sum, item) => sum + item.quantity, 0);
  }

  getSubtotal() {
    return this.cart.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
  }

  openDrawer() {
    if (typeof closeMobile === "function") {
      closeMobile();
    }
    const drawer = document.getElementById("cart-drawer");
    const overlay = document.getElementById("cart-overlay");
    if (drawer && overlay) {
      drawer.classList.add("open");
      overlay.classList.add("open");
      document.body.style.overflow = "hidden";
    }
  }

  closeDrawer() {
    const drawer = document.getElementById("cart-drawer");
    const overlay = document.getElementById("cart-overlay");
    if (drawer && overlay) {
      drawer.classList.remove("open");
      overlay.classList.remove("open");
    }
    document.body.style.overflow = "";
  }

  showToast(message) {
    let toast = document.getElementById("order-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "order-toast";
      toast.className = "order-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("visible");
    setTimeout(() => {
      toast.classList.remove("visible");
    }, 2800);
  }

  renderCartUI() {
    const totalCount = this.getTotalCount();
    const subtotal = this.getSubtotal();

    // 1. Update Floating Cart Trigger & Header Badges
    const badgeElements = document.querySelectorAll(".cart-count-badge");
    badgeElements.forEach((badge) => {
      badge.textContent = totalCount;
      if (totalCount > 0) {
        badge.classList.remove("hidden");
      } else {
        badge.classList.add("hidden");
      }
    });

    const floatingBtn = document.getElementById("floating-cart-btn");
    if (floatingBtn) {
      if (totalCount > 0) {
        floatingBtn.classList.add("active");
      } else {
        floatingBtn.classList.remove("active");
      }
      const floatingTotal = floatingBtn.querySelector(".floating-cart-total");
      if (floatingTotal) {
        floatingTotal.textContent = this.formatPrice(subtotal);
      }
    }

    // 2. Render Cart Drawer Content
    const drawerItemsContainer = document.getElementById("cart-drawer-items");
    const drawerFooter = document.getElementById("cart-drawer-footer");
    const emptyState = document.getElementById("cart-drawer-empty");

    if (!drawerItemsContainer) return;

    if (this.cart.length === 0) {
      if (emptyState) emptyState.style.display = "flex";
      drawerItemsContainer.innerHTML = "";
      if (drawerFooter) drawerFooter.style.display = "none";
      return;
    }

    if (emptyState) emptyState.style.display = "none";
    if (drawerFooter) drawerFooter.style.display = "block";

    drawerItemsContainer.innerHTML = this.cart
      .map((item) => {
        const lineTotal = item.unitPrice * item.quantity;
        return `
          <div class="cart-item-card">
            <img src="${item.img}" alt="${item.name}" class="cart-item-thumb" referrerpolicy="no-referrer"/>
            <div class="cart-item-details">
              <div class="cart-item-top">
                <h4 class="cart-item-title">${item.name}</h4>
                <button type="button" class="cart-item-remove" onclick="window.cartManager.removeItem('${item.signature}')" aria-label="Remove item">✕</button>
              </div>
              <div class="cart-item-options">${item.optionsText}</div>
              <div class="cart-item-bottom">
                <div class="cart-item-price">${this.formatPrice(lineTotal)} <span class="cart-unit-rate">(${this.formatPrice(item.unitPrice)} each)</span></div>
                <div class="cart-qty-pill">
                  <button type="button" class="cart-qty-btn" onclick="window.cartManager.updateQuantity('${item.signature}', -1)" aria-label="Decrease quantity">−</button>
                  <span class="cart-qty-val">${item.quantity}</span>
                  <button type="button" class="cart-qty-btn" onclick="window.cartManager.updateQuantity('${item.signature}', 1)" aria-label="Increase quantity">+</button>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    // Update Totals
    const subtotalEl = document.getElementById("cart-subtotal-val");
    const grandTotalEl = document.getElementById("cart-grandtotal-val");
    if (subtotalEl) subtotalEl.textContent = this.formatPrice(subtotal);
    if (grandTotalEl) grandTotalEl.textContent = this.formatPrice(subtotal);
  }

  // Generate WhatsApp Direct Order
  dispatchWhatsAppOrder() {
    if (this.cart.length === 0) {
      alert("Your cart is empty! Please add some delicious treats first.");
      return;
    }

    const nameInput = document.getElementById("order-cust-name");
    const phoneInput = document.getElementById("order-cust-phone");
    const addressInput = document.getElementById("order-cust-address");
    const notesInput = document.getElementById("order-cust-notes");
    const deliveryMethod =
      document.querySelector('input[name="delivery_type"]:checked')?.value ||
      "Delivery";

    const name = nameInput?.value.trim() || "Customer";
    const phone = phoneInput?.value.trim() || "Not specified";
    const address = addressInput?.value.trim() || "Store Pickup";
    const notes = notesInput?.value.trim() || "";

    const subtotal = this.getSubtotal();

    let text = `👋 *NEW ORDER - UNCLE K CONFECTIONARY*\n`;
    text += `━━━━━━━━━━━━━━━━━━━━━\n`;
    text += `👤 *Customer:* ${name}\n`;
    text += `📞 *Phone:* ${phone}\n`;
    text += `📍 *Type:* ${deliveryMethod}\n`;
    if (deliveryMethod === "Delivery") {
      text += `🏠 *Address:* ${address}\n`;
    }
    text += `━━━━━━━━━━━━━━━━━━━━━\n`;
    text += `🛒 *ORDER ITEMS:*\n\n`;

    this.cart.forEach((item, idx) => {
      const lineTotal = item.unitPrice * item.quantity;
      text += `${idx + 1}. *${item.name}* (x${item.quantity})\n`;
      if (item.optionsText && item.optionsText !== "Standard") {
        text += `   ↳ _${item.optionsText}_\n`;
      }
      text += `   ↳ Price: ${this.formatPrice(lineTotal)}\n\n`;
    });

    text += `━━━━━━━━━━━━━━━━━━━━━\n`;
    text += `💰 *TOTAL ESTIMATE: ${this.formatPrice(subtotal)}*\n`;
    if (notes) {
      text += `📝 *Notes:* ${notes}\n`;
    }
    text += `━━━━━━━━━━━━━━━━━━━━━\n`;
    text += `Please confirm my order and send payment instructions!`;

    const encoded = encodeURIComponent(text);
    const waUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;

    window.open(waUrl, "_blank");
  }
}

export const cartManager = new CartManager();
window.cartManager = cartManager;

// Global Escape key listener to close cart drawer or customizer modal
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const modal = document.getElementById("item-modal");
    if (modal && modal.classList.contains("open")) {
      cartManager.closeCustomizer();
      return;
    }
    const drawer = document.getElementById("cart-drawer");
    if (drawer && drawer.classList.contains("open")) {
      cartManager.closeDrawer();
    }
  }
});

