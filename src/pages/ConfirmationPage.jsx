export default function ConfirmationPage({ order, go }) {
  const deliveryDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 6);
    return d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
  };

  const confTotal = order.items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <main style={{ background: "var(--cream)", minHeight: "80vh" }}>
      {/* Hero */}
      <div style={{ background: "var(--earth)", padding: "4rem 2.5rem", textAlign: "center" }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "var(--clay)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem", fontSize: "1.8rem", color: "var(--warm)" }}>✓</div>
        <p style={{ fontSize: ".68rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--clay)", fontWeight: 500, marginBottom: ".75rem" }}>Order Confirmed</p>
        <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2.2rem,5vw,3.5rem)", fontWeight: 400, color: "var(--cream)", lineHeight: 1.15, marginBottom: "1rem" }}>
          Thank you for choosing<br /><em style={{ fontStyle: "italic", color: "var(--clay)" }}>Twacha</em>
        </h1>
        <p style={{ fontSize: ".95rem", color: "rgba(247,241,230,.65)", fontWeight: 300, maxWidth: 460, margin: "0 auto 1.5rem" }}>
          Your order has been placed successfully. We'll get it packed and on its way to you soon.
        </p>
        <div style={{ display: "inline-block", background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.12)", borderRadius: 3, padding: ".75rem 2rem" }}>
          <span style={{ fontSize: ".72rem", letterSpacing: ".12em", textTransform: "uppercase", color: "rgba(247,241,230,.5)", marginRight: ".75rem" }}>Order ID</span>
          <span style={{ fontFamily: "var(--serif)", fontSize: "1.2rem", color: "var(--clay)", fontWeight: 500 }}>{order.ref}</span>
        </div>
      </div>

      <div style={{ maxWidth: 780, margin: "0 auto", padding: "3rem 2.5rem" }}>
        {/* Delivery timeline */}
        <div style={{ background: "var(--warm)", border: "1px solid var(--stone)", borderRadius: 3, padding: "1.75rem", marginBottom: "1.5rem" }}>
          <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.3rem", fontWeight: 500, color: "var(--earth)", marginBottom: "1.25rem" }}>Delivery Timeline</h3>
          <div style={{ display: "flex", alignItems: "flex-start", position: "relative" }}>
            {[
              { label: "Order Placed",  sub: "Right now",          done: true  },
              { label: "Being Packed",  sub: "Within 24 hrs",      done: false },
              { label: "Dispatched",    sub: "1–2 business days",  done: false },
              { label: "Delivered",     sub: deliveryDate(),        done: false },
            ].map((step, i, arr) => (
              <div key={i} style={{ flex: 1, textAlign: "center", position: "relative" }}>
                {i < arr.length - 1 && (
                  <div style={{ position: "absolute", top: 14, left: "50%", right: "-50%", height: 2, background: step.done ? "var(--clay)" : "var(--stone)", zIndex: 0 }} />
                )}
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: step.done ? "var(--clay)" : "var(--stone)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto .75rem", position: "relative", zIndex: 1 }}>
                  <span style={{ fontSize: ".7rem", color: "var(--warm)", fontWeight: 500 }}>{step.done ? "✓" : i + 1}</span>
                </div>
                <p style={{ fontSize: ".75rem", fontWeight: 500, color: step.done ? "var(--clay)" : "var(--earth-lt)", marginBottom: ".2rem" }}>{step.label}</p>
                <p style={{ fontSize: ".68rem", color: "var(--earth-lt)", fontWeight: 300, lineHeight: 1.4 }}>{step.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Order items */}
        <div style={{ background: "var(--warm)", border: "1px solid var(--stone)", borderRadius: 3, padding: "1.75rem", marginBottom: "1.5rem" }}>
          <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.3rem", fontWeight: 500, color: "var(--earth)", marginBottom: "1.25rem" }}>Items Ordered</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: ".9rem" }}>
            {order.items.map((item, i) => (
              <div key={i} style={{ display: "flex", gap: "1rem", alignItems: "center", paddingBottom: ".9rem", borderBottom: "1px solid var(--cream-dk)" }}>
                <div style={{ width: 56, height: 56, background: item.bg, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.3rem", color: "rgba(58,39,25,.22)", flexShrink: 0 }}>{item.icon}</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: "var(--serif)", fontSize: "1rem", fontWeight: 500, color: "var(--earth)", marginBottom: ".2rem" }}>{item.name}</p>
                  <p style={{ fontSize: ".75rem", color: "var(--earth-lt)", fontWeight: 300 }}>{item.size} · Qty: {item.qty}</p>
                </div>
                <span style={{ fontFamily: "var(--serif)", fontSize: "1rem", fontWeight: 500, color: "var(--earth)" }}>₹{item.price * item.qty}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: ".25rem" }}>
              <span style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", fontWeight: 500, color: "var(--earth)" }}>Total Paid on Delivery</span>
              <span style={{ fontFamily: "var(--serif)", fontSize: "1.2rem", fontWeight: 500, color: "var(--clay)" }}>₹{confTotal}</span>
            </div>
          </div>
        </div>

        {/* What's next */}
        <div style={{ background: "var(--sage-lt)", borderRadius: 3, padding: "1.5rem 1.75rem", marginBottom: "2rem" }}>
          <h4 style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", fontWeight: 500, color: "var(--earth)", marginBottom: ".75rem" }}>What happens next?</h4>
          {[
            "We'll send a confirmation SMS to your registered phone number",
            "Your order will be packed within 24 hours by our team",
            "Our delivery partner will call before arriving",
            "Pay in cash when your order is delivered — exact change appreciated!",
          ].map((t, i) => (
            <div key={i} style={{ display: "flex", gap: ".6rem", alignItems: "flex-start", marginBottom: ".5rem" }}>
              <span style={{ color: "var(--sage)", fontSize: ".8rem", marginTop: "2px" }}>✓</span>
              <span style={{ fontSize: ".82rem", color: "var(--earth-lt)", fontWeight: 300, lineHeight: 1.6 }}>{t}</span>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <button className="btn-p" onClick={() => go("home")}>Continue Shopping</button>
          <button className="btn-g">Track My Order</button>
        </div>
      </div>
    </main>
  );
}
