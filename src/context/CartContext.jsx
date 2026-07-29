import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();
const CART_KEY = 'nexusgear.cart.v2';

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const addToCart = (product, config = {}) => {
    const {
      color = product.colors[0],
      rgbColor = product.rgbColors[0],
      engraving = '',
      addonIds = [],
      quantity = 1,
      switchType = null,
      keyZoneColors = null
    } = config;

    const addonTotal = addonIds.reduce((sum, id) => {
      const addon = product.addons.find((a) => a.id === id);
      return sum + (addon ? addon.price : 0);
    }, 0);

    const unitPrice = product.price + addonTotal;
    const lineId = `${product.id}-${color.hex}-${rgbColor}-${engraving}-${switchType || 'def'}-${addonIds.sort().join(',')}`;

    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.lineId === lineId);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prev,
          {
            lineId,
            productId: product.id,
            name: product.name,
            image: product.image,
            category: product.category,
            color,
            rgbColor,
            engraving,
            switchType,
            keyZoneColors,
            addonIds,
            addonNames: addonIds.map((id) => product.addons.find((a) => a.id === id)?.name).filter(Boolean),
            unitPrice,
            quantity
          }
        ];
      }
    });

    const switchLabel = switchType ? ` [${switchType.toUpperCase()} Switches]` : '';
    showToast(`Added ${product.name}${switchLabel} to Cart!`, 'success');
  };

  const removeFromCart = (lineId) => {
    setItems((prev) => prev.filter((i) => i.lineId !== lineId));
    showToast('Item removed from cart', 'info');
  };

  const updateQuantity = (lineId, delta) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.lineId === lineId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        count,
        subtotal,
        toasts,
        showToast
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
