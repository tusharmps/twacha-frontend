export default function Footer({ go }) {
  return (
    <footer style={{ background: "var(--earth)", color: "var(--cream)", padding: "4rem 2.5rem 2rem" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="fg" style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "3rem", marginBottom: "3rem" }}>
          <div>
            <div style={{ fontFamily: "var(--serif)", fontSize: "1.6rem", fontWeight: 500, marginBottom: ".9rem", letterSpacing: ".06em" }}>Twacha</div>
            <p style={{ fontSize: ".85rem", color: "rgba(247,241,230,.58)", lineHeight: 1.75, fontWeight: 300, marginBottom: "1.5rem", maxWidth: 230 }}>
              Pure, organic skincare built for India. Rooted in Ayurvedic tradition, backed by modern science.
            </p>
            <div style={{ display: "flex", gap: ".6rem" }}>
              {["IN","IG","YT"].map((s) => (
                <div key={s} style={{ width: 30, height: 30, border: "1px solid rgba(247,241,230,.18)", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".62rem", color: "rgba(247,241,230,.45)", cursor: "pointer" }}>{s}</div>
              ))}
            </div>
          </div>
          {[
            { t: "Shop",    ls: ["All Products","Categories","New Arrivals","Best Sellers","Bundles & Kits"] },
            { t: "Company", ls: ["About Twacha","Our Ingredients","Sustainability","Blog","Press"] },
            { t: "Support", ls: ["Track Your Order","Returns Policy","FAQ","Contact Us","Skin Quiz"] },
          ].map((col) => (
            <div key={col.t}>
              <p style={{ fontSize: ".63rem", letterSpacing: ".18em", textTransform: "uppercase", color: "rgba(247,241,230,.38)", marginBottom: "1.2rem" }}>{col.t}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: ".7rem" }}>
                {col.ls.map((l) => <button key={l} className="fl-lk">{l}</button>)}
              </div>
            </div>
          ))}
        </div>

        {/* Admin hidden link */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,.09)", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: ".5rem", alignItems: "center" }}>
          <span style={{ fontSize: ".72rem", color: "rgba(247,241,230,.32)" }}>© 2025 Twacha Skincare. All rights reserved.</span>
          <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
            <span style={{ fontSize: ".72rem", color: "rgba(247,241,230,.32)" }}>Made with care in India</span>
            <button onClick={() => go("admin")} style={{ fontSize: ".62rem", color: "rgba(247,241,230,.15)", background: "none", border: "none", cursor: "pointer", fontFamily: "var(--sans)", letterSpacing: ".05em" }}>
              Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
