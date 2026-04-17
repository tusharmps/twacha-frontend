import { useState } from "react";
import StarRating from "./StarRating";

export default function ProductCard({ p, go, onAddToCart }) {
  const [added, setAdded] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(p, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    } else {
      go("pdp", p);
    }
  };

  // Support both _id (MongoDB) and id (legacy)
  const productId = p._id || p.id;

  return (
    <div className="prod-card" onClick={() => go("pdp", p)}>
      {/* Image placeholder */}
      <div style={{ height: 180, background: p.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative" }}>
        {p.badge && (
          <div style={{ position: "absolute", top: "1rem", left: "1rem", background: p.badge === "Premium" ? "var(--earth)" : "var(--clay)", color: "var(--warm)", fontSize: ".6rem", letterSpacing: ".12em", textTransform: "uppercase", padding: ".22rem .65rem", borderRadius: 1, fontWeight: 500 }}>
            {p.badge}
          </div>
        )}
        <div style={{ fontSize: "3rem", color: "rgba(58,39,25,.18)", marginBottom: ".5rem" }}>{p.icon}</div>
        <div style={{ fontSize: ".62rem", letterSpacing: ".1em", textTransform: "uppercase", color: "rgba(58,39,25,.35)" }}>Twacha</div>
      </div>

      {/* Info */}
      <div style={{ padding: "1.25rem", display: "flex", flexDirection: "column", flex: 1 }}>
        <h4 style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", fontWeight: 500, color: "var(--earth)", marginBottom: ".3rem", lineHeight: 1.3 }}>{p.name}</h4>
        <div style={{ display: "flex", alignItems: "center", gap: ".4rem", marginBottom: ".5rem" }}>
          <StarRating rating={p.rating} />
          <span style={{ fontSize: ".72rem", color: "var(--earth-lt)", fontWeight: 300 }}>({p.reviewCount})</span>
        </div>
        <p style={{ fontSize: ".78rem", color: "var(--earth-lt)", lineHeight: 1.65, fontWeight: 300, marginBottom: "1rem", flex: 1 }}>{p.desc}</p>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--serif)", fontSize: "1.2rem", fontWeight: 500, color: "var(--earth)" }}>₹{p.price}</span>
          <button className="btn-p" style={{ padding: ".45rem 1rem", fontSize: ".65rem" }} onClick={handleAdd}>
            {added ? "✓ Added" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
