// View templates & renderers
import { PRODUCTS, CATEGORIES, getProduct, filterProducts } from './products.js';
import { cart, toast } from './cart.js';
import { navigate } from './router.js';
import { ProductScene } from './three-models.js';

const view = document.getElementById('view');
let currentScene = null;

function disposeScene() {
  if (currentScene) { currentScene.dispose(); currentScene = null; }
}

const catIcons = {
  headset: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3v4Z"/><path d="M3 19a2 2 0 0 0 2 2h1v-6H3v4Z"/></svg>`,
  mouse: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="3" width="12" height="18" rx="6"/><path d="M12 7v4"/></svg>`,
  keyboard: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg>`,
  case: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6M9 15h3"/></svg>`,
};

function escapeHtml(s = '') {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ---------- HOME ----------
export function renderHome() {
  disposeScene();
  const hero = PRODUCTS.find((p) => p.featured) || PRODUCTS[0];
  const featured = PRODUCTS.filter((p) => p.featured);

  view.innerHTML = `
    <section class="hero">
      <img src="${hero.image}" alt="${escapeHtml(hero.name)}" />
      <div class="hero-content">
        <div class="hero-tag">3D SHOWCASE · CUSTOMIZE · SHIP</div>
        <h1>${escapeHtml(hero.name)}</h1>
        <p>${escapeHtml(hero.description)}</p>
        <div class="hero-actions">
          <a href="#/product/${hero.id}" class="btn btn-primary">Configure now →</a>
          <a href="#/shop" class="btn btn-ghost">Browse gear</a>
        </div>
      </div>
    </section>

    <div class="section-head">
      <h2>Categories</h2>
      <div class="line"></div>
      <a href="#/shop" class="more">SHOP ALL →</a>
    </div>
    <div class="cat-grid">
      ${CATEGORIES.map((c) => {
        const count = PRODUCTS.filter((p) => p.category === c.key).length;
        return `
          <a class="cat-card" href="#/shop?cat=${c.key}">
            <div class="icon">${catIcons[c.icon]}</div>
            <div>
              <div class="name">${c.label}</div>
              <div class="count">${count} products</div>
            </div>
          </a>`;
      }).join('')}
    </div>

    <div class="section-head">
      <h2>Featured Gear</h2>
      <div class="line"></div>
    </div>
    <div class="product-grid">
      ${featured.map(productCardHTML).join('')}
    </div>
  `;
}

function productCardHTML(p) {
  return `
    <a class="product-card" href="#/product/${p.id}">
      <div class="img-wrap">
        <img src="${p.image}" alt="${escapeHtml(p.name)}" loading="lazy"/>
        <div class="rating"><span class="star">★</span>${p.rating}</div>
      </div>
      <div class="body">
        <div class="name">${escapeHtml(p.name)}</div>
        <div class="tag">${escapeHtml(p.tagline)}</div>
        <div class="foot">
          <div class="price">$${p.price}</div>
          <div class="arrow">→</div>
        </div>
      </div>
    </a>
  `;
}

// ---------- SHOP ----------
export function renderShop(params) {
  disposeScene();
  const activeCat = params.get('cat') || 'all';
  const filtered = filterProducts(activeCat);
  const cats = [{ key: 'all', label: 'All Gear' }, ...CATEGORIES.map((c) => ({ key: c.key, label: c.label }))];

  view.innerHTML = `
    <div class="page-head">
      <div>
        <h1>Shop</h1>
        <div class="sub">${filtered.length} items · combat-ready</div>
      </div>
    </div>
    <div class="chips" id="shop-chips">
      ${cats.map((c) => `<button class="chip ${c.key === activeCat ? 'active' : ''}" data-cat="${c.key}">${c.label}</button>`).join('')}
    </div>
    <div class="product-grid">
      ${filtered.length ? filtered.map(productCardHTML).join('') : `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h3>NO GEAR FOUND</h3>
          <p>Try a different category.</p>
        </div>
      `}
    </div>
  `;

  view.querySelectorAll('#shop-chips .chip').forEach((el) => {
    el.addEventListener('click', () => {
      navigate(`/shop?cat=${el.dataset.cat}`);
    });
  });
}

// ---------- PRODUCT DETAIL ----------
export function renderProduct(id) {
  disposeScene();
  const p = getProduct(id);
  if (!p) {
    view.innerHTML = `<div class="empty-state"><h3>PRODUCT NOT FOUND</h3><a href="#/shop" class="btn btn-primary">Back to shop</a></div>`;
    return;
  }

  let selectedColor = p.colors[0].hex;
  let selectedRgb = p.rgbColors[0];
  const selectedAddons = new Set();
  let qty = 1;

  view.innerHTML = `
    <a href="#/shop" style="color: var(--on-surface-2); font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; display: inline-flex; align-items: center; gap: 6px; margin-bottom: 20px;">← Back to shop</a>

    <div class="product-detail">
      <div class="showcase" id="showcase">
        <div class="showcase-tools">
          <div class="showcase-badge">LIVE 3D · DRAG TO ROTATE</div>
        </div>
        <div class="showcase-hint">Drag · Scroll to zoom</div>
      </div>

      <div class="pd-info">
        <h1>${escapeHtml(p.name)}</h1>
        <div class="tag">${escapeHtml(p.tagline)}</div>
        <div class="pd-price-row">
          <div class="pd-price" id="live-price">$${p.price}</div>
          <div class="pd-rating">★ ${p.rating} <span style="color: var(--on-surface-2);">(${p.reviews} reviews)</span></div>
        </div>
        <p class="pd-desc">${escapeHtml(p.description)}</p>

        <div class="spec-grid">
          ${p.specs.map((s) => `<div class="spec-item">${escapeHtml(s)}</div>`).join('')}
        </div>

        <div class="customize">
          <h3>Color / Finish</h3>
          <div class="swatch-row" id="color-row">
            ${p.colors.map((c, i) => `
              <button class="swatch ${i === 0 ? 'selected' : ''}" data-hex="${c.hex}" style="background:${c.hex}; ${c.hex === '#F5F5F5' || c.hex === '#E8E4D9' ? 'border-color: var(--border-strong);' : ''}">
                <span class="label">${escapeHtml(c.name)}</span>
              </button>
            `).join('')}
          </div>

          <h3>RGB Lighting</h3>
          <div class="rgb-row" id="rgb-row">
            ${p.rgbColors.map((c, i) => `
              <button class="rgb-swatch ${i === 0 ? 'selected' : ''}" data-hex="${c}" style="background:${c}; color:${c};"></button>
            `).join('')}
          </div>

          ${p.addons.length ? `
            <h3>Add-ons</h3>
            <div class="addons" id="addons">
              ${p.addons.map((a) => `
                <div class="addon" data-id="${a.id}" data-price="${a.price}">
                  <div class="check">✓</div>
                  <div class="info">
                    <div class="name">${escapeHtml(a.name)}</div>
                    <div class="desc">${escapeHtml(a.desc)}</div>
                  </div>
                  <div class="price">+$${a.price}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}

          <div class="qty-row">
            <div class="qty-label">Quantity</div>
            <div class="qty-stepper">
              <button id="qty-dec">−</button>
              <div class="val" id="qty-val">1</div>
              <button id="qty-inc">+</button>
            </div>
          </div>

          <div class="cta-row">
            <button class="btn btn-primary btn-block" id="add-to-cart">Add to Cart · $<span id="cta-price">${p.price}</span></button>
          </div>
        </div>
      </div>
    </div>
  `;

  const showcaseEl = document.getElementById('showcase');
  currentScene = new ProductScene(showcaseEl, p, { bodyColor: selectedColor, rgbColor: selectedRgb });

  const livePrice = document.getElementById('live-price');
  const ctaPrice = document.getElementById('cta-price');

  function recomputePrice() {
    const addonSum = [...selectedAddons].reduce((s, id) => {
      const a = p.addons.find((x) => x.id === id);
      return s + (a ? a.price : 0);
    }, 0);
    const unit = p.price + addonSum;
    const total = unit * qty;
    livePrice.textContent = `$${unit}`;
    ctaPrice.textContent = `${total}`;
  }

  // Color pickers
  view.querySelectorAll('#color-row .swatch').forEach((el) => {
    el.addEventListener('click', () => {
      view.querySelectorAll('#color-row .swatch').forEach((x) => x.classList.remove('selected'));
      el.classList.add('selected');
      selectedColor = el.dataset.hex;
      currentScene.setColors({ bodyColor: selectedColor });
    });
  });

  view.querySelectorAll('#rgb-row .rgb-swatch').forEach((el) => {
    el.addEventListener('click', () => {
      view.querySelectorAll('#rgb-row .rgb-swatch').forEach((x) => x.classList.remove('selected'));
      el.classList.add('selected');
      selectedRgb = el.dataset.hex;
      currentScene.setColors({ rgbColor: selectedRgb });
    });
  });

  view.querySelectorAll('#addons .addon').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.dataset.id;
      if (selectedAddons.has(id)) { selectedAddons.delete(id); el.classList.remove('selected'); }
      else { selectedAddons.add(id); el.classList.add('selected'); }
      recomputePrice();
    });
  });

  const qtyVal = document.getElementById('qty-val');
  document.getElementById('qty-inc').addEventListener('click', () => { qty += 1; qtyVal.textContent = qty; recomputePrice(); });
  document.getElementById('qty-dec').addEventListener('click', () => { qty = Math.max(1, qty - 1); qtyVal.textContent = qty; recomputePrice(); });

  document.getElementById('add-to-cart').addEventListener('click', () => {
    cart.add(p, {
      color: selectedColor,
      rgbColor: selectedRgb,
      addonIds: [...selectedAddons],
      quantity: qty,
    });
    toast(`Added to cart · ${qty}× ${p.name}`);
  });
}

// ---------- CART ----------
export function renderCart() {
  disposeScene();
  const items = cart.items();

  if (!items.length) {
    view.innerHTML = `
      <div class="page-head"><div><h1>Cart</h1><div class="sub">Hardware bay</div></div></div>
      <div class="empty-state">
        <h3>CART IS EMPTY</h3>
        <p>Head to the shop and configure your loadout.</p>
        <br/>
        <a href="#/shop" class="btn btn-primary">Browse gear →</a>
      </div>
    `;
    return;
  }

  const subtotal = cart.subtotal();
  const shipping = subtotal > 200 ? 0 : 12;
  const tax = +(subtotal * 0.07).toFixed(2);
  const total = +(subtotal + shipping + tax).toFixed(2);

  view.innerHTML = `
    <div class="page-head"><div><h1>Cart</h1><div class="sub">${cart.count()} items in hardware bay</div></div></div>

    <div class="cart-layout">
      <div class="cart-lines">
        ${items.map((i) => `
          <div class="cart-line" data-line="${escapeHtml(i.lineId)}">
            <div class="thumb"><img src="${i.image}" alt=""/></div>
            <div class="info">
              <div class="name">${escapeHtml(i.name)}</div>
              <div class="meta">
                <span class="dot" style="background:${i.color}"></span>
                <span class="square" style="background:${i.rgbColor}; box-shadow: 0 0 6px ${i.rgbColor}"></span>
                <span>Qty ${i.quantity}</span>
              </div>
              ${i.addonNames && i.addonNames.length ? `<div class="addons-line">+ ${i.addonNames.map(escapeHtml).join(' · ')}</div>` : ''}
              <div class="qty-stepper" style="margin-top:8px; width:fit-content;">
                <button data-act="dec">−</button>
                <div class="val">${i.quantity}</div>
                <button data-act="inc">+</button>
              </div>
            </div>
            <div class="right">
              <div class="line-price">$${(i.unitPrice * i.quantity).toFixed(0)}</div>
              <button class="remove" data-act="remove">Remove</button>
            </div>
          </div>
        `).join('')}
      </div>

      <aside class="summary">
        <h3>Order Summary</h3>
        <div class="summary-row"><span>Subtotal</span><span>$${subtotal.toFixed(2)}</span></div>
        <div class="summary-row"><span>Shipping ${shipping === 0 ? '· FREE' : ''}</span><span>$${shipping.toFixed(2)}</span></div>
        <div class="summary-row"><span>Tax (7%)</span><span>$${tax.toFixed(2)}</span></div>
        <div class="summary-row total"><span>Total</span><span class="amt">$${total.toFixed(2)}</span></div>

        <form id="checkout-form" style="margin-top: 16px;">
          <div class="form-grid">
            <div class="field full"><label>Full Name</label><input required name="name" placeholder="Alex Rivera"/></div>
            <div class="field full"><label>Email</label><input required type="email" name="email" placeholder="alex@nexus.gg"/></div>
            <div class="field full"><label>Address</label><input required name="address" placeholder="221B Cyber Alley"/></div>
            <div class="field"><label>City</label><input required name="city" placeholder="Neo Tokyo"/></div>
            <div class="field"><label>ZIP</label><input required name="zip" placeholder="00100"/></div>
            <div class="field full">
              <label>Payment method</label>
              <select name="payment">
                <option>Credit / Debit Card</option>
                <option>PayPal</option>
                <option>Crypto (ETH)</option>
                <option>Cash on Delivery</option>
              </select>
            </div>
          </div>
          <button class="btn btn-primary btn-block" style="margin-top:20px;" type="submit">Place Order · $${total.toFixed(2)}</button>
        </form>
      </aside>
    </div>
  `;

  view.querySelectorAll('.cart-line').forEach((line) => {
    const lineId = line.dataset.line;
    line.querySelectorAll('button[data-act]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.act;
        if (act === 'inc') cart.updateQty(lineId, 1);
        if (act === 'dec') cart.updateQty(lineId, -1);
        if (act === 'remove') { cart.remove(lineId); toast('Removed from cart'); }
      });
    });
  });

  document.getElementById('checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const order = {
      id: 'NG-' + Math.random().toString(36).slice(2, 8).toUpperCase() + '-' + Date.now().toString(36).toUpperCase(),
      name: fd.get('name'),
      email: fd.get('email'),
      total,
      items: cart.items(),
      created: new Date().toISOString(),
    };
    try { localStorage.setItem('nexusgear.lastOrder', JSON.stringify(order)); } catch {}
    cart.clear();
    navigate(`/order/${order.id}`);
  });
}

// ---------- ORDER CONFIRMATION ----------
export function renderOrder(id) {
  disposeScene();
  let order = null;
  try { order = JSON.parse(localStorage.getItem('nexusgear.lastOrder') || 'null'); } catch {}

  view.innerHTML = `
    <div class="confirm">
      <div class="check-badge">✓</div>
      <h1>Order Confirmed</h1>
      <p>Your loadout has been queued for launch. A receipt has been sent to your inbox.</p>
      <div class="order-id">${escapeHtml(id)}</div>
      <div style="text-align: left; margin: 24px 0; padding-top: 16px; border-top: 1px dashed var(--border);">
        ${order ? `
          <div class="summary-row"><span>Name</span><span>${escapeHtml(order.name || '')}</span></div>
          <div class="summary-row"><span>Email</span><span>${escapeHtml(order.email || '')}</span></div>
          <div class="summary-row"><span>Items</span><span>${order.items ? order.items.reduce((s, i) => s + i.quantity, 0) : 0}</span></div>
          <div class="summary-row total"><span>Total paid</span><span class="amt">$${(order.total || 0).toFixed(2)}</span></div>
        ` : ''}
      </div>
      <div style="display:flex; gap:12px; justify-content:center;">
        <a href="#/shop" class="btn btn-primary">Keep shopping →</a>
        <a href="#/" class="btn btn-ghost">Home</a>
      </div>
    </div>
  `;
}

// ---------- LOGIN ----------
export function renderLogin() {
  disposeScene();
  view.innerHTML = `
    <div class="auth-container">
      <div class="auth-box">
        <div class="auth-header">
          <div class="logo">NEXUS<span>GEAR</span></div>
          <h1>Login</h1>
          <p>Access your gaming headquarters</p>
        </div>

        <div class="auth-demo-note">
          Demo account: test@example.com / password123
        </div>

        <form class="auth-form" id="login-form">
          <div id="error-msg" class="form-error"></div>

          <div class="form-group">
            <label for="login-email">Email Address</label>
            <input type="email" id="login-email" placeholder="your@email.com" required />
          </div>

          <div class="form-group">
            <label for="login-password">Password</label>
            <input type="password" id="login-password" placeholder="••••••••" required />
          </div>

          <button type="submit" class="auth-submit">Login</button>
        </form>

        <div class="auth-divider"></div>

        <div class="auth-footer">
          Don't have an account? <a href="#/register">Create one</a>
        </div>
      </div>
    </div>
  `;

  const form = document.getElementById('login-form');
  const errorMsg = document.getElementById('error-msg');
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorMsg.classList.remove('show');

    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    try {
      const { auth } = await import('./auth.js');
      auth.login(email, password);
      navigate('/');
    } catch (err) {
      errorMsg.textContent = err.message;
      errorMsg.classList.add('show');
    }
  });
}

// ---------- REGISTER ----------
export function renderRegister() {
  disposeScene();
  view.innerHTML = `
    <div class="auth-container">
      <div class="auth-box">
        <div class="auth-header">
          <div class="logo">NEXUS<span>GEAR</span></div>
          <h1>Register</h1>
          <p>Join the gaming revolution</p>
        </div>

        <form class="auth-form" id="register-form">
          <div id="error-msg" class="form-error"></div>

          <div class="form-group">
            <label for="reg-username">Username</label>
            <input type="text" id="reg-username" placeholder="Your username" required />
          </div>

          <div class="form-group">
            <label for="reg-email">Email Address</label>
            <input type="email" id="reg-email" placeholder="your@email.com" required />
          </div>

          <div class="form-group">
            <label for="reg-password">Password</label>
            <input type="password" id="reg-password" placeholder="••••••••" required />
          </div>

          <button type="submit" class="auth-submit">Create Account</button>
        </form>

        <div class="auth-divider"></div>

        <div class="auth-footer">
          Already have an account? <a href="#/login">Login</a>
        </div>
      </div>
    </div>
  `;

  const form = document.getElementById('register-form');
  const errorMsg = document.getElementById('error-msg');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorMsg.classList.remove('show');

    const username = document.getElementById('reg-username').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;

    try {
      const { auth } = await import('./auth.js');
      auth.register(email, password, username);
      navigate('/');
    } catch (err) {
      errorMsg.textContent = err.message;
      errorMsg.classList.add('show');
    }
  });
}