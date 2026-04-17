import { useState } from "react";

function addToCartHelper(cart, product) {
  const existing = cart.find((i) => i.id === product.id || i._id === product._id);
  if (existing) {
    return cart.map((i) =>
      (i.id === product.id || i._id === product._id) ? { ...i, qty: i.qty + 1 } : i
    );
  }
  return [...cart, { ...product, qty: 1 }];
}

export function useCart() {
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      let c = prev;
      for (let i = 0; i < qty; i++) c = addToCartHelper(c, product);
      return c;
    });
    setDrawerOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev.map((i) =>
        (i.id === id || i._id === id) ? { ...i, qty: Math.max(1, i.qty + delta) } : i
      )
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id && i._id !== id));
  };

  const clearCart = () => setCart([]);

  return {
    cart, cartCount, cartTotal,
    drawerOpen, setDrawerOpen,
    addToCart, updateQty, removeItem, clearCart,
  };
}
