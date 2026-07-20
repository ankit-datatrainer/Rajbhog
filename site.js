/* ==========================================================================
   Rajbhog — shared site behaviour
   Mobile nav drawer, persistent cart, size selectors, toast, filter/sort.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------- Cart (persisted across pages) ---------------- */
  const CART_KEY = "rajbhog_cart";

  function readCart() {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      return [];
    }
  }

  function writeCart(cart) {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* storage unavailable (private mode) — cart stays in-memory for this page */
    }
    paintCount(cart);
  }

  function cartCount(cart) {
    return cart.reduce((n, item) => n + item.qty, 0);
  }

  function paintCount(cart) {
    const n = cartCount(cart || readCart());
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = n;
      el.classList.toggle("hidden", n === 0);
    });
  }

  function addToCart(name, price, size) {
    const cart = readCart();
    const key = name + "|" + (size || "");
    const existing = cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ key, name, price, size: size || "", qty: 1 });
    }
    writeCart(cart);
    toast(`${name}${size ? " (" + size + ")" : ""} added to cart`);
  }

  /* ---------------- Toast ---------------- */
  let toastTimer;
  function toast(message) {
    let el = document.getElementById("rb-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "rb-toast";
      el.className =
        "fixed left-1/2 bottom-6 z-[100] -translate-x-1/2 translate-y-24 opacity-0 " +
        "bg-primary text-pure-white px-5 py-3 rounded-xl shadow-lg text-label-md " +
        "transition-all duration-300 pointer-events-none max-w-[90vw] text-center";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = message;
    requestAnimationFrame(() => {
      el.classList.remove("translate-y-24", "opacity-0");
    });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add("translate-y-24", "opacity-0");
    }, 2400);
  }

  /* ---------------- Mobile nav drawer ---------------- */
  function initMobileNav() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const drawer = document.querySelector("[data-nav-drawer]");
    const backdrop = document.querySelector("[data-nav-backdrop]");
    if (!toggle || !drawer) return;

    const setOpen = (open) => {
      drawer.classList.toggle("translate-x-full", !open);
      if (backdrop) {
        backdrop.classList.toggle("opacity-0", !open);
        backdrop.classList.toggle("pointer-events-none", !open);
      }
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("overflow-hidden", open);
    };

    toggle.addEventListener("click", () =>
      setOpen(drawer.classList.contains("translate-x-full"))
    );
    backdrop && backdrop.addEventListener("click", () => setOpen(false));
    drawer.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => setOpen(false))
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setOpen(false);
    });
    // Reset when resizing up to desktop so the drawer never sticks open.
    // Keyed off the toggle's own visibility, since pages hide it at
    // different breakpoints (md on most, lg on gift-hampers).
    window.addEventListener("resize", () => {
      if (toggle.offsetParent === null) setOpen(false);
    });
  }

  /* ---------------- Size selector pills ---------------- */
  function initSizePickers() {
    document.querySelectorAll("[data-sizes]").forEach((group) => {
      group.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-size]");
        if (!btn) return;
        group.querySelectorAll("[data-size]").forEach((b) => {
          const on = b === btn;
          b.classList.toggle("border-primary", on);
          b.classList.toggle("text-primary", on);
          b.classList.toggle("bg-surface-cream", on);
          b.classList.toggle("border-outline-variant", !on);
          b.classList.toggle("text-on-surface-variant", !on);
          b.setAttribute("aria-pressed", String(on));
        });
        const card = group.closest("[data-product]");
        if (card && btn.dataset.price) card.dataset.price = btn.dataset.price;
        const priceEl = card && card.querySelector("[data-price-label]");
        if (priceEl && btn.dataset.price) priceEl.textContent = `₹${btn.dataset.price}/-`;
      });
    });
  }

  /* ---------------- Add to cart buttons ---------------- */
  function initAddButtons() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-add]");
      if (!btn) return;
      const card = btn.closest("[data-product]");
      if (!card) return;
      const active = card.querySelector('[data-size][aria-pressed="true"]');
      addToCart(
        card.dataset.product,
        Number(card.dataset.price || 0),
        active ? active.dataset.size : ""
      );
    });
  }

  /* ---------------- Category filter + sort (shop pages) ---------------- */
  function initFilters() {
    const grid = document.querySelector("[data-grid]");
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll("[data-product]"));
    const empty = document.querySelector("[data-empty]");
    const countEl = document.querySelector("[data-result-count]");
    let category = "all";

    function apply() {
      let shown = 0;
      cards.forEach((card) => {
        const match = category === "all" || card.dataset.category === category;
        card.classList.toggle("hidden", !match);
        if (match) shown++;
      });
      if (empty) empty.classList.toggle("hidden", shown > 0);
      if (countEl) countEl.textContent = `${shown} item${shown === 1 ? "" : "s"}`;
    }

    document.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        category = btn.dataset.filter;
        document.querySelectorAll("[data-filter]").forEach((b) => {
          const on = b === btn;
          b.classList.toggle("bg-primary", on);
          b.classList.toggle("text-pure-white", on);
          b.classList.toggle("border-primary", on);
          b.classList.toggle("bg-pure-white", !on);
          b.classList.toggle("text-on-surface-variant", !on);
          b.classList.toggle("border-outline-variant", !on);
          b.setAttribute("aria-pressed", String(on));
        });
        apply();
      });
    });

    const sort = document.querySelector("[data-sort]");
    if (sort) {
      sort.addEventListener("change", () => {
        const v = sort.value;
        const sorted = cards.slice().sort((a, b) => {
          if (v === "price-low") return a.dataset.price - b.dataset.price;
          if (v === "price-high") return b.dataset.price - a.dataset.price;
          if (v === "name") return a.dataset.product.localeCompare(b.dataset.product);
          return 0;
        });
        sorted.forEach((card) => grid.appendChild(card));
      });
    }

    apply();
  }

  /* ---------------- Load more ---------------- */
  function initLoadMore() {
    const btn = document.querySelector("[data-load-more]");
    if (!btn) return;
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-hidden-batch]").forEach((el) => {
        el.classList.remove("hidden", "md:hidden");
        el.removeAttribute("data-hidden-batch");
      });
      btn.remove();
    });
  }

  /* ---------------- Newsletter ---------------- */
  function initNewsletter() {
    document.querySelectorAll("[data-newsletter]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = form.querySelector("input[type=email]");
        if (input && input.value.trim()) {
          toast("Thanks for subscribing!");
          input.value = "";
        }
      });
    });
  }

  /* ---------------- Boot ---------------- */
  document.addEventListener("DOMContentLoaded", () => {
    paintCount();
    initMobileNav();
    initSizePickers();
    initAddButtons();
    initFilters();
    initLoadMore();
    initNewsletter();
  });
})();
