// Product Catalog Data
const products = [
  {
    id: 1,
    name: 'Studio Pro Wireless Headphones',
    category: 'Audio',
    price: 199.0,
    rating: 4.9,
    tag: 'Bestseller',
    desc: 'Active noise cancellation with 40-hour battery life and spatial audio.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    name: 'ChronoFit Smart Watch S4',
    category: 'Wearables',
    price: 149.0,
    rating: 4.7,
    tag: 'New',
    desc: 'AMOLED display, heart-rate tracking, GPS, and 7-day battery.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    name: 'KeyCraft Mechanical Keyboard',
    category: 'Workspace',
    price: 129.0,
    rating: 4.8,
    tag: 'Hot',
    desc: 'Compact 75% hot-swappable tactile switches with aluminum frame.',
    image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 4,
    name: 'Pulse Mini Bluetooth Speaker',
    category: 'Audio',
    price: 79.0,
    rating: 4.6,
    tag: 'Popular',
    desc: 'Waterproof portable speaker with deep bass and 360-degree sound.',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 5,
    name: 'ErgoGlide Wireless Mouse',
    category: 'Workspace',
    price: 59.0,
    rating: 4.5,
    tag: 'Save 15%',
    desc: 'Precision optical sensor with silent clicks and multi-device pairing.',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 6,
    name: 'Nomad Leather Laptop Sleeve',
    category: 'Accessories',
    price: 49.0,
    rating: 4.8,
    tag: 'Minimal',
    desc: 'Water-resistant vegan leather sleeve with microfiber interior (14-15").',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 7,
    name: 'AuraPods ANC Earbuds',
    category: 'Audio',
    price: 119.0,
    rating: 4.7,
    tag: 'Top Rated',
    desc: 'Featherlight earbuds with crystal-clear call mics and wireless charging.',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 8,
    name: 'MagCharge 3-in-1 Desk Stand',
    category: 'Accessories',
    price: 69.0,
    rating: 4.6,
    tag: 'Trending',
    desc: 'Fast wireless charging dock for phone, watch, and earbuds simultaneously.',
    image: 'https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?auto=format&fit=crop&w=600&q=80'
  }
];

// Application State
let activeCategory = 'All';
let searchQuery = '';
let sortBy = 'featured';
let cart = JSON.parse(localStorage.getItem('auraStoreCart')) || [];

// DOM Elements
const productGrid = document.getElementById('productGrid');
const resultsCount = document.getElementById('resultsCount');
const searchInput = document.getElementById('searchInput');
const categoryPills = document.getElementById('categoryPills');
const sortSelect = document.getElementById('sortSelect');

const cartToggleBtn = document.getElementById('cartToggleBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsContainer = document.getElementById('cartItems');
const cartBadge = document.getElementById('cartBadge');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartShipping = document.getElementById('cartShipping');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutMessage = document.getElementById('checkoutMessage');
const toast = document.getElementById('toast');

// Render Filtered & Sorted Products
function renderProducts() {
  let filtered = products.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery) ||
      item.desc.toLowerCase().includes(searchQuery) ||
      item.category.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  resultsCount.textContent = `Showing ${filtered.length} product${filtered.length !== 1 ? 's' : ''}`;

  if (filtered.length === 0) {
    productGrid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: #64748b; padding: 3rem;">No products matched your search. Try another keyword.</p>`;
    return;
  }

  productGrid.innerHTML = filtered
    .map(
      (product) => `
      <article class="product-card">
        <div class="product-img-box">
          <span class="tag-badge">${product.tag}</span>
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
        </div>
        <div class="product-info">
          <div class="product-meta">
            <span>${product.category}</span>
            <span class="rating">★ ${product.rating}</span>
          </div>
          <h3 class="product-title">${product.name}</h3>
          <p class="product-desc">${product.desc}</p>
          <div class="product-footer">
            <span class="price">$${product.price.toFixed(2)}</span>
            <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

// Cart Functions
function saveCart() {
  localStorage.setItem('auraStoreCart', JSON.stringify(cart));
}

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  checkoutMessage.textContent = '';
  saveCart();
  renderCart();
  showToast(`Added "${product.name}" to cart`);
}

function updateQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }

  saveCart();
  renderCart();
}

function removeItem(productId) {
  cart = cart.filter((i) => i.id !== productId);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  cartBadge.textContent = totalCount;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `<p class="empty-cart">Your cart is empty. Add some gear to get started!</p>`;
    cartSubtotal.textContent = '$0.00';
    cartShipping.textContent = '$0.00';
    cartTotal.textContent = '$0.00';
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-details">
          <h4>${item.name}</h4>
          <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
          <div class="qty-controls">
            <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
            <button class="remove-btn" onclick="removeItem(${item.id})">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal >= 150 ? 0 : 10;
  const total = subtotal + shipping;

  cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
  cartShipping.textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
  cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Toast Notification Helper
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// Drawer Toggle
function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.remove('hidden');
  cartDrawer.setAttribute('aria-hidden', 'false');
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.add('hidden');
  cartDrawer.setAttribute('aria-hidden', 'true');
}

// Event Listeners
searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderProducts();
});

categoryPills.addEventListener('click', (e) => {
  if (!e.target.classList.contains('pill')) return;
  document.querySelectorAll('.pill').forEach((btn) => btn.classList.remove('active'));
  e.target.classList.add('active');
  activeCategory = e.target.dataset.category;
  renderProducts();
});

sortSelect.addEventListener('change', (e) => {
  sortBy = e.target.value;
  renderProducts();
});

cartToggleBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('Your cart is empty!');
    return;
  }
  cart = [];
  saveCart();
  renderCart();
  checkoutMessage.textContent = 'Order placed successfully! Thank you for shopping.';
});

// Initial Render
renderProducts();
renderCart();