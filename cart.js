// Cart with localStorage persistence
const KEY = 'nexusgear.cart.v1';

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function write(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
  document.dispatchEvent(new CustomEvent('cart:updated'));
}

export const cart = {
  items() { return read(); },

  add(product, opts) {
    const items = read();
    const addonTotal = opts.addonIds.reduce((s, id) => {
      const a = product.addons.find((x) => x.id === id);
      return s + (a ? a.price : 0);
    }, 0);
    const unitPrice = product.price + addonTotal;
    const lineId = `${product.id}|${opts.color}|${opts.rgbColor}|${[...opts.addonIds].sort().join(',')}`;
    const existing = items.find((i) => i.lineId === lineId);
    if (existing) {
      existing.quantity += opts.quantity || 1;
    } else {
      items.push({
        lineId,
        productId: product.id,
        name: product.name,
        image: product.image,
        category: product.category,
        color: opts.color,
        rgbColor: opts.rgbColor,
        addonIds: opts.addonIds,
        addonNames: opts.addonIds.map((id) => (product.addons.find((a) => a.id === id) || {}).name).filter(Boolean),
        unitPrice,
        quantity: opts.quantity || 1,
      });
    }
    write(items);
  },

  remove(lineId) {
    write(read().filter((i) => i.lineId !== lineId));
  },

  updateQty(lineId, delta) {
    const items = read().map((i) => i.lineId === lineId ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i)
                        .filter((i) => i.quantity > 0);
    write(items);
  },

  clear() { write([]); },

  count() { return read().reduce((s, i) => s + i.quantity, 0); },

  subtotal() { return read().reduce((s, i) => s + i.unitPrice * i.quantity, 0); },
};

export function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2200);
}
