import { useState, useEffect } from "react";
import { getProductsByCategory } from "../api";
import ProductCard from "../components/ProductCard";
import StarRating from "../components/StarRating";

const CATS_META = {
  face:     { name: "Face Care",       ac: "#B35E28" },
  body:     { name: "Body Care",       ac: "#658A64" },
  hair:     { name: "Hair Care",       ac: "#8A6B4A" },
  mens:     { name: "Men's Grooming",  ac: "#4A6B8A" },
  wellness: { name: "Wellness",        ac: "#8A4A4A" },
};

function Skeleton() {
  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "3rem 2.5rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem" }}>
        <div>
          <div className="skeleton" style={{ height: 460, borderRadius: 4, marginBottom: "1rem" }} />
          <div style={{ display: "flex", gap: ".75rem" }}>
            {[1,2,3,4].map(i => <div key={i} className="skeleton" style={{ flex: 1, height: 80, borderRadius: 3 }} />)}
          </div>
        </div>
        <div>
          <div className="skeleton" style={{ height: 14, width: 120, marginBottom: "1rem" }} />
          <div className="skeleton" style={{ height: 36, width: "85%", marginBottom: ".75rem" }} />
          <div className="skeleton" style={{ height: 36, width: "65%", marginBottom: "1.5rem" }} />
          <div className="skeleton" style={{ height: 16, width: 160, marginBottom: "1.5rem" }} />
          <div className="skeleton" style={{ height: 28, width: 100, marginBottom: "1.5rem" }} />
          <div className="skeleton" style={{ height: 80, marginBottom: "1.75rem" }} />
          <div style={{ display: "flex", gap: ".5rem", marginBottom: "2rem" }}>
            {[1,2,3,4].map(i => <div key={i} className="skeleton" style={{ height: 28, width: 100, borderRadius: 2 }} />)}
          </div>
          <div className="skeleton" style={{ height: 48, marginBottom: "1rem" }} />
          <div className="skeleton" style={{ height: 48 }} />
        </div>
      </div>
    </div>
  );
}

export default function ProductDetail({ product: p, go, onAddToCart }) {
  const [qty, setQty]       = useState(1);
  const [thumb, setThumb]   = useState(0);
  const [added, setAdded]   = useState(false);
  const [open, setOpen]     = useState("ingredients");
  const [related, setRelated] = useState([]);

  const cat = CATS_META[p.catId] || {};
  const thumbBgs    = [p.bg, "#F7F1E6", p.bg + "CC", "#EDE4D0"];
  const thumbLabels = ["Front", "Back", "Detail", "Lifestyle"];

  useEffect(() => {
    if (p.catId) {
      getProductsByCategory(p.catId)
        .then((prods) => setRelated(prods.filter((x) => (x._id || x.id) !== (p._id || p.id)).slice(0, 4)))
        .catch(() => {});
    }
  }, [p.catId, p._id, p.id]);

  const toggle = (k) => setOpen(open === k ? null : k);

  const accordions = [
    {
      key: "ingredients", label: "Key Ingredients",
      content: (
        <div style={{ paddingTop: ".75rem", paddingBottom: "1.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          {(p.ingredients || []).map((ing, i) => (
            <div key={i} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
              <div style={{ width: 36, height: 36, background: p.bg, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: cat.ac || "var(--clay)" }}>{p.icon}</div>
              <div>
                <p style={{ fontSize: ".88rem", fontWeight: 500, color: "var(--earth)", marginBottom: ".2rem" }}>{ing.name}</p>
                <p style={{ fontSize: ".82rem", color: "var(--earth-lt)", fontWeight: 300, lineHeight: 1.6 }}>{ing.benefit}</p>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      key: "howtouse", label: "How to Use",
      content: (
        <div style={{ paddingTop: ".75rem", paddingBottom: "1.5rem" }}>
          {(p.howToUse || []).map((step, i) => (
            <div key={i} style={{ display: "flex", gap: "1rem", alignItems: "flex-start", marginBottom: ".9rem" }}>
              <div style={{ width: 24, height: 24, borderRadius: "50%", border: "1px solid var(--clay)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".68rem", color: "var(--clay)", fontWeight: 500, flexShrink: 0 }}>{i + 1}</div>
              <p style={{ fontSize: ".88rem", color: "var(--earth-lt)", lineHeight: 1.65, fontWeight: 300, paddingTop: "2px" }}>{step}</p>
            </div>
          ))}
        </div>
      ),
    },
    {
      key: "skintypes", label: "Skin Type Suitability",
      content: (
        <div style={{ paddingTop: ".75rem", paddingBottom: "1.5rem", display: "flex", gap: ".6rem", flexWrap: "wrap" }}>
          {(p.skinTypes || []).map((s, i) => (
            <span key={i} style={{ background: p.bg, color: cat.ac || "var(--clay)", fontSize: ".75rem", padding: ".4rem .9rem", borderRadius: "2px", fontWeight: 500 }}>{s}</span>
          ))}
        </div>
      ),
    },
  ];

  return (
    <main>
      {/* Breadcrumb */}
      <div style={{ background: "var(--warm)", borderBottom: "1px solid var(--cream-dk)", padding: ".8rem 2.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", gap: ".5rem", alignItems: "center", flexWrap: "wrap" }}>
          {[["Home","home"],["Categories","categories"],[cat.name,"categories"],[p.name, null]].map(([label, pg], i, arr) => (
            <span key={i} style={{ display: "flex", alignItems: "center", gap: ".5rem" }}>
              {pg
                ? <button onClick={() => go(pg)} style={{ fontSize: ".72rem", color: "var(--clay)", background: "none", border: "none", cursor: "pointer", fontFamily: "var(--sans)" }}>{label}</button>
                : <span style={{ fontSize: ".72rem", color: "var(--earth-lt)", fontWeight: 300 }}>{label}</span>
              }
              {i < arr.length - 1 && <span style={{ fontSize: ".72rem", color: "var(--stone)" }}>›</span>}
            </span>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "3rem 2.5rem" }}>
        <div className="pdp-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }}>

          {/* Gallery */}
          <div style={{ position: "sticky", top: 80 }}>
            <div style={{ background: thumbBgs[thumb], borderRadius: 4, height: 460, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem", position: "relative", overflow: "hidden" }}>
              {p.badge && (
                <div style={{ position: "absolute", top: "1.5rem", left: "1.5rem", background: p.badge === "Premium" ? "var(--earth)" : "var(--clay)", color: "var(--warm)", fontSize: ".68rem", letterSpacing: ".12em", textTransform: "uppercase", padding: ".3rem .8rem", borderRadius: 1, fontWeight: 500 }}>{p.badge}</div>
              )}
              <div style={{ fontFamily: "var(--serif)", fontSize: "10rem", color: `${cat.ac || "#B35E28"}20`, lineHeight: 1, userSelect: "none", position: "absolute" }}>{p.icon}</div>
              <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
                <div style={{ fontSize: "4rem", color: cat.ac || "var(--clay)", opacity: .45, marginBottom: ".5rem" }}>{p.icon}</div>
                <div style={{ fontFamily: "var(--serif)", fontSize: "1.3rem", color: "var(--earth)", opacity: .35 }}>Twacha</div>
                <div style={{ fontSize: ".65rem", letterSpacing: ".15em", textTransform: "uppercase", color: "var(--earth-lt)", opacity: .4, marginTop: ".3rem" }}>{thumbLabels[thumb]}</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: ".75rem" }}>
              {thumbBgs.map((bg, i) => (
                <div key={i} className={`thumb${thumb === i ? " sel" : ""}`} onClick={() => setThumb(i)} style={{ flex: 1, height: 80, background: bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: ".58rem", letterSpacing: ".1em", textTransform: "uppercase", color: "rgba(58,39,25,.4)" }}>{thumbLabels[i]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: ".6rem", marginBottom: "1rem" }}>
              <button onClick={() => go("categories")} style={{ fontSize: ".68rem", letterSpacing: ".15em", textTransform: "uppercase", color: "var(--clay)", background: "none", border: "none", cursor: "pointer", fontFamily: "var(--sans)" }}>{cat.name}</button>
              <span style={{ color: "var(--stone)" }}>·</span>
              <span style={{ fontSize: ".68rem", letterSpacing: ".1em", textTransform: "uppercase", color: "var(--earth-lt)", fontWeight: 300 }}>{p.size}</span>
            </div>

            <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2rem,4vw,2.8rem)", fontWeight: 400, color: "var(--earth)", lineHeight: 1.15, marginBottom: "1rem" }}>{p.name}</h1>

            <div style={{ display: "flex", alignItems: "center", gap: ".6rem", marginBottom: "1.5rem" }}>
              <StarRating rating={p.rating} />
              <span style={{ fontFamily: "var(--serif)", fontSize: "1.1rem", fontWeight: 500, color: "var(--earth)" }}>{p.rating}</span>
              <span style={{ fontSize: ".8rem", color: "var(--earth-lt)", fontWeight: 300 }}>({p.reviewCount} reviews)</span>
            </div>

            <div style={{ display: "flex", alignItems: "baseline", gap: "1rem", marginBottom: "1.5rem" }}>
              <span style={{ fontFamily: "var(--serif)", fontSize: "2.2rem", fontWeight: 500, color: "var(--earth)" }}>₹{p.price}</span>
              <span style={{ fontSize: ".78rem", color: "var(--earth-lt)", fontWeight: 300 }}>Inclusive of all taxes</span>
            </div>

            <p style={{ fontSize: ".95rem", color: "var(--earth-lt)", lineHeight: 1.75, fontWeight: 300, marginBottom: "1.75rem", paddingBottom: "1.75rem", borderBottom: "1px solid var(--cream-dk)" }}>{p.fullDesc}</p>

            <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap", marginBottom: "2rem" }}>
              {(p.certifications || []).map((c, i) => (
                <span key={i} style={{ fontSize: ".67rem", letterSpacing: ".08em", textTransform: "uppercase", border: "1px solid var(--stone)", color: "var(--earth-lt)", padding: ".3rem .7rem", borderRadius: "2px" }}>{c}</span>
              ))}
            </div>

            <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: ".5rem", border: "1px solid var(--stone)", borderRadius: "2px", padding: ".3rem" }}>
                <button className="qty-btn" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
                <span style={{ width: 32, textAlign: "center", fontSize: ".95rem", fontWeight: 500 }}>{qty}</span>
                <button className="qty-btn" onClick={() => setQty((q) => q + 1)}>+</button>
              </div>
              <button className="btn-p" style={{ flex: 1, padding: ".88rem" }} onClick={() => { onAddToCart(p, qty); setAdded(true); setTimeout(() => setAdded(false), 2000); }}>
                {added ? "✓ Added to Cart" : "Add to Cart"}
              </button>
            </div>

            <button className="btn-g" style={{ width: "100%", padding: ".88rem", marginBottom: "2rem" }}>+ Add to Bundle &amp; Save 20%</button>

            <div style={{ background: "var(--sage-lt)", borderRadius: 3, padding: "1rem 1.25rem", display: "flex", flexDirection: "column", gap: ".5rem" }}>
              {["Free delivery on all orders","Cash on Delivery available","Easy 7-day returns","Ships within 24–48 hours"].map((info, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: ".6rem" }}>
                  <span style={{ color: "var(--sage)", fontSize: ".8rem" }}>✓</span>
                  <span style={{ fontSize: ".8rem", color: "var(--earth-lt)", fontWeight: 300 }}>{info}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Accordions */}
        <div style={{ maxWidth: 700, marginTop: "3.5rem" }}>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "1.8rem", fontWeight: 400, color: "var(--earth)", marginBottom: "1rem" }}>
            Product <em style={{ fontStyle: "italic", color: "var(--clay)" }}>Details</em>
          </h2>
          {accordions.map((acc) => (
            <div key={acc.key}>
              <button className="accordion-hd" onClick={() => toggle(acc.key)}>
                <span style={{ fontFamily: "var(--serif)", fontSize: "1.15rem", fontWeight: 500, color: "var(--earth)" }}>{acc.label}</span>
                <span style={{ fontSize: "1.2rem", color: "var(--clay)", display: "inline-block", transform: open === acc.key ? "rotate(45deg)" : "rotate(0)", transition: "transform .25s" }}>+</span>
              </button>
              {open === acc.key && acc.content}
            </div>
          ))}
          <div style={{ borderTop: "1px solid var(--cream-dk)" }} />
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div style={{ marginTop: "5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <p style={{ fontSize: ".68rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--clay)", fontWeight: 500, marginBottom: ".5rem" }}>You May Also Like</p>
                <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.8rem,3vw,2.4rem)", fontWeight: 400, color: "var(--earth)" }}>
                  More from <em style={{ fontStyle: "italic" }}>{cat.name}</em>
                </h2>
              </div>
              <button className="btn-g" style={{ padding: ".55rem 1.4rem" }} onClick={() => go("categories")}>View All</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: "1.5rem" }}>
              {related.map((rp) => <ProductCard key={rp._id} p={rp} go={go} onAddToCart={onAddToCart} />)}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
