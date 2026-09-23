import { MENU_ITEMS } from "./menu-data.js";
import { cartManager } from "./cart.js";

// Make cartManager globally available for inline onclick handlers
window.cartManager = cartManager;

// ─── DYNAMIC MENU RENDERING & QUICK ORDER ───
export function renderMenuItems() {
  const sections = {
    fastfood: document.querySelector('.menu-section[data-cat="fastfood"] .menu-grid'),
    desserts: document.querySelector('.menu-section[data-cat="desserts"] .menu-grid'),
    drinks: document.querySelector('.menu-section[data-cat="drinks"] .menu-grid')
  };

  if (!sections.fastfood) return;

  // Group items by category
  const categorized = {
    fastfood: [],
    desserts: [],
    drinks: []
  };

  MENU_ITEMS.forEach((item) => {
    if (categorized[item.category]) {
      categorized[item.category].push(item);
    }
  });

  Object.keys(categorized).forEach((catKey) => {
    const container = sections[catKey];
    if (!container) return;

    container.innerHTML = categorized[catKey]
      .map((item) => {
        return `
        <div class="menu-card" id="menu-card-${item.id}">
          <div class="menu-card-img" onclick="window.cartManager.openCustomizer('${item.id}')" style="cursor: pointer;">
            <img
              src="${item.img}"
              alt="${item.name}"
              loading="lazy"
              referrerpolicy="no-referrer"
            />
            ${item.badge ? `<span class="menu-item-badge">${item.badge}</span>` : ""}
          </div>
          <div class="menu-card-body">
            <h3 class="menu-card-name" onclick="window.cartManager.openCustomizer('${item.id}')" style="cursor: pointer;">${item.name}</h3>
            <p class="menu-card-desc">
              ${item.desc}
            </p>
            <div class="menu-card-footer">
              <span class="menu-price">${item.priceDisplay}</span>
              <button
                class="menu-order-btn"
                onclick="window.cartManager.openCustomizer('${item.id}')"
                aria-label="Customize and order ${item.name}"
              >
                + Order Now
              </button>
            </div>
          </div>
        </div>
      `;
      })
      .join("");
  });
}

// Bestsellers quick buttons
export function enhanceBestsellers() {
  const bestGrid = document.querySelector(".best-grid");
  if (!bestGrid) return;

  // Best seller mapping to item ids with updated prices
  const bestSellersList = [
    { id: "shawarma", badge: "🔥 #1 Best Seller", name: "Shawarma Double Sausage", price: "₦3,000", img: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500&q=80" },
    { id: "burgers", badge: "🔥 Top Pick", name: "Burger", price: "₦5,000", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80" },
    { id: "chicken-chips", badge: "🍗 Customer Fave", name: "Crispy Chicken & Chips", price: "₦5,500", img: "/src/assets/images/crispy_chicken_chips_1789881396797.jpg" },
    { id: "stir-fried-noodles", badge: "🍜 Chef's Choice", name: "Stir-Fried Noodles with Chicken", price: "₦5,500", img: "/src/assets/images/stir_fried_noodles_1789881459492.jpg" },
    { id: "smoothies", badge: "🌴 Tropical Fave", name: "Smoothie", price: "₦3,500", img: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500&q=80" },
    { id: "ice-cream", badge: "🍦 Sweet Treat", name: "Ice Cream", price: "₦1,000", img: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=500&q=80" }
  ];

  bestGrid.innerHTML = bestSellersList.map((item) => `
    <div class="best-card fade-up">
      <div class="best-card-img" onclick="window.cartManager.openCustomizer('${item.id}')" style="cursor: pointer;">
        <img
          src="${item.img}"
          alt="${item.name}"
          loading="lazy"
          referrerpolicy="no-referrer"
        />
      </div>
      <div class="best-card-body">
        <span class="best-badge">${item.badge}</span>
        <p class="best-name" onclick="window.cartManager.openCustomizer('${item.id}')" style="cursor: pointer;">${item.name}</p>
        <div class="best-card-footer" style="display: flex; align-items: center; justify-content: space-between; margin-top: 10px;">
          <p class="best-price" style="margin: 0;">${item.price}</p>
          <button
            type="button"
            class="best-order-btn"
            onclick="window.cartManager.openCustomizer('${item.id}')"
            aria-label="Order ${item.name}"
            style="background: var(--orange); color: var(--white); border: none; border-radius: 50px; padding: 6px 14px; font-size: 12px; font-weight: 700; cursor: pointer; transition: var(--transition);"
          >
            + Order
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

// ─── SEARCH & FILTER ENHANCEMENT ───
export function initMenuSearch() {
  const searchInput = document.getElementById("menu-search-input");
  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase().trim();
    const cards = document.querySelectorAll(".menu-card");

    cards.forEach((card) => {
      const title = card.querySelector(".menu-card-name")?.textContent.toLowerCase() || "";
      const desc = card.querySelector(".menu-card-desc")?.textContent.toLowerCase() || "";
      if (title.includes(query) || desc.includes(query)) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });

    // Check if sections have visible cards
    document.querySelectorAll(".menu-section").forEach((sec) => {
      const visible = sec.querySelectorAll('.menu-card:not([style*="display: none"])');
      const noMatchMsg = sec.querySelector(".no-match-msg");
      if (visible.length === 0) {
        if (!noMatchMsg) {
          const p = document.createElement("p");
          p.className = "no-match-msg";
          p.style.cssText = "color: var(--text-muted); font-size: 14px; margin-top: 16px;";
          p.textContent = "No items matched your search in this category.";
          sec.querySelector(".menu-grid")?.appendChild(p);
        }
      } else if (noMatchMsg) {
        noMatchMsg.remove();
      }
    });
  });
}

// Initialize when loaded
document.addEventListener("DOMContentLoaded", () => {
  renderMenuItems();
  enhanceBestsellers();
  initMenuSearch();
  cartManager.renderCartUI();
});
