import { useState, useEffect } from "react";
import { getCategories, getProductsByCategory } from "../api";
import ProductCard from "../components/ProductCard";

function ProductSkeleton() {
  return (
    <div style={{ background: "var(--warm)", borderRadius: 3, overflow: "hidden", border: "1px solid var(--stone)" }}>
      <div className="skeleton" style={{ height: 180 }} />
      <div style={{ padding: "1.25rem" }}>
        <div className="skeleton" style={{ height: 18, width: "80%", marginBottom: ".6rem" }} />
        <div className="skeleton" style={{ height: 12, width: "50%", marginBottom: ".8rem" }} />
        <div className="skeleton" style={{ height: 12, width: "95%", marginBottom: ".4rem" }} />
        <div className="skeleton" style={{ height: 12, width: "80%", marginBottom: "1rem" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="skeleton" style={{ height: 22, width: 60 }} />
          <div className="skeleton" style={{ height: 34, width: 90, borderRadius: 2 }} />
        </div>
      </div>
    </div>
  );
}

function ErrorState({ message, onRetry }) {
  return (
    <div style={{ textAlign: "center", padding: "4rem 2rem", background: "var(--warm)", borderRadius: 3, border: "1px solid var(--stone)" }}>
      <div style={{ fontSize: "2rem", marginBottom: "1rem", opacity: .35 }}>◍</div>
      <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.4rem", fontWeight: 400, color: "var(--earth)", marginBottom: ".6rem" }}>Couldn't load products</h3>
      <p style={{ fontSize: ".85rem", color: "var(--earth-lt)", fontWeight: 300, marginBottom: "1.5rem", maxWidth: 360, margin: "0 auto 1.5rem" }}>
        {message || "Please make sure the Twacha API is running on localhost:5000."}
      </p>
      <button className="btn-g" onClick={onRetry}>Try Again</button>
    </div>
  );
}

function CategorySection({ cat, go, onAddToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = () => {
    setLoading(true); setError(null);
    getProductsByCategory(cat.id)
      .then(setProducts)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [cat.id]);

  return (
    <section style={{ marginBottom: "5rem" }}>
      {/* Category header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem", paddingBottom: "1.5rem", borderBottom: "1px solid var(--cream-dk)", flexWrap: "wrap", gap: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
          <div style={{ width: 52, height: 52, background: cat.bg, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem", color: cat.ac, flexShrink: 0 }}>{cat.icon}</div>
          <div>
            <p style={{ fontSize: ".65rem", letterSpacing: ".18em", textTransform: "uppercase", color: cat.ac, fontWeight: 500, marginBottom: ".25rem" }}>{cat.tagline}</p>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(1.6rem,3vw,2.2rem)", fontWeight: 500, color: "var(--earth)", lineHeight: 1.1 }}>{cat.name}</h2>
          </div>
        </div>
        <span style={{ fontSize: ".72rem", color: "var(--earth-lt)", fontWeight: 300 }}>{cat.count} products</span>
      </div>

      <p style={{ fontSize: ".88rem", color: "var(--earth-lt)", lineHeight: 1.75, fontWeight: 300, maxWidth: 620, marginBottom: "2rem" }}>{cat.desc}</p>

      {/* Products */}
      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: "1.5rem" }}>
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <ProductSkeleton key={i} />)
            : products.map((p) => <ProductCard key={p._id} p={p} go={go} onAddToCart={onAddToCart} />)
          }
        </div>
      )}
    </section>
  );
}

export default function CategoriesPage({ go, filter, setFilter, onAddToCart }) {
  const [cats, setCats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const FILTERS = [
    { id: "all", l: "All" }, { id: "face", l: "Face Care" }, { id: "body", l: "Body Care" },
    { id: "hair", l: "Hair Care" }, { id: "mens", l: "Men's" }, { id: "wellness", l: "Wellness" },
  ];

  const load = () => {
    setLoading(true); setError(null);
    getCategories()
      .then(setCats)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const filtered = filter === "all" ? cats : cats.filter((c) => c.id === filter);

  return (
    <main>
      {/* Hero */}
      <section style={{ background: "linear-gradient(135deg,#EDE5D5 0%,#DDD0BA 100%)", padding: "5rem 2.5rem 4rem", textAlign: "center" }}>
        <p style={{ fontSize: ".67rem", letterSpacing: ".22em", textTransform: "uppercase", color: "var(--clay)", fontWeight: 500, marginBottom: "1rem" }}>Twacha Collections</p>
        <h1 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2.8rem,6vw,4.5rem)", fontWeight: 400, color: "var(--earth)", lineHeight: 1.1, marginBottom: "1.2rem" }}>
          Shop by <em style={{ fontStyle: "italic", color: "var(--clay)" }}>Category</em>
        </h1>
        <p style={{ fontSize: "1rem", color: "var(--earth-lt)", fontWeight: 300, maxWidth: 460, margin: "0 auto" }}>
          From your morning cleanse to your night repair ritual — find exactly what your skin needs.
        </p>
      </section>

      {/* Filter bar */}
      <div style={{ background: "var(--warm)", borderBottom: "1px solid var(--stone)", padding: "1rem 2.5rem", display: "flex", gap: ".7rem", overflowX: "auto", position: "sticky", top: 64, zIndex: 50 }}>
        {FILTERS.map((f) => (
          <button key={f.id} className={`filter-btn${filter === f.id ? " on" : ""}`} onClick={() => setFilter(f.id)}>{f.l}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "3.5rem 2.5rem 5rem" }}>
        {error ? (
          <ErrorState message={error} onRetry={load} />
        ) : loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "4rem" }}>
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i}>
                <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", marginBottom: "2rem", paddingBottom: "1.5rem", borderBottom: "1px solid var(--cream-dk)" }}>
                  <div className="skeleton" style={{ width: 52, height: 52, borderRadius: 3 }} />
                  <div><div className="skeleton" style={{ height: 12, width: 80, marginBottom: ".5rem" }} /><div className="skeleton" style={{ height: 24, width: 160 }} /></div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: "1.5rem" }}>
                  {Array.from({ length: 4 }).map((_, j) => <ProductSkeleton key={j} />)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {filtered.map((cat) => (
              <CategorySection key={cat.id} cat={cat} go={go} onAddToCart={onAddToCart} />
            ))}

            {/* Bundle CTA */}
            <div style={{ marginTop: "2rem", background: "var(--earth)", borderRadius: 3, padding: "3rem 2.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1.5rem" }}>
              <div>
                <p style={{ fontSize: ".67rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--clay)", marginBottom: ".6rem" }}>Can't choose?</p>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "2rem", fontWeight: 400, color: "var(--cream)", marginBottom: ".5rem" }}>Build your <em style={{ fontStyle: "italic", color: "var(--clay)" }}>perfect kit</em></h3>
                <p style={{ fontSize: ".85rem", color: "rgba(247,241,230,.6)", fontWeight: 300 }}>Mix and match products across categories and save up to 20%</p>
              </div>
              <button className="btn-p">Build a Bundle →</button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
