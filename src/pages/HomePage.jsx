import { useState, useEffect } from "react";
import { getCategories } from "../api";

export default function HomePage({ go }) {
  const [cats, setCats] = useState([]);

  useEffect(() => {
    getCategories().then(setCats).catch(() => {});
  }, []);

  return (
    <main>
      {/* Hero */}
      <section style={{ minHeight: "88vh", background: "linear-gradient(135deg,#EFE7D6 0%,#E6D9C4 45%,#DDD0BA 100%)", display: "flex", alignItems: "center", padding: "4rem 2.5rem", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -80, right: -80, width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle,rgba(179,94,40,.09) 0%,transparent 70%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -40, left: "18%", width: 340, height: 340, borderRadius: "50%", background: "radial-gradient(circle,rgba(101,138,100,.11) 0%,transparent 70%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 640, position: "relative", zIndex: 2 }}>
          <div className="fu" style={{ display: "inline-block", fontSize: ".65rem", letterSpacing: ".22em", textTransform: "uppercase", color: "var(--clay)", fontWeight: 500, border: "1px solid var(--clay)", padding: ".28rem .85rem", marginBottom: "1.75rem", borderRadius: 1 }}>
            Pure · Organic · India-Made
          </div>
          <h1 className="fu2" style={{ fontFamily: "var(--serif)", fontSize: "clamp(3rem,6vw,5rem)", fontWeight: 400, lineHeight: 1.06, color: "var(--earth)", marginBottom: "1.5rem" }}>
            Skincare rooted<br />in <em style={{ fontStyle: "italic", color: "var(--clay)" }}>nature.</em><br />Built for Indian skin.
          </h1>
          <p className="fu3" style={{ fontSize: "1rem", lineHeight: 1.75, color: "var(--earth-lt)", maxWidth: 455, marginBottom: "2.5rem", fontWeight: 300 }}>
            India's cities are beautiful — and brutal on your skin. Twacha harnesses Ayurvedic botanicals and clean science to protect, restore, and reveal your healthiest skin.
          </p>
          <div className="fu3" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <button className="btn-p" onClick={() => go("categories")}>Shop All Products</button>
            <button className="btn-g" onClick={() => go("categories")}>Browse Categories</button>
          </div>
        </div>
        <div className="hm" style={{ position: "absolute", right: "5%", top: "50%", transform: "translateY(-50%)", textAlign: "center", pointerEvents: "none" }}>
          <div style={{ fontFamily: "var(--serif)", fontSize: "9rem", color: "rgba(58,39,25,.055)", lineHeight: 1, userSelect: "none" }}>त्वचा</div>
          <div style={{ fontSize: ".6rem", letterSpacing: ".2em", textTransform: "uppercase", color: "rgba(58,39,25,.22)", marginTop: ".4rem" }}>Sanskrit for "Skin"</div>
        </div>
      </section>

      {/* Trust bar */}
      <div style={{ background: "var(--earth)", color: "var(--cream)", padding: ".85rem 2rem", display: "flex", justifyContent: "center", gap: "2.5rem", flexWrap: "wrap" }}>
        {["100% Natural Ingredients","No Parabens or Sulphates","Dermatologist Tested","Free Shipping","Cash on Delivery"].map((t) => (
          <span key={t} style={{ fontSize: ".66rem", letterSpacing: ".12em", textTransform: "uppercase", opacity: .78, fontWeight: 300 }}>{t}</span>
        ))}
      </div>

      {/* Pillars */}
      <section style={{ background: "var(--warm)", padding: "5rem 2.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p style={{ fontSize: ".68rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--clay)", fontWeight: 500, marginBottom: ".7rem" }}>Why Twacha</p>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 400, color: "var(--earth)", lineHeight: 1.2, marginBottom: ".9rem" }}>Clean science meets<br /><em style={{ fontStyle: "italic", color: "var(--clay)" }}>ancient wisdom</em></h2>
          <p style={{ fontSize: ".9rem", color: "var(--earth-lt)", lineHeight: 1.75, fontWeight: 300, maxWidth: 460, marginBottom: "3.5rem" }}>
            Every Twacha product is formulated for the reality of modern Indian life — where pollution, humidity, and hard water are everyday challenges.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: "2.5rem" }}>
            {[
              { n:"01", t:"Pollution Shield",  d:"Tested against PM2.5 — the fine particulate matter that clogs pores and accelerates skin ageing in Tier-1 cities." },
              { n:"02", t:"Pure Botanicals",   d:"100% natural actives — ashwagandha, neem, turmeric, amla — from certified organic Indian farms with full traceability." },
              { n:"03", t:"Clean Science",     d:"Zero parabens, sulphates, or synthetic fragrance. Every batch lab-tested for heavy metals, pesticides, and microbial safety." },
              { n:"04", t:"India-Tested",      d:"Clinically tested on Fitzpatrick types III–V with dermatologists across Mumbai, Delhi, and Bangalore." },
            ].map((item) => (
              <div key={item.n} className="pillar">
                <div style={{ fontFamily: "var(--serif)", fontSize: "2.8rem", color: "var(--stone)", fontWeight: 300, lineHeight: 1, marginBottom: "1rem" }}>{item.n}</div>
                <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.22rem", fontWeight: 500, color: "var(--earth)", marginBottom: ".55rem" }}>{item.t}</h3>
                <p style={{ fontSize: ".83rem", color: "var(--earth-lt)", lineHeight: 1.7, fontWeight: 300 }}>{item.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories preview */}
      <section style={{ padding: "5rem 2.5rem", background: "var(--cream-dk)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <p style={{ fontSize: ".68rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--clay)", fontWeight: 500, marginBottom: ".6rem" }}>Shop by Category</p>
              <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 400, color: "var(--earth)" }}>Find your <em style={{ fontStyle: "italic", color: "var(--clay)" }}>ritual</em></h2>
            </div>
            <button className="btn-g" onClick={() => go("categories")}>View All Categories</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(185px,1fr))", gap: "1.25rem" }}>
            {cats.length === 0
              ? Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} style={{ background: "var(--warm)", borderRadius: 3, padding: "1.75rem 1.5rem", border: "1px solid transparent" }}>
                    <div className="skeleton" style={{ width: 32, height: 32, borderRadius: "50%", marginBottom: "1rem" }} />
                    <div className="skeleton" style={{ height: 18, width: "70%", marginBottom: ".5rem" }} />
                    <div className="skeleton" style={{ height: 14, width: "90%", marginBottom: ".5rem" }} />
                    <div className="skeleton" style={{ height: 12, width: "40%" }} />
                  </div>
                ))
              : cats.map((c) => (
                  <div key={c.id} className="cat-card" onClick={() => go("categories")}>
                    <div style={{ fontSize: "1.6rem", marginBottom: "1rem", color: c.ac }}>{c.icon}</div>
                    <h3 style={{ fontFamily: "var(--serif)", fontSize: "1.18rem", fontWeight: 500, color: "var(--earth)", marginBottom: ".4rem" }}>{c.name}</h3>
                    <p style={{ fontSize: ".79rem", color: "var(--earth-lt)", lineHeight: 1.6, fontWeight: 300, marginBottom: "1rem" }}>{c.tagline}</p>
                    <span style={{ fontSize: ".67rem", letterSpacing: ".1em", textTransform: "uppercase", color: "var(--clay)", fontWeight: 500 }}>{c.count} Products →</span>
                  </div>
                ))}
          </div>
        </div>
      </section>

      {/* Brand story */}
      <section style={{ padding: "5rem 2.5rem", background: "var(--earth)" }}>
        <div className="sg" style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
          <div>
            <p style={{ fontSize: ".67rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--clay)", fontWeight: 500, marginBottom: "1rem" }}>Our Story</p>
            <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 400, color: "var(--cream)", lineHeight: 1.2, marginBottom: "1.5rem" }}>Born from a <em style={{ fontStyle: "italic", color: "var(--clay)" }}>simple belief</em></h2>
            <p style={{ fontSize: ".9rem", color: "rgba(247,241,230,.7)", lineHeight: 1.8, fontWeight: 300, marginBottom: "1.2rem" }}>Twacha was founded by dermatologists and Ayurvedic practitioners who shared a frustration — the Indian skincare market offered either harsh chemicals or ineffective herbal remedies. Nothing in between.</p>
            <p style={{ fontSize: ".9rem", color: "rgba(247,241,230,.7)", lineHeight: 1.8, fontWeight: 300, marginBottom: "2.5rem" }}>So we built Twacha — bridging ancient botanical wisdom with clinical science, formulated for the Indian climate, lifestyle, and skin.</p>
            <button className="btn-gl">Read Our Full Story</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {[{n:"30+",l:"Skin-safe products"},{n:"12",l:"Active botanicals"},{n:"4",l:"Dermatologists on team"},{n:"100%",l:"Natural ingredients"}].map((s, i) => (
              <div key={i} style={{ borderBottom: i < 3 ? "1px solid rgba(255,255,255,.08)" : "none", paddingBottom: i < 3 ? "1.5rem" : 0, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: "var(--serif)", fontSize: "2.8rem", color: "var(--clay)", fontWeight: 300 }}>{s.n}</span>
                <span style={{ fontSize: ".72rem", color: "rgba(247,241,230,.5)", letterSpacing: ".1em", textTransform: "uppercase", fontWeight: 300 }}>{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiz CTA */}
      <section style={{ padding: "5rem 2.5rem", background: "var(--sage-lt)", textAlign: "center" }}>
        <div style={{ maxWidth: 580, margin: "0 auto" }}>
          <p style={{ fontSize: ".67rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--sage)", fontWeight: 500, marginBottom: "1rem" }}>Personalised for you</p>
          <h2 style={{ fontFamily: "var(--serif)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 400, color: "var(--earth)", marginBottom: "1rem" }}>Not sure where to <em style={{ fontStyle: "italic", color: "var(--sage)" }}>start?</em></h2>
          <p style={{ fontSize: ".9rem", color: "var(--earth-lt)", lineHeight: 1.75, fontWeight: 300, marginBottom: "2rem" }}>Take our 2-minute skin quiz. We'll recommend the perfect Twacha routine based on your skin type, concerns, and lifestyle.</p>
          <button className="btn-p">Take the Skin Quiz →</button>
        </div>
      </section>
    </main>
  );
}
