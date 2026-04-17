const FREE_THRESHOLD = 599;

export default function CartDrawer({ cart, onClose, go, total, updateQty, removeItem }) {
  const remaining = FREE_THRESHOLD - total;

  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <div className="drawer">
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.25rem 1.5rem", borderBottom: "1px solid var(--cream-dk)" }}>
          <span style={{ fontFamily: "var(--serif)", fontSize: "1.4rem", fontWeight: 500, color: "var(--earth)" }}>
            Your Cart{" "}
            {cart.length > 0 && (
              <span style={{ fontSize: "1rem", color: "var(--earth-lt)", fontWeight: 300 }}>
                ({cart.reduce((s, i) => s + i.qty, 0)} items)
              </span>
            )}
          </span>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.4rem", color: "var(--earth-lt)", lineHeight: 1 }}>×</button>
        </div>

        {/* Free shipping nudge */}
        {cart.length > 0 && remaining > 0 && (
          <div style={{ background: "var(--sage-lt)", padding: ".7rem 1.5rem", fontSize: ".78rem", color: "var(--earth-lt)", fontWeight: 300 }}>
            Add <strong style={{ color: "var(--sage)", fontWeight: 500 }}>₹{remaining}</strong> more for free delivery
          </div>
        )}
        {cart.length > 0 && total >= FREE_THRESHOLD && (
          <div style={{ background: "var(--sage-lt)", padding: ".7rem 1.5rem", fontSize: ".78rem", color: "var(--sage)", fontWeight: 500 }}>
            ✓ You've unlocked free delivery!
          </div>
        )}

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "1rem 1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "3rem 0" }}>
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem", opacity: .3 }}>◍</div>
              <p style={{ fontFamily: "var(--serif)", fontSize: "1.2rem", color: "var(--earth-lt)", marginBottom: ".5rem" }}>Your cart is empty</p>
              <p style={{ fontSize: ".82rem", color: "var(--earth-lt)", fontWeight: 300, marginBottom: "1.5rem" }}>Discover your skin ritual</p>
              <button className="btn-p" onClick={() => go("categories")}>Shop Now</button>
            </div>
          ) : (
            cart.map((item) => {
              const itemId = item._id || item.id;
              return (
                <div key={itemId} style={{ display: "flex", gap: ".9rem", alignItems: "flex-start", paddingBottom: "1rem", borderBottom: "1px solid var(--cream-dk)" }}>
                  <div style={{ width: 64, height: 64, background: item.bg, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "1.5rem", color: "rgba(58,39,25,.25)" }}>{item.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: "var(--serif)", fontSize: ".95rem", fontWeight: 500, color: "var(--earth)", lineHeight: 1.3, marginBottom: ".2rem" }}>{item.name}</p>
                    <p style={{ fontSize: ".75rem", color: "var(--earth-lt)", fontWeight: 300, marginBottom: ".5rem" }}>{item.size}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: ".4rem", border: "1px solid var(--stone)", borderRadius: 2, padding: ".15rem" }}>
                        <button className="qty-btn" style={{ width: 28, height: 28 }} onClick={() => updateQty(itemId, -1)}>−</button>
                        <span style={{ width: 24, textAlign: "center", fontSize: ".85rem", fontWeight: 500 }}>{item.qty}</span>
                        <button className="qty-btn" style={{ width: 28, height: 28 }} onClick={() => updateQty(itemId, 1)}>+</button>
                      </div>
                      <span style={{ fontFamily: "var(--serif)", fontSize: "1rem", fontWeight: 500, color: "var(--earth)" }}>₹{item.price * item.qty}</span>
                    </div>
                  </div>
                  <button onClick={() => removeItem(itemId)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--stone)", fontSize: "1.1rem", lineHeight: 1, flexShrink: 0, marginTop: "2px" }}>×</button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: "1.25rem 1.5rem", borderTop: "1px solid var(--cream-dk)", display: "flex", flexDirection: "column", gap: ".75rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: ".82rem", color: "var(--earth-lt)", fontWeight: 300 }}>Subtotal</span>
              <span style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", fontWeight: 500, color: "var(--earth)" }}>₹{total}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: ".82rem", color: "var(--earth-lt)", fontWeight: 300 }}>Delivery</span>
              <span style={{ fontSize: ".82rem", color: "var(--sage)", fontWeight: 500 }}>Free</span>
            </div>
            <div style={{ borderTop: "1px solid var(--cream-dk)", paddingTop: ".75rem", display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontFamily: "var(--serif)", fontSize: "1rem", fontWeight: 500 }}>Total</span>
              <span style={{ fontFamily: "var(--serif)", fontSize: "1.3rem", fontWeight: 500, color: "var(--earth)" }}>₹{total}</span>
            </div>
            <button className="btn-p" style={{ width: "100%", padding: ".85rem" }} onClick={() => go("checkout")}>Proceed to Checkout</button>
            <button onClick={() => go("cart")} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "var(--sans)", fontSize: ".72rem", letterSpacing: ".1em", textTransform: "uppercase", color: "var(--earth-lt)", textDecoration: "underline" }}>
              View Full Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
