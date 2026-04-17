const CATS_META = {
  face:"Face Care", body:"Body Care", hair:"Hair Care", mens:"Men's Grooming", wellness:"Wellness",
};

export default function CartPage({ cart, go, total, updateQty, removeItem }) {
  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: "3rem 2.5rem" }}>
      <p style={{ fontSize: ".68rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--clay)", fontWeight: 500, marginBottom: ".5rem" }}>Your Order</p>
      <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 400, color: "var(--earth)", marginBottom: "2.5rem" }}>
        Shopping <em style={{ fontStyle: "italic", color: "var(--clay)" }}>Cart</em>
      </h1>

      {cart.length === 0 ? (
        <div style={{ textAlign: "center", padding: "5rem 0" }}>
          <div style={{ fontFamily: "var(--serif)", fontSize: "5rem", color: "var(--stone)", marginBottom: "1.5rem", opacity: .4 }}>◍</div>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "2rem", fontWeight: 400, color: "var(--earth)", marginBottom: "1rem" }}>Your cart is empty</h2>
          <p style={{ fontSize: ".9rem", color: "var(--earth-lt)", fontWeight: 300, marginBottom: "2rem" }}>Discover your perfect skincare ritual</p>
          <button className="btn-p" onClick={() => go("categories")}>Shop Now</button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "3rem", alignItems: "start" }}>
          {/* Line items */}
          <div>
            {cart.map((item) => {
              const itemId = item._id || item.id;
              return (
                <div key={itemId} style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start", padding: "1.5rem 0", borderBottom: "1px solid var(--cream-dk)" }}>
                  <div style={{ width: 90, height: 90, background: item.bg, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "2rem", color: "rgba(58,39,25,.2)" }}>{item.icon}</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontFamily: "var(--serif)", fontSize: "1.15rem", fontWeight: 500, color: "var(--earth)", marginBottom: ".25rem" }}>{item.name}</p>
                    <p style={{ fontSize: ".78rem", color: "var(--earth-lt)", fontWeight: 300, marginBottom: ".75rem" }}>
                      {item.size} · {CATS_META[item.catId] || ""}
                    </p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: ".5rem" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: ".5rem", border: "1px solid var(--stone)", borderRadius: 2, padding: ".2rem" }}>
                        <button className="qty-btn" onClick={() => updateQty(itemId, -1)}>−</button>
                        <span style={{ width: 32, textAlign: "center", fontSize: ".9rem", fontWeight: 500 }}>{item.qty}</span>
                        <button className="qty-btn" onClick={() => updateQty(itemId, 1)}>+</button>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                        <button onClick={() => removeItem(itemId)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: ".72rem", letterSpacing: ".1em", textTransform: "uppercase", color: "var(--earth-lt)", fontFamily: "var(--sans)", textDecoration: "underline" }}>Remove</button>
                        <span style={{ fontFamily: "var(--serif)", fontSize: "1.2rem", fontWeight: 500, color: "var(--earth)" }}>₹{item.price * item.qty}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <div style={{ marginTop: "1.5rem" }}>
              <button className="btn-g" onClick={() => go("categories")}>← Continue Shopping</button>
            </div>
          </div>

          {/* Order summary */}
          <div style={{ background: "var(--warm)", border: "1px solid var(--stone)", borderRadius: 3, padding: "1.75rem", position: "sticky", top: 80 }}>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.4rem", fontWeight: 500, color: "var(--earth)", marginBottom: "1.5rem" }}>Order Summary</h3>
            {cart.map((item) => {
              const itemId = item._id || item.id;
              return (
                <div key={itemId} style={{ display: "flex", justifyContent: "space-between", marginBottom: ".6rem" }}>
                  <span style={{ fontSize: ".82rem", color: "var(--earth-lt)", fontWeight: 300 }}>{item.name} × {item.qty}</span>
                  <span style={{ fontSize: ".82rem", color: "var(--earth)", fontWeight: 500 }}>₹{item.price * item.qty}</span>
                </div>
              );
            })}
            <div style={{ borderTop: "1px solid var(--cream-dk)", margin: "1rem 0", paddingTop: "1rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: ".5rem" }}>
                <span style={{ fontSize: ".82rem", color: "var(--earth-lt)", fontWeight: 300 }}>Subtotal</span>
                <span style={{ fontSize: ".82rem", color: "var(--earth)" }}>₹{total}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: ".5rem" }}>
                <span style={{ fontSize: ".82rem", color: "var(--earth-lt)", fontWeight: 300 }}>Delivery</span>
                <span style={{ fontSize: ".82rem", color: "var(--sage)", fontWeight: 500 }}>Free</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem", paddingTop: "1rem", borderTop: "1px solid var(--cream-dk)" }}>
                <span style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", fontWeight: 500 }}>Total</span>
                <span style={{ fontFamily: "var(--serif)", fontSize: "1.3rem", fontWeight: 500, color: "var(--earth)" }}>₹{total}</span>
              </div>
            </div>
            <button className="btn-p" style={{ width: "100%", padding: ".9rem" }} onClick={() => go("checkout")}>Proceed to Checkout</button>
            <div style={{ marginTop: "1rem", display: "flex", flexDirection: "column", gap: ".4rem" }}>
              {["Cash on Delivery","Free Delivery","Easy 7-day Returns"].map((t) => (
                <div key={t} style={{ display: "flex", gap: ".5rem", alignItems: "center" }}>
                  <span style={{ color: "var(--sage)", fontSize: ".78rem" }}>✓</span>
                  <span style={{ fontSize: ".78rem", color: "var(--earth-lt)", fontWeight: 300 }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
