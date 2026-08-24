/**
 * FreshCart - Shared JavaScript Application Logic
 * Supports standalone static hosting on GitHub Pages and local environments.
 */

// Initial Sample Cart State
const DEFAULT_CART = [
  {
    id: 'avocado',
    name: 'Organic Hass Avocados',
    price: 1.50,
    qty: 4,
    unit: 'Large size',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzpEhXmESngHM8KZrivJifI6kEHsZVV0DyjpAwjrS18gPckuPqPr5GcBNg88ppD7YLFRi3rhxK008eJAU23wi2FTti_P2CqsSevuL6QvBaPlNdCeaJGR02ftRlf7HHa3an6A29sA0orGTvSaYmCoRSglPXMpI67xiKX5BSqrxWWEPw7Oj6RXeyynx6NAxNea9kYGOY5elPyb3PpOsEognWGEU0t1NKaKpqkZ0qO0WFdKiM_ohJZpo7RQ'
  },
  {
    id: 'sourdough',
    name: 'Artisan Sourdough Loaf',
    price: 5.50,
    qty: 1,
    unit: '1 Loaf',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAC9dpbHHMDKLGaO62ZW6J9MuQFIHcpH_oWHq9Cclhb-qFBZ7rt7b1uFGL7fuwTs-MP-TsInt4waIfOncbZwxqVN8bo4lQkW7buFbp6upwNm1reKKszAMC-2WKjU6ifZsYbXNaoLlhBylRmIBg2_UuSiB1wgQz9BYMfWn9s1c4rQeouOKPLRBmSomvqsRXfYqnYaIrAhirg6wZ9QQ1X1O6TB1f5ZFjj0oXSxDA00P2vbvkTE8cNkbv8cA'
  },
  {
    id: 'tomatoes',
    name: 'Sweet Cherry Tomatoes',
    price: 3.99,
    qty: 2,
    unit: '1 Pint',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDemZvqEOE_Mu2CAnmJpEUBIqkiLkw2-eqM5yV551QwdkY3_c9AW11bc9AiXYrcEi7ITzJP8WCrNGs2o1qnvqdYQ2GhI2m-oMiI6sMJ9LnP-FwmAXtOO5IiFVPQoVNRyQ5UeN9ex4ktVZ8iN4oXy9SrVXbuJ_jCQPXUE7J5jP8vJAbmOlYzbEuxc9vUEYr0ZjJjpDLrSdM9kGRNadQHYvzi7aqScKxD2q5IjbH4Gv0lj79iLiPGqnlSYA'
  }
];

// Product catalog metadata
const PRODUCTS = {
  'bananas': {
    id: 'bananas',
    name: 'Organic Fair Trade Bananas',
    price: 2.39,
    unit: '1 lb bunch',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDpkdMyjsLo3aNWICp1H9nnyFF6qqty_yS2MATOimIg50bNg-AGibTwl-ng5n81rHjHW7tjVIAnPgsTWMRtWuBghnIRIe72hkRcSUZGtBQd5Ypxrm7CbQNWGJOLkmqHyuqbqy_963vTIACKvSA-eEo3Zq-m7e2_1dPDJC-xUSrwLvincNFeHFmGBfWVcUnH0H0Ejg6bn-v_gK3Z91yvs3B-kmFxy6G-4HwmEHgDGGzvk0-D_tme8xxmA'
  },
  'eggs': {
    id: 'eggs',
    name: 'Pasture-Raised Brown Eggs',
    price: 5.49,
    unit: '1 Dozen',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDMuQS7e_xCxdAC7_tuDoovHlCDZP9KvgCKOH3AKU3A7a0GGfSwFOZoDf3p1AfrTKTDMvRLO2BHFtXcc92M-YaShtFyTmmTL4-ltJmpS-uZNOx51mdSsu25MFbl8SLsu-7O6hvL3VC7udltbUmC9vYe6yiRx1bhadF4-yVCkj2BLk3gUGghwVp7JZxdekGI1HTVe_gCu5tM7lqNZ0lHJpkj8oslN_z9QXKYEnoNwecO5I5t2ntzfF6cgA'
  },
  'asparagus': {
    id: 'asparagus',
    name: 'Fresh Spring Asparagus',
    price: 3.99,
    unit: '1 Bunch (Approx. 1 lb)',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8tQcu21o2XfCarr994o0HJaP1oOhEQ5lzIFCCjBD01K6eTgcPzdhJe9pk9Mh4uIaMuqt7x-1PJh7Cfl7WPIqmDFpEhPxuREaCe51mFhxXayoxMoz0pTd4Rq3bVzf6nfbJyZsa7kHB7V8fn18WHh5wiamiKoRn9NeCuL6-04gZvK8lnf5f2zNPfJNYrFlUzxcxr_sY-RDHZ-omRnRG7L7fBE9sCJf3od3Egba66Pq7BFQCFgMI-6qsSA'
  },
  'strawberries': {
    id: 'strawberries',
    name: 'Organic Strawberries',
    price: 4.99,
    unit: '1 lb pkg',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6h5lxPjT_EDFtX-AKtkSmK2BvaGGI6Q6FtN516Db7NzksQ6EGrBI-wAtNEwhgR53iZCkV88a4ttjUxsDzInMwaFVl4w8N_D8lcy7az_ewIGrsV66YpKULMrgOndbFckRAz0u8R-bCSHkBLmNM5YsGV7TjyWc2WXy8W3lXBACdo-UJkFLllwnD-q2ZBru9QVyeqhFR45b4osyEpygPYrHDmhTibinFmw_yXRQsuCVmAPxYk5MNQosRSQ'
  },
  'broccoli': {
    id: 'broccoli',
    name: 'Fresh Broccoli Crowns',
    price: 2.49,
    unit: 'Approx. 0.75 lb each',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZERJQjFxcxgBJHhWj-CMbswHEUiUVDGt0MvQh7dZVko16fPlZTL146WnWHdEDw4Ejl5lflzRggFxVwDDs7cyrLSYYzoTbCviZwHT5LScmvDaYItnr_gpigptOidergsQAXHsfxRVBjzXAQEvNBnrW-90VVELVMdFT0EM9iUy8yEP6yXYWt6jXwkEAR_mEuqVYcBeGCS7hTWnOCB_1q29lnRkKmzl_lBQow8dsaaj0jhCyv0M1GJMgXQ'
  },
  'apples': {
    id: 'apples',
    name: 'Organic Honeycrisp Apples',
    price: 2.99,
    unit: '1 lb',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3xI5Evor5Dns89FpyoK0M-ybbt21s0GHRCzpFdOxHc0KDN62uvQ1gdlw1KTesmGucdRuUtajvZqvK5qvynvt1j8s1o6nCI1oqyiBNcIJa_W7cjS0XZK2y3a8EN6VlL7QzxUnV0MgPkWbo24wRzTESJ203lSzN_bP0u5E5P637sIEQ_UxfRVbEoLjk3FI4zS6ebjneNr6fjMmE420a1K3Q-fHctXSCIs7iuqsJ-1Fv_RScOHSu2z_apA'
  },
  'almond-butter': {
    id: 'almond-butter',
    name: 'Organic Almond Butter',
    price: 9.49,
    unit: '16 oz Jar',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBDpeMUWZVfyH_ySWigwodX_jIGLTV3arl9r3OPmcGjWnIxC_Po8MldmPpoje1uxYAzuJIEbfuMnJpcnYafYB0ZVCGB-v0hgfghEFD_dfrYbx5m5um84w-4r1wjk4tBS297V3ZQRvtNhlWIaBRVoW8-LyiqqXtM_HT8jjiT-zRqyi8biqmJBAdY0V1qaNtxKVL5PFutxef8m5RPqqSXtDztA9EHEfW256RJ6TfEU4xZ1oRiDKj9Ht8vTA'
  },
  'cheddar': {
    id: 'cheddar',
    name: 'Aged Sharp Cheddar',
    price: 6.99,
    unit: '8 oz Block',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9EgNPjjI_0h9hNrB9vXfQ5BT50AbYY_9ARXsCxtgzhzXHwngh3nxAgixDeU8Q28SzRuZC_uvwxNXeHSbf8CPh9gY4iuv4x_xN75miYb6LGYEcLIe7LGKDkLadvvftP4oTw_260xPpGj9DgmjkpSkMSd7QxUWfQCoW5RNfObIpVtBA_9wBLgUbFqi4GCjwqadR3ZSzRukL7oTS3j6Yzqw5EY16GD1Dm-iXPax5FSi8SrwI4yLzcar-0g'
  },
  'grapes': {
    id: 'grapes',
    name: 'Organic Green Grapes',
    price: 4.99,
    unit: '1 lb Bag',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6sH2S01cldL9Tum13ozYsC7TQxi-SQ-nldYQyOYqMZN7bK5jKqVrX4i6kuf4jBo56WncaGQX4RuAux7D7cLNPbEgHRTdTQ8LZiCGgT86LobS1zm3DaWQ06pTqKAZIhQ7pCXbVEBOcTkeYpcSHUHk-hSbr-N7KuhmSPitrbly2OiKcWDT6i2TF4ng1CArMJrNbzBLdBOG2i6JOU0jOpIZoe92oBKnLsES9ynpKBjBagElmSXpLAqb5tQ'
  },
  'crackers': {
    id: 'crackers',
    name: 'Artisanal Water Crackers',
    price: 3.49,
    unit: '6 oz Box',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB1PZ35bI7Ahd9gS2NuZKZ1mYikmumFwks8jhcCn09hi3LbZWPHrRqlBdAxVO7yrml7828eveF4Dtal0FL_8zbScq84_457L3SqBERM63pt6VWpEZAJy5-ugVYao-YtMU9tYoY8YyhqvGAhviFsQiN07PRK1INTumxY9frVUsmxOjhXz5qG5EnRHfk3vG4peRzZ-wEZ7mk1B_xSz6rGnNTQKZrFZpsur0xJHsNN5bZGIhmb_D2L_QbK3A'
  }
};

// Cart Helper Functions
class CartManager {
  constructor() {
    this.storageKey = 'freshcart_items_v1';
    this.listeners = [];
  }

  getCart() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error(e);
    }
    return DEFAULT_CART;
  }

  saveCart(cart) {
    localStorage.setItem(this.storageKey, JSON.stringify(cart));
    this.notify(cart);
  }

  addItem(productId, qty = 1) {
    const product = PRODUCTS[productId];
    if (!product) return;

    const cart = this.getCart();
    const existing = cart.find(item => item.id === productId);

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        qty: qty,
        unit: product.unit,
        image: product.image
      });
    }

    this.saveCart(cart);
    showToast(`Added ${qty}x ${product.name} to cart!`);
  }

  updateQty(productId, delta) {
    let cart = this.getCart();
    const item = cart.find(i => i.id === productId);
    if (item) {
      item.qty += delta;
      if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== productId);
      }
      this.saveCart(cart);
    }
  }

  removeItem(productId) {
    const cart = this.getCart().filter(i => i.id !== productId);
    this.saveCart(cart);
  }

  getTotalCount() {
    return this.getCart().reduce((sum, item) => sum + item.qty, 0);
  }

  getSubtotal() {
    return this.getCart().reduce((sum, item) => sum + (item.price * item.qty), 0);
  }

  subscribe(callback) {
    this.listeners.push(callback);
    callback(this.getCart());
  }

  notify(cart) {
    this.listeners.forEach(cb => cb(cart));
  }
}

window.cartManager = new CartManager();

// Toast Notifications
function showToast(message, icon = 'shopping_bag') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="material-symbols-outlined toast-icon">${icon}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  }, 3000);
}

// Global Cart Drawer UI Injection
function initCartDrawer() {
  const existingDrawer = document.getElementById('global-cart-drawer');
  if (existingDrawer) return;

  const backdrop = document.createElement('div');
  backdrop.id = 'cart-drawer-backdrop';
  backdrop.className = 'drawer-backdrop';

  const drawer = document.createElement('div');
  drawer.id = 'global-cart-drawer';
  drawer.className = 'cart-drawer';
  drawer.innerHTML = `
    <div class="p-6 border-b border-outline-variant/30 flex items-center justify-between">
      <div class="flex items-center gap-2">
        <span class="material-symbols-outlined text-primary">shopping_basket</span>
        <h3 class="font-headline-md text-xl font-bold text-on-background">Your Cart</h3>
      </div>
      <button id="close-cart-btn" class="p-2 hover:bg-surface-variant rounded-full text-on-surface-variant transition-colors">
        <span class="material-symbols-outlined">close</span>
      </button>
    </div>
    <div id="drawer-cart-items" class="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
      <!-- Items dynamically populated -->
    </div>
    <div class="p-6 border-t border-outline-variant/30 bg-surface-container-low flex flex-col gap-3">
      <div class="flex justify-between items-center text-on-surface-variant text-sm">
        <span>Subtotal</span>
        <span id="drawer-subtotal" class="font-semibold text-on-background text-base">$0.00</span>
      </div>
      <div class="flex justify-between items-center text-xs text-primary font-medium">
        <span>FreshPass Delivery</span>
        <span>Free (Orders > $35)</span>
      </div>
      <a href="checkout.html" class="w-full bg-primary text-on-primary py-3.5 rounded-full font-label-md font-semibold text-center hover:bg-primary-hover transition-colors shadow-sm mt-2 flex items-center justify-center gap-2">
        <span>Proceed to Checkout</span>
        <span class="material-symbols-outlined text-sm">arrow_forward</span>
      </a>
    </div>
  `;

  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);

  // Event handlers
  const closeBtn = document.getElementById('close-cart-btn');
  const close = () => {
    backdrop.classList.remove('open');
    drawer.classList.remove('open');
  };

  closeBtn?.addEventListener('click', close);
  backdrop?.addEventListener('click', close);

  // Hook cart buttons in nav
  document.querySelectorAll('[data-cart-trigger], button:has([data-icon="shopping_cart"]), button:has(.material-symbols-outlined:contains("shopping_cart"))')
    .forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openCartDrawer();
      });
    });

  // Attach to any button containing shopping_cart text
  document.querySelectorAll('button').forEach(btn => {
    if (btn.innerText.includes('shopping_cart') || btn.querySelector('[data-icon="shopping_cart"]')) {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openCartDrawer();
      });
    }
  });

  // Subscribe to cart changes
  window.cartManager.subscribe(renderDrawerItems);
}

function openCartDrawer() {
  const backdrop = document.getElementById('cart-drawer-backdrop');
  const drawer = document.getElementById('global-cart-drawer');
  if (backdrop && drawer) {
    backdrop.classList.add('open');
    drawer.classList.add('open');
  }
}

function renderDrawerItems(cart) {
  const itemsContainer = document.getElementById('drawer-cart-items');
  const subtotalEl = document.getElementById('drawer-subtotal');
  const badges = document.querySelectorAll('.cart-badge');

  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  badges.forEach(b => {
    b.textContent = totalCount;
    b.style.display = totalCount > 0 ? 'flex' : 'none';
  });

  if (!itemsContainer) return;

  if (cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center p-6 text-on-surface-variant">
        <span class="material-symbols-outlined text-5xl mb-3 text-outline">shopping_cart</span>
        <p class="font-semibold text-lg text-on-surface">Your cart is empty</p>
        <p class="text-sm mt-1">Explore our fresh produce and grocery deals!</p>
        <a href="category.html" class="mt-4 px-6 py-2.5 bg-primary text-on-primary rounded-full text-sm font-medium hover:bg-primary-hover">Browse Products</a>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = '$0.00';
    return;
  }

  let subtotal = 0;
  itemsContainer.innerHTML = cart.map(item => {
    const itemTotal = item.price * item.qty;
    subtotal += itemTotal;
    return `
      <div class="flex items-center gap-3 bg-surface-container-lowest p-3 rounded-xl border border-outline-variant/30">
        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg bg-surface-container-low flex-shrink-0">
        <div class="flex-1 min-w-0">
          <h4 class="font-medium text-sm text-on-surface truncate">${item.name}</h4>
          <div class="text-xs text-on-surface-variant mt-0.5">${item.unit} • $${item.price.toFixed(2)}</div>
          <div class="flex items-center gap-2 mt-2">
            <div class="flex items-center bg-surface-variant rounded-full p-0.5">
              <button onclick="window.cartManager.updateQty('${item.id}', -1)" class="w-6 h-6 rounded-full flex items-center justify-center text-xs hover:bg-surface-container-highest transition-colors">
                <span class="material-symbols-outlined text-sm">remove</span>
              </button>
              <span class="w-6 text-center text-xs font-semibold text-on-surface">${item.qty}</span>
              <button onclick="window.cartManager.updateQty('${item.id}', 1)" class="w-6 h-6 rounded-full flex items-center justify-center text-xs hover:bg-surface-container-highest transition-colors">
                <span class="material-symbols-outlined text-sm">add</span>
              </button>
            </div>
            <button onclick="window.cartManager.removeItem('${item.id}')" class="text-xs text-error hover:underline ml-auto">
              Remove
            </button>
          </div>
        </div>
        <div class="text-right">
          <span class="font-bold text-primary text-sm">$${itemTotal.toFixed(2)}</span>
        </div>
      </div>
    `;
  }).join('');

  if (subtotalEl) {
    subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  }
}

// Live Search implementation
function initSearch() {
  const searchInputs = document.querySelectorAll('input[placeholder*="Search"]');
  searchInputs.forEach(input => {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const query = input.value.trim().toLowerCase();
        if (query.includes('apple')) {
          window.location.href = 'product.html';
        } else {
          window.location.href = 'category.html?search=' + encodeURIComponent(query);
        }
      }
    });
  });
}

// Product Detail Page Logic
function initPDP() {
  // Gallery thumbnails
  const mainImage = document.getElementById('main-image');
  const thumbs = document.querySelectorAll('.thumb-btn');

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      const src = thumb.getAttribute('data-img');
      if (src && mainImage) {
        mainImage.src = src;
        thumbs.forEach(t => {
          t.classList.remove('border-primary');
          t.classList.add('border-transparent');
        });
        thumb.classList.add('border-primary');
        thumb.classList.remove('border-transparent');
      }
    });
  });

  // Quantity controls
  let qty = 1;
  const qtyEl = document.getElementById('qty');
  const decreaseBtn = document.getElementById('qty-decrease');
  const increaseBtn = document.getElementById('qty-increase');
  const addBtn = document.getElementById('pdp-add-btn');

  if (decreaseBtn && qtyEl) {
    decreaseBtn.addEventListener('click', () => {
      if (qty > 1) {
        qty--;
        qtyEl.textContent = qty;
      }
    });
  }

  if (increaseBtn && qtyEl) {
    increaseBtn.addEventListener('click', () => {
      qty++;
      qtyEl.textContent = qty;
    });
  }

  if (addBtn) {
    addBtn.addEventListener('click', () => {
      window.cartManager.addItem('apples', qty);
    });
  }

  // Accordions
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const parent = header.closest('.accordion-item');
      const content = parent.querySelector('.accordion-content');
      const icon = header.querySelector('.accordion-icon');
      
      if (content) {
        const isOpen = !content.classList.contains('hidden');
        if (isOpen) {
          content.classList.add('hidden');
          if (icon) icon.textContent = 'expand_more';
        } else {
          content.classList.remove('hidden');
          if (icon) icon.textContent = 'expand_less';
        }
      }
    });
  });
}

// Checkout Page Logic
function initCheckout() {
  const checkoutCartContainer = document.getElementById('checkout-items-list');
  const checkoutSubtotal = document.getElementById('checkout-subtotal');
  const checkoutTotal = document.getElementById('checkout-total');

  function renderCheckoutSummary(cart) {
    if (!checkoutCartContainer) return;
    
    let subtotal = 0;
    checkoutCartContainer.innerHTML = cart.map(item => {
      const itemTotal = item.price * item.qty;
      subtotal += itemTotal;
      return `
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 rounded-lg bg-surface-variant overflow-hidden flex-shrink-0">
            <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
          </div>
          <div class="flex-grow min-w-0">
            <h4 class="font-label-md text-label-md text-on-background line-clamp-1 font-semibold">${item.name}</h4>
            <p class="font-body-md text-body-md text-on-surface-variant text-sm">Qty: ${item.qty}</p>
          </div>
          <span class="font-label-md text-label-md text-on-background whitespace-nowrap font-medium">$${itemTotal.toFixed(2)}</span>
        </div>
      `;
    }).join('');

    const delivery = 4.99;
    const discount = -4.99;
    const taxes = Number((subtotal * 0.095).toFixed(2));
    const total = subtotal + delivery + discount + taxes;

    if (checkoutSubtotal) checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (checkoutTotal) checkoutTotal.textContent = `$${total.toFixed(2)}`;
  }

  window.cartManager.subscribe(renderCheckoutSummary);

  // Time slot buttons
  const timeSlots = document.querySelectorAll('.timeslot-card');
  timeSlots.forEach(slot => {
    slot.addEventListener('click', () => {
      timeSlots.forEach(s => {
        s.classList.remove('border-primary', 'bg-primary/5');
        s.classList.add('border-outline-variant', 'bg-surface');
        const check = s.querySelector('.slot-check');
        if (check) check.remove();
      });
      slot.classList.add('border-primary', 'bg-primary/5');
      slot.classList.remove('border-outline-variant', 'bg-surface');
      
      const checkIcon = document.createElement('span');
      checkIcon.className = 'slot-check absolute top-2 right-2 material-symbols-outlined text-primary filled';
      checkIcon.textContent = 'check_circle';
      slot.appendChild(checkIcon);
    });
  });

  // Complete Order button
  const submitBtn = document.getElementById('continue-payment-btn');
  if (submitBtn) {
    submitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showOrderSuccessModal();
    });
  }
}

// Order Confirmation Modal
function showOrderSuccessModal() {
  const modal = document.createElement('div');
  modal.className = 'fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-background/60 backdrop-blur-sm';
  modal.innerHTML = `
    <div class="bg-surface-container-lowest rounded-2xl p-8 max-w-md w-full shadow-2xl border border-outline-variant/30 text-center flex flex-col items-center">
      <div class="w-16 h-16 bg-primary-container/20 text-primary rounded-full flex items-center justify-center mb-4">
        <span class="material-symbols-outlined text-3xl">verified</span>
      </div>
      <h3 class="font-headline-md text-2xl font-bold text-on-background mb-2">Order Confirmed!</h3>
      <p class="font-body-md text-on-surface-variant text-sm mb-6">
        Thank you for your order. We are preparing your fresh farm groceries for delivery today!
      </p>
      <div class="w-full bg-surface-container-low p-4 rounded-xl text-left text-sm mb-6">
        <div class="flex justify-between py-1 border-b border-outline-variant/20">
          <span class="text-on-surface-variant">Order ID</span>
          <span class="font-semibold text-on-surface">#FC-${Math.floor(100000 + Math.random() * 900000)}</span>
        </div>
        <div class="flex justify-between py-1 border-b border-outline-variant/20">
          <span class="text-on-surface-variant">Delivery Window</span>
          <span class="font-semibold text-primary">Today, 2pm - 4pm</span>
        </div>
        <div class="flex justify-between py-1">
          <span class="text-on-surface-variant">Tracking Updates</span>
          <span class="font-semibold text-on-surface">SMS Enabled</span>
        </div>
      </div>
      <a href="index.html" class="w-full bg-primary text-on-primary py-3.5 rounded-full font-label-md font-semibold hover:bg-primary-hover transition-colors shadow-sm">
        Return to Home
      </a>
    </div>
  `;
  document.body.appendChild(modal);
}

// FreshPass Modal
function initFreshPassPromo() {
  const promoBtns = document.querySelectorAll('[data-freshpass-btn]');
  promoBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('FreshPass 30-Day Free Trial activated!', 'stars');
    });
  });
}

// DOM Ready initialization
document.addEventListener('DOMContentLoaded', () => {
  initCartDrawer();
  initSearch();
  initPDP();
  initCheckout();
  initFreshPassPromo();
});
