import { useState } from "react";
import { useCart } from "./hooks/useCart";

import Nav              from "./components/Nav";
import Footer           from "./components/Footer";
import CartDrawer       from "./components/CartDrawer";

import HomePage         from "./pages/HomePage";
import CategoriesPage   from "./pages/CategoriesPage";
import ProductDetail    from "./pages/ProductDetail";
import CartPage         from "./pages/CartPage";
import CheckoutPage     from "./pages/CheckoutPage";
import ConfirmationPage from "./pages/ConfirmationPage";

export default function App() {
  const [page, setPage]           = useState("home");
  const [filter, setFilter]       = useState("all");
  const [selProduct, setSelProduct] = useState(null);
  const [orderRef, setOrderRef]   = useState(null);

  const {
    cart, cartCount, cartTotal,
    drawerOpen, setDrawerOpen,
    addToCart, updateQty, removeItem, clearCart,
  } = useCart();

  // ── Navigation ─────────────────────────────────────────────────────────────
  const go = (p, product = null) => {
    setPage(p);
    if (p !== "pdp") setFilter("all");
    if (product) setSelProduct(product);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  // ── Place order ────────────────────────────────────────────────────────────
  const placeOrder = (address) => {
    const ref = "TWC" + Math.floor(100000 + Math.random() * 900000);
    setOrderRef({ ref, items: [...cart], address });
    clearCart();
    go("confirmation");
  };

  // ── Shared props ───────────────────────────────────────────────────────────
  const cartProps = {
    cart,
    total: cartTotal,
    updateQty,
    removeItem,
  };

  return (
    <>
      {/* Navigation */}
      <Nav
        page={page}
        go={go}
        cartCount={cartCount}
        onCartClick={() => setDrawerOpen(true)}
      />

      {/* Cart drawer (slides in from right) */}
      {drawerOpen && (
        <CartDrawer
          {...cartProps}
          onClose={() => setDrawerOpen(false)}
          go={go}
        />
      )}

      {/* Pages */}
      {page === "home" && (
        <HomePage go={go} />
      )}

      {page === "categories" && (
        <CategoriesPage
          go={go}
          filter={filter}
          setFilter={setFilter}
          onAddToCart={addToCart}
        />
      )}

      {page === "pdp" && selProduct && (
        <ProductDetail
          product={selProduct}
          go={go}
          onAddToCart={addToCart}
        />
      )}

      {page === "cart" && (
        <CartPage
          {...cartProps}
          go={go}
        />
      )}

      {page === "checkout" && (
        <CheckoutPage
          {...cartProps}
          go={go}
          onPlaceOrder={placeOrder}
        />
      )}

      {page === "confirmation" && orderRef && (
        <ConfirmationPage
          order={orderRef}
          go={go}
        />
      )}

      {/* Footer (hidden on confirmation page for clean UX) */}
      {page !== "confirmation" && (
        <Footer go={go} />
      )}
    </>
  );
}
