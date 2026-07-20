// Expanded Products Database
const PRODUCTS = [
  // Electronics
  { id: '1', name: 'Wireless Noise Cancelling Headphones', category: 'electronics', price: 2499, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80' },
  { id: '2', name: 'Smart Fitness Band & Watch', category: 'electronics', price: 1999, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=80' },
  
  // Fashion
  { id: '3', name: 'Men’s Slim Fit Casual Cotton Shirt', category: 'fashion', price: 899, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&auto=format&fit=crop&q=80' },
  { id: '4', name: 'Women’s Oversized Graphic Hoodie', category: 'fashion', price: 1299, image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500&auto=format&fit=crop&q=80' },

  // Beauty & Personal Care
  { id: '5', name: 'Hydrating Face Serum (30ml)', category: 'beauty', price: 499, image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=500&auto=format&fit=crop&q=80' },
  { id: '6', name: 'Matte Liquid Lipstick Set', category: 'beauty', price: 749, image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&auto=format&fit=crop&q=80' },

  // Home & Living
  { id: '7', name: 'Modern Minimalist Desk Lamp', category: 'home', price: 1199, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&auto=format&fit=crop&q=80' },
  { id: '8', name: 'Aromatic Essential Oil Diffuser', category: 'home', price: 899, image: 'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=500&auto=format&fit=crop&q=80' },

  // Footwear
  { id: '9', name: 'Lightweight Breathable Running Shoes', category: 'footwear', price: 1899, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=80' },
  { id: '10', name: 'Classic Leather Casual Sneakers', category: 'footwear', price: 2299, image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500&auto=format&fit=crop&q=80' },

  // Sports & Fitness
  { id: '11', name: 'Non-Slip Eco Yoga Mat (6mm)', category: 'sports', price: 699, image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&auto=format&fit=crop&q=80' },
  { id: '12', name: 'Adjustable Dumbbell Pair (10kg)', category: 'sports', price: 2999, image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=500&auto=format&fit=crop&q=80' }
];

// Persistent App State
let isAuthenticated = JSON.parse(localStorage.getItem('IS_AUTH')) || false;
let cart = JSON.parse(localStorage.getItem('CART_DATA')) || [];
let orders = JSON.parse(localStorage.getItem('ORDERS_DATA')) || [];
let profile = JSON.parse(localStorage.getItem('PROFILE_DATA')) || {
  name: 'Alex Johnson',
  email: 'alex.johnson@example.com',
  phone: '+91 98765 43210',
  address: '123 Tech Park, Off OMR, Chennai, TN - 600096'
};
let settings = JSON.parse(localStorage.getItem('SETTINGS_DATA')) || {
  notifications: true,
  currency: 'INR'
};

// Hash Router Function
function handleRoute() {
  const hash = window.location.hash || '#/';
  const app = document.getElementById('app');

  document.querySelectorAll('.nav-item').forEach(link => {
    const route = link.getAttribute('data-page');
    link.classList.toggle('active', hash === `#${route}`);
  });

  // Update Profile link in nav based on login state
  const authLink = document.getElementById('nav-auth-link');
  if (authLink) {
    authLink.textContent = isAuthenticated ? `👤 ${profile.name.split(' ')[0]}` : '🔐 Login';
  }

  if (hash === '#/' || hash === '') {
    renderHomePage(app);
  } else if (hash === '#/categories') {
    renderCategoriesPage(app);
  } else if (hash.startsWith('#/category/')) {
    const cat = hash.replace('#/category/', '');
    renderCategoryProductsPage(app, cat);
  } else if (hash.startsWith('#/product/')) {
    const id = hash.replace('#/product/', '');
    renderProductDetailPage(app, id);
  } else if (hash === '#/cart') {
    renderCartPage(app);
  } else if (hash === '#/orders') {
    renderOrdersPage(app);
  } else if (hash === '#/profile') {
    renderProfilePage(app);
  } else if (hash === '#/login') {
    renderLoginPage(app);
  } else if (hash === '#/help') {
    renderHelpPage(app);
  } else if (hash === '#/settings') {
    renderSettingsPage(app);
  } else {
    renderHomePage(app);
  }

  updateCartBadge();
}

window.addEventListener('hashchange', handleRoute);
window.addEventListener('DOMContentLoaded', handleRoute);

// 1. Home Page View
function renderHomePage(container) {
  container.innerHTML = `
    <div class="page-title">
      <h2>Featured Collections</h2>
    </div>
    <div class="product-grid">
      ${PRODUCTS.map(p => createProductCard(p)).join('')}
    </div>
  `;
}

// 2. Categories Page View
function renderCategoriesPage(container) {
  container.innerHTML = `
    <div class="page-title"><h2>All Shopping Categories</h2></div>
    <div class="category-grid">
      <a href="#/category/electronics" class="category-card">📱 Electronics</a>
      <a href="#/category/fashion" class="category-card">👗 Fashion & Apparel</a>
      <a href="#/category/beauty" class="category-card">💄 Beauty & Personal Care</a>
      <a href="#/category/home" class="category-card">🏠 Home & Living</a>
      <a href="#/category/footwear" class="category-card">👟 Footwear</a>
      <a href="#/category/sports" class="category-card">⚽ Sports & Fitness</a>
    </div>
  `;
}

// 3. Category Filter View
function renderCategoryProductsPage(container, category) {
  const filtered = PRODUCTS.filter(p => p.category === category);
  container.innerHTML = `
    <div class="page-title">
      <h2 style="text-transform: capitalize;">${category} (${filtered.length})</h2>
    </div>
    <div class="product-grid">
      ${filtered.length ? filtered.map(p => createProductCard(p)).join('') : '<p>No items found in this category.</p>'}
    </div>
  `;
}

// 4. Product Detail View
function renderProductDetailPage(container, id) {
  const p = PRODUCTS.find(item => item.id === id);
  if (!p) return container.innerHTML = '<h2>Product not found</h2>';

  container.innerHTML = `
    <div class="table-card" style="display: flex; gap: 2.5rem; flex-wrap: wrap; align-items: center;">
      <img src="${p.image}" style="width: 320px; height: 320px; object-fit: contain;" />
      <div style="flex: 1; min-width: 280px;">
        <span class="card-category">${p.category}</span>
        <h2 style="font-size: 1.8rem; margin: 8px 0 12px;">${p.name}</h2>
        <p style="font-size: 1.6rem; font-weight: 800; color: #000; margin-bottom: 1.5rem;">₹${p.price.toLocaleString('en-IN')}</p>
        <div style="display: flex; gap: 1rem;">
          <button class="btn btn-primary" onclick="addToCart('${p.id}')">Add To Cart</button>
          <button class="btn btn-secondary" onclick="buyNow('${p.id}')">Buy Now</button>
        </div>
      </div>
    </div>
  `;
}

// 5. Cart Page View
function renderCartPage(container) {
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="table-card" style="text-align: center; padding: 3rem;">
        <h2>Your Bag is Empty</h2>
        <a href="#/" class="btn btn-secondary" style="margin-top: 1rem;">Explore Products</a>
      </div>
    `;
    return;
  }

  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

  container.innerHTML = `
    <div class="page-title"><h2>Shopping Bag (${cart.length} Items)</h2></div>
    <div class="table-card">
      ${cart.map(item => `
        <div class="cart-row">
          <div>
            <h4 style="font-size: 1rem;">${item.name}</h4>
            <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 4px;">₹${item.price} x ${item.qty}</p>
          </div>
          <button class="btn btn-primary" onclick="removeFromCart('${item.id}')">Remove</button>
        </div>
      `).join('')}
    </div>
    <div class="cart-summary">
      <h3>Order Summary</h3>
      <div style="display: flex; justify-content: space-between; margin: 1.2rem 0;">
        <span>Total Amount</span>
        <strong>₹${total.toLocaleString('en-IN')}</strong>
      </div>
      <button class="btn btn-secondary" style="width: 100%;" onclick="placeOrder()">Place Order</button>
    </div>
  `;
}

// 6. Orders History Page View
function renderOrdersPage(container) {
  if (orders.length === 0) {
    container.innerHTML = `
      <div class="table-card" style="text-align: center; padding: 3rem;">
        <h2>No Past Orders Found</h2>
        <a href="#/" class="btn btn-secondary" style="margin-top: 1rem;">Start Shopping</a>
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <div class="page-title"><h2>My Order History</h2></div>
    ${orders.map(order => `
      <div class="table-card">
        <p style="color: var(--text-muted); font-size: 0.85rem; font-weight: 600;">Order #${order.id} | Date: ${order.date}</p>
        <div style="margin: 1rem 0;">
          ${order.items.map(i => `<p style="margin-bottom: 4px;"><strong>${i.name}</strong> (x${i.qty}) - ₹${i.price}</p>`).join('')}
        </div>
        <p style="border-top: 1px solid var(--border-color); padding-top: 8px;"><strong>Total Paid: ₹${order.total.toLocaleString('en-IN')}</strong></p>
      </div>
    `).join('')}
  `;
}

// 7. Login Page View
function renderLoginPage(container) {
  container.innerHTML = `
    <div class="auth-card">
      <h2 style="margin-bottom: 1.5rem; text-align: center;">Sign In to AURA</h2>
      <form id="login-form">
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" id="login-email" value="${profile.email}" required />
        </div>
        <div class="form-group">
          <label>Password</label>
          <input type="password" id="login-password" value="password123" required />
        </div>
        <button type="submit" class="btn btn-secondary" style="width: 100%; margin-top: 1rem;">Sign In</button>
      </form>
    </div>
  `;

  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    isAuthenticated = true;
    localStorage.setItem('IS_AUTH', JSON.stringify(true));
    showToast('Signed in successfully!');
    window.location.hash = '#/profile';
  });
}

// 8. User Profile View (Guarded by Login State)
function renderProfilePage(container) {
  if (!isAuthenticated) {
    window.location.hash = '#/login';
    return;
  }

  container.innerHTML = `
    <div class="page-title"><h2>My Account Profile</h2></div>
    <div class="profile-grid">
      <div class="profile-sidebar">
        <div class="profile-avatar">${profile.name.charAt(0)}</div>
        <h3 style="margin-bottom: 4px;">${profile.name}</h3>
        <p style="color: var(--text-muted); font-size: 0.85rem; margin-bottom: 1.5rem;">${profile.email}</p>
        <button class="btn btn-danger" style="width: 100%;" onclick="logoutUser()">Log Out</button>
      </div>
      <div class="table-card">
        <h3 style="margin-bottom: 1.2rem;">Personal Details</h3>
        <form id="profile-form">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" id="prof-name" value="${profile.name}" required />
          </div>
          <div class="form-group">
            <label>Email Address</label>
            <input type="email" id="prof-email" value="${profile.email}" required />
          </div>
          <div class="form-group">
            <label>Phone Number</label>
            <input type="text" id="prof-phone" value="${profile.phone}" required />
          </div>
          <div class="form-group">
            <label>Delivery Address</label>
            <textarea id="prof-address" rows="3" required>${profile.address}</textarea>
          </div>
          <button type="submit" class="btn btn-secondary">Save Changes</button>
        </form>
      </div>
    </div>
  `;

  document.getElementById('profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    profile = {
      name: document.getElementById('prof-name').value,
      email: document.getElementById('prof-email').value,
      phone: document.getElementById('prof-phone').value,
      address: document.getElementById('prof-address').value
    };
    localStorage.setItem('PROFILE_DATA', JSON.stringify(profile));
    showToast('Profile updated successfully!');
    handleRoute();
  });
}

// 9. Help & Support View
function renderHelpPage(container) {
  container.innerHTML = `
    <div class="page-title"><h2>Help & Customer Support</h2></div>
    <div class="table-card">
      <h3 style="margin-bottom: 1rem;">Frequently Asked Questions</h3>
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <div>
          <h4 style="color: var(--primary-color);">How do I track my order status?</h4>
          <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 4px;">You can view all placed orders under the "My Orders" tab on the top navigation bar.</p>
        </div>
        <div>
          <h4 style="color: var(--primary-color);">What payment methods are supported?</h4>
          <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 4px;">We support Credit/Debit Cards, Net Banking, UPI, and Cash on Delivery.</p>
        </div>
        <div>
          <h4 style="color: var(--primary-color);">How do I request a refund?</h4>
          <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 4px;">Contact support within 7 days of delivery with your order ID.</p>
        </div>
      </div>
    </div>
    <div class="table-card">
      <h3 style="margin-bottom: 0.5rem;">Contact Us</h3>
      <p style="font-size: 0.9rem; color: var(--text-muted);">📧 Email: support@aurastore.com | 📞 Toll-Free: 1800-123-4567</p>
    </div>
  `;
}

// 10. Settings View
function renderSettingsPage(container) {
  container.innerHTML = `
    <div class="page-title"><h2>Application Settings</h2></div>
    <div class="table-card">
      <form id="settings-form">
        <div class="form-group" style="display: flex; align-items: center; gap: 10px;">
          <input type="checkbox" id="set-notifications" ${settings.notifications ? 'checked' : ''} style="width: auto;" />
          <label for="set-notifications" style="margin: 0;">Enable Email & Order Notifications</label>
        </div>
        <div class="form-group">
          <label>Preferred Currency</label>
          <select id="set-currency">
            <option value="INR" ${settings.currency === 'INR' ? 'selected' : ''}>INR (₹)</option>
            <option value="USD" ${settings.currency === 'USD' ? 'selected' : ''}>USD ($)</option>
          </select>
        </div>
        <button type="submit" class="btn btn-secondary">Save Settings</button>
      </form>
    </div>
  `;

  document.getElementById('settings-form').addEventListener('submit', (e) => {
    e.preventDefault();
    settings = {
      notifications: document.getElementById('set-notifications').checked,
      currency: document.getElementById('set-currency').value
    };
    localStorage.setItem('SETTINGS_DATA', JSON.stringify(settings));
    showToast('Settings saved successfully!');
  });
}

// Helper Functions
function logoutUser() {
  isAuthenticated = false;
  localStorage.setItem('IS_AUTH', JSON.stringify(false));
  showToast('Logged out successfully');
  window.location.hash = '#/login';
}

function createProductCard(p) {
  return `
    <div class="card">
      <a href="#/product/${p.id}"><img class="card-img" src="${p.image}" alt="${p.name}" /></a>
      <span class="card-category">${p.category}</span>
      <a href="#/product/${p.id}" class="card-title" style="text-decoration:none; color:inherit;">${p.name}</a>
      <div class="card-price">₹${p.price.toLocaleString('en-IN')}</div>
      <button class="btn btn-primary" style="margin-top: 10px;" onclick="addToCart('${p.id}')">Add to Cart</button>
    </div>
  `;
}

function addToCart(id) {
  const p = PRODUCTS.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...p, qty: 1 });
  }
  saveCart();
  showToast(`Added ${p.name} to cart`);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  renderCartPage(document.getElementById('app'));
}

function buyNow(id) {
  addToCart(id);
  window.location.hash = '#/cart';
}

function placeOrder() {
  const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  orders.unshift({
    id: Math.floor(100000 + Math.random() * 900000),
    date: new Date().toLocaleDateString(),
    items: [...cart],
    total
  });
  cart = [];
  saveCart();
  localStorage.setItem('ORDERS_DATA', JSON.stringify(orders));
  alert('Order placed successfully!');
  window.location.hash = '#/orders';
}

function saveCart() {
  localStorage.setItem('CART_DATA', JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById('cart-count');
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  if (badge) badge.textContent = count;
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 2000);
}

// Global Search Listener
document.addEventListener('input', (e) => {
  if (e.target.id === 'global-search') {
    const q = e.target.value.toLowerCase();
    const app = document.getElementById('app');
    const filtered = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    
    app.innerHTML = `
      <div class="page-title"><h2>Search Results (${filtered.length})</h2></div>
      <div class="product-grid">
        ${filtered.length ? filtered.map(p => createProductCard(p)).join('') : '<p>No matching products found.</p>'}
      </div>
    `;
  }
});