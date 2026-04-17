export default function Nav({ page, go, cartCount, onCartClick }) {
  return (
    <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(247,241,230,.97)", backdropFilter: "blur(10px)", borderBottom: "1px solid #CFC2AF", padding: "0 2.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
      <div style={{ display: "flex", alignItems: "center", gap: "2.5rem" }}>
        <button onClick={() => go("home")} style={{ fontFamily: "var(--serif)", fontSize: "1.8rem", fontWeight: 500, color: "var(--earth)", letterSpacing: ".07em", background: "none", border: "none", cursor: "pointer" }}>
          Twacha
        </button>
        <div className="hm" style={{ display: "flex", gap: "2rem" }}>
          {[["home","Home"],["categories","Shop"],["","Bundles"],["","Our Story"]].map(([p, l]) => (
            <button key={l} className={`nav-lk${page === p ? " active" : ""}`} onClick={() => p && go(p)}>{l}</button>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
        <button className="nav-lk hm">Search</button>
        <button
          onClick={onCartClick}
          style={{ display: "flex", alignItems: "center", gap: ".5rem", background: "var(--clay)", color: "var(--warm)", border: "none", borderRadius: 2, padding: ".45rem 1.1rem", fontSize: ".72rem", letterSpacing: ".1em", textTransform: "uppercase", cursor: "pointer", fontFamily: "var(--sans)", fontWeight: 500 }}
        >
          Cart
          {cartCount > 0 && (
            <span style={{ background: "var(--warm)", color: "var(--clay)", borderRadius: "50%", width: 18, height: 18, display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".65rem", fontWeight: 700 }}>
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
