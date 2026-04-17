import { useState } from "react";

export default function CheckoutPage({ cart, go, total, onPlaceOrder }) {
  const [form, setForm] = useState({ name:"", phone:"", email:"", flat:"", street:"", city:"", pincode:"", state:"", note:"" });
  const [errors, setErrors] = useState({});

  const REQ = ["name","phone","email","flat","street","city","pincode","state"];

  const validate = () => {
    const e = {};
    REQ.forEach((k) => { if (!form[k].trim()) e[k] = true; });
    if (form.phone && !/^\d{10}$/.test(form.phone.trim()))       e.phone   = true;
    if (form.email && !/\S+@\S+\.\S+/.test(form.email.trim()))   e.email   = true;
    if (form.pincode && !/^\d{6}$/.test(form.pincode.trim()))    e.pincode = true;
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const set = (k, v) => { setForm((f) => ({ ...f, [k]: v })); if (errors[k]) setErrors((e) => ({ ...e, [k]: false })); };

  const handleSubmit = () => { if (validate() && cart.length > 0) onPlaceOrder(form); };

  const Field = ({ label, k, placeholder, half, textarea }) => (
    <div style={{ gridColumn: half ? "span 1" : "span 2" }}>
      <label className="lbl">
        {label}{REQ.includes(k) && <span style={{ color: "var(--clay)" }}> *</span>}
      </label>
      {textarea
        ? <textarea className="inp" rows={2} placeholder={placeholder} value={form[k]} onChange={(e) => set(k, e.target.value)} style={{ resize: "vertical" }} />
        : <input className={`inp${errors[k] ? " err" : ""}`} placeholder={placeholder} value={form[k]} onChange={(e) => set(k, e.target.value)} />
      }
      {errors[k] && (
        <span style={{ fontSize: ".72rem", color: "#C0392B", marginTop: ".3rem", display: "block" }}>
          Required{k==="phone"?" (10 digits)":k==="email"?" (valid email)":k==="pincode"?" (6 digits)":""}
        </span>
      )}
    </div>
  );

  return (
    <main>
      {/* Breadcrumb */}
      <div style={{ background: "var(--warm)", borderBottom: "1px solid var(--cream-dk)", padding: ".8rem 2.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", gap: ".5rem", alignItems: "center" }}>
          {[["Home","home"],["Cart","cart"],["Checkout",null]].map(([l, p], i, arr) => (
            <span key={i} style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
              {p ? <button onClick={() => go(p)} style={{ fontSize: ".72rem", color: "var(--clay)", background: "none", border: "none", cursor: "pointer", fontFamily: "var(--sans)" }}>{l}</button>
                 : <span style={{ fontSize: ".72rem", color: "var(--earth-lt)", fontWeight: 300 }}>{l}</span>}
              {i < arr.length - 1 && <span style={{ fontSize: ".72rem", color: "var(--stone)" }}>›</span>}
            </span>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "3rem 2.5rem" }}>
        <p style={{ fontSize: ".68rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--clay)", fontWeight: 500, marginBottom: ".5rem" }}>Almost there</p>
        <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 400, color: "var(--earth)", marginBottom: "2.5rem" }}>
          Complete your <em style={{ fontStyle: "italic", color: "var(--clay)" }}>Order</em>
        </h1>

        <div className="co-grid" style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: "3rem", alignItems: "start" }}>
          {/* Address form */}
          <div>
            <div style={{ background: "var(--warm)", border: "1px solid var(--stone)", borderRadius: 3, padding: "1.75rem", marginBottom: "1.5rem" }}>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.3rem", fontWeight: 500, color: "var(--earth)", marginBottom: "1.5rem" }}>Delivery Address</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                <Field label="Full Name"                       k="name"    placeholder="Rohan Sharma" />
                <Field label="Phone Number"                    k="phone"   placeholder="9876543210" half />
                <Field label="Email Address"                   k="email"   placeholder="rohan@email.com" half />
                <Field label="Flat / House No. / Building"     k="flat"    placeholder="Flat 4B, Sunrise Apartments" />
                <Field label="Street / Area / Locality"        k="street"  placeholder="MG Road, Andheri West" />
                <Field label="City"                            k="city"    placeholder="Mumbai" half />
                <Field label="Pincode"                         k="pincode" placeholder="400053" half />
                <Field label="State"                           k="state"   placeholder="Maharashtra" half />
                <div style={{ gridColumn: "span 2" }}>
                  <label className="lbl">Delivery Instructions <span style={{ color: "var(--stone)", fontWeight: 300, textTransform: "none", letterSpacing: 0 }}>(optional)</span></label>
                  <textarea className="inp" rows={2} placeholder="Leave at door, call before delivery, etc." value={form.note} onChange={(e) => set("note", e.target.value)} style={{ resize: "vertical" }} />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div style={{ background: "var(--warm)", border: "1px solid var(--stone)", borderRadius: 3, padding: "1.75rem" }}>
              <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.3rem", fontWeight: 500, color: "var(--earth)", marginBottom: "1.25rem" }}>Payment Method</h3>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", background: "var(--sage-lt)", border: "1.5px solid var(--sage)", borderRadius: 3, padding: "1rem 1.25rem" }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", border: "2px solid var(--sage)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--sage)" }} />
                </div>
                <div>
                  <p style={{ fontSize: ".88rem", fontWeight: 500, color: "var(--earth)", marginBottom: ".15rem" }}>Cash on Delivery</p>
                  <p style={{ fontSize: ".78rem", color: "var(--earth-lt)", fontWeight: 300 }}>Pay when your order arrives at your door</p>
                </div>
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div style={{ background: "var(--warm)", border: "1px solid var(--stone)", borderRadius: 3, padding: "1.75rem", position: "sticky", top: 80 }}>
            <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.4rem", fontWeight: 500, color: "var(--earth)", marginBottom: "1.25rem" }}>Order Summary</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: ".85rem", marginBottom: "1.25rem" }}>
              {cart.map((item) => {
                const itemId = item._id || item.id;
                return (
                  <div key={itemId} style={{ display: "flex", gap: ".85rem", alignItems: "center" }}>
                    <div style={{ width: 46, height: 46, background: item.bg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.1rem", color: "rgba(58,39,25,.25)", flexShrink: 0 }}>{item.icon}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: ".82rem", fontWeight: 500, color: "var(--earth)", lineHeight: 1.3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</p>
                      <p style={{ fontSize: ".72rem", color: "var(--earth-lt)", fontWeight: 300 }}>Qty: {item.qty} · {item.size}</p>
                    </div>
                    <span style={{ fontSize: ".88rem", fontWeight: 500, color: "var(--earth)", flexShrink: 0 }}>₹{item.price * item.qty}</span>
                  </div>
                );
              })}
            </div>
            <div style={{ borderTop: "1px solid var(--cream-dk)", paddingTop: "1rem", display: "flex", flexDirection: "column", gap: ".5rem", marginBottom: "1.25rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: ".82rem", color: "var(--earth-lt)", fontWeight: 300 }}>Subtotal</span>
                <span style={{ fontSize: ".82rem", color: "var(--earth)" }}>₹{total}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: ".82rem", color: "var(--earth-lt)", fontWeight: 300 }}>Delivery</span>
                <span style={{ fontSize: ".82rem", color: "var(--sage)", fontWeight: 500 }}>Free</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid var(--cream-dk)", paddingTop: ".75rem", marginTop: ".25rem" }}>
                <span style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", fontWeight: 500 }}>Total</span>
                <span style={{ fontFamily: "var(--serif)", fontSize: "1.3rem", fontWeight: 500, color: "var(--earth)" }}>₹{total}</span>
              </div>
            </div>
            <button className="btn-p" style={{ width: "100%", padding: ".9rem", fontSize: ".75rem" }} onClick={handleSubmit}>
              Place Order — ₹{total}
            </button>
            <p style={{ fontSize: ".72rem", color: "var(--earth-lt)", fontWeight: 300, textAlign: "center", marginTop: ".75rem", lineHeight: 1.6 }}>
              By placing this order you agree to our Terms &amp; Conditions. Payment is collected on delivery.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
