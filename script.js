/* ==========================================================================
   FOODIE — INTERACTIVE CLIENT-SIDE SCRIPT (script.js)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const categoryButtons = document.querySelectorAll(".category-card");
  const restaurantCards = document.querySelectorAll(".restaurant-card");
  const restaurantStatus = document.getElementById("restaurant-filter-status");
  const resetRestaurantsBtn = document.getElementById("reset-restaurants-btn");
  const heroSearchForm = document.getElementById("hero-search-form");
  const heroCategorySelect = document.getElementById("hero-category");
  const deliveryLocationInput = document.getElementById("delivery-location");

  const menuGrid = document.getElementById("menu-grid");
  const menuCards = Array.from(document.querySelectorAll(".menu-card"));
  const dietCheckboxes = document.querySelectorAll('input[name="diet"]');
  const cuisineCheckboxes = document.querySelectorAll('input[name="cuisine"]');
  const sortRadios = document.querySelectorAll('input[name="sort"]');
  const resetFiltersBtn = document.getElementById("reset-filters-btn");

  const cartToggleBtn = document.getElementById("cart-toggle-btn");
  const cartDrawer = document.getElementById("cart-drawer");
  const closeCartBtn = document.getElementById("close-cart-btn");
  const cartItemsContainer = document.getElementById("cart-items-container");
  const cartCountEl = document.getElementById("cart-count");
  const cartTotalEl = document.getElementById("cart-total");
  const proceedCheckoutBtn = document.getElementById("proceed-checkout-btn");
  const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");

  const couponButtons = document.querySelectorAll(".coupon-btn");
  const quickOrderForm = document.getElementById("quick-order-form");
  const dishSelect = document.getElementById("dish-select");
  const orderConfirmation = document.getElementById("order-confirmation");
  const toastBanner = document.getElementById("toast-banner");

  let cart = [];
  let toastTimeout;

  function showToast(message) {
    if (!toastBanner) return;
    toastBanner.textContent = message;
    toastBanner.hidden = false;
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastBanner.hidden = true;
    }, 3000);
  }

  function filterRestaurants(selectedCategory, locationText = "") {
    let visibleCount = 0;

    restaurantCards.forEach((card) => {
      const cardCategories = card.dataset.category || "";
      const matches =
        selectedCategory === "all" || cardCategories.includes(selectedCategory);
      card.style.display = matches ? "" : "none";
      if (matches) visibleCount++;
    });

    categoryButtons.forEach((btn) => {
      btn.classList.toggle(
        "active",
        btn.dataset.categoryFilter === selectedCategory
      );
    });

    if (restaurantStatus) {
      const locationSuffix = locationText ? ` near "${locationText}"` : "";
      const categoryLabel =
        selectedCategory === "all"
          ? "all cuisines"
          : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1);
      restaurantStatus.textContent = `Showing ${visibleCount} restaurant(s) for ${categoryLabel}${locationSuffix}`;
    }
  }

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.categoryFilter || "all";
      filterRestaurants(category);
      document.getElementById("restaurants")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  if (resetRestaurantsBtn) {
    resetRestaurantsBtn.addEventListener("click", () => {
      filterRestaurants("all");
    });
  }

  if (heroSearchForm) {
    heroSearchForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const selectedCategory = heroCategorySelect?.value || "all";
      const locationValue = deliveryLocationInput?.value.trim() || "";
      filterRestaurants(selectedCategory, locationValue);
      document.getElementById("restaurants")?.scrollIntoView({ behavior: "smooth" });
      if (locationValue) {
        showToast(`Delivering to ${locationValue} — showing matching kitchens!`);
      }
    });
  }

  function updateMenuDisplay() {
    const selectedDiets = Array.from(dietCheckboxes)
      .filter((cb) => cb.checked)
      .map((cb) => cb.value);

    const selectedCuisines = Array.from(cuisineCheckboxes)
      .filter((cb) => cb.checked)
      .map((cb) => cb.value);

    const sortBy =
      Array.from(sortRadios).find((radio) => radio.checked)?.value || "popular";

    const filteredCards = menuCards.filter((card) => {
      const cardCuisine = card.dataset.cuisine || "";
      const cardTags = (card.dataset.tags || "").split(" ");

      const cuisineMatch =
        selectedCuisines.length === 0 || selectedCuisines.includes(cardCuisine);

      const dietMatch =
        selectedDiets.length === 0 ||
        selectedDiets.every((diet) => cardTags.includes(diet));

      return cuisineMatch && dietMatch;
    });

    filteredCards.sort((a, b) => {
      if (sortBy === "rating") {
        return parseFloat(b.dataset.rating) - parseFloat(a.dataset.rating);
      }
      if (sortBy === "price-low") {
        return parseFloat(a.dataset.price) - parseFloat(b.dataset.price);
      }
      return 0;
    });

    menuCards.forEach((card) => {
      card.style.display = "none";
    });

    filteredCards.forEach((card) => {
      card.style.display = "";
      menuGrid?.appendChild(card);
    });
  }

  dietCheckboxes.forEach((cb) => cb.addEventListener("change", updateMenuDisplay));
  cuisineCheckboxes.forEach((cb) => cb.addEventListener("change", updateMenuDisplay));
  sortRadios.forEach((radio) => radio.addEventListener("change", updateMenuDisplay));

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener("click", () => {
      dietCheckboxes.forEach((cb) => {
        cb.checked = cb.value === "veg";
      });
      cuisineCheckboxes.forEach((cb) => {
        cb.checked = true;
      });
      sortRadios.forEach((radio) => {
        radio.checked = radio.value === "popular";
      });
      updateMenuDisplay();
      showToast("Menu filters reset to default.");
    });
  }

  function renderCart() {
    const totalItems = cart.reduce((sum, entry) => sum + entry.qty, 0);
    const totalPrice = cart.reduce((sum, entry) => sum + entry.price * entry.qty, 0);

    if (cartCountEl) cartCountEl.textContent = String(totalItems);
    if (cartTotalEl) cartTotalEl.textContent = `₹${totalPrice}`;

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML =
        '<p class="empty-cart-msg">Your cart is empty. Add delicious dishes from the menu!</p>';
      return;
    }

    cartItemsContainer.innerHTML = cart
      .map(
        (entry, index) => `
        <div class="cart-item-row">
          <div class="cart-item-info">
            <strong>${entry.name} × ${entry.qty}</strong>
            <span>₹${entry.price} each • Subtotal: ₹${entry.price * entry.qty}</span>
          </div>
          <button type="button" class="remove-item-btn" data-remove-index="${index}">Remove</button>
        </div>
      `
      )
      .join("");

    cartItemsContainer.querySelectorAll(".remove-item-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.removeIndex);
        cart.splice(idx, 1);
        renderCart();
      });
    });
  }

  addToCartButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.item || "Menu Item";
      const price = Number(btn.dataset.price) || 0;

      const existing = cart.find((entry) => entry.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      renderCart();
      showToast(`Added "${name}" to your cart!`);
    });
  });

  if (cartToggleBtn && cartDrawer) {
    cartToggleBtn.addEventListener("click", () => {
      cartDrawer.hidden = false;
    });
  }

  if (closeCartBtn && cartDrawer) {
    closeCartBtn.addEventListener("click", () => {
      cartDrawer.hidden = true;
    });
  }

  if (cartDrawer) {
    cartDrawer.addEventListener("click", (event) => {
      if (event.target === cartDrawer) {
        cartDrawer.hidden = true;
      }
    });
  }

  if (proceedCheckoutBtn && cartDrawer) {
    proceedCheckoutBtn.addEventListener("click", () => {
      cartDrawer.hidden = true;
      if (cart.length > 0 && dishSelect) {
        const firstDish = cart[0].name;
        const matchingOption = Array.from(dishSelect.options).find(
          (opt) => opt.value === firstDish
        );
        if (matchingOption) {
          dishSelect.value = firstDish;
        }
      }
      document.getElementById("order-form")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  couponButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const code = btn.dataset.code || "";
      if (navigator.clipboard) {
        navigator.clipboard.writeText(code).catch(() => {});
      }
      showToast(`Promo code "${code}" copied to clipboard!`);
    });
  });

  if (quickOrderForm) {
    quickOrderForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const customerName =
        document.getElementById("full-name")?.value.trim() || "Foodie Customer";
      const chosenDish = dishSelect?.value || "your selected meal";

      if (orderConfirmation) {
        orderConfirmation.hidden = false;
        orderConfirmation.textContent = `Thank you, ${customerName}! Your order for "${chosenDish}" has been received and will arrive within 30 minutes.`;
      }

      showToast("Order confirmed! Preparing your fresh meal.");
      quickOrderForm.reset();
    });
  }
});