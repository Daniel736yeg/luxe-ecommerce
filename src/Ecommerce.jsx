import { useState, useEffect, useRef, useCallback } from "react";

/* ─── GOOGLE FONTS ─────────────────────────────────────────────── */
const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Syne:wght@400;500;600;700;800&display=swap');
  `}</style>
);

/* ─── DESIGN TOKENS ─────────────────────────────────────────────── */
const T = {
  bg0: "#0a0a0a",
  bg1: "#111111",
  bg2: "#181818",
  bg3: "#222222",
  border: "rgba(255,255,255,0.07)",
  borderHover: "rgba(255,255,255,0.15)",
  text0: "#f5f3ef",
  text1: "#b8b4ac",
  text2: "#6e6a62",
  accent: "#c8a96e",
  accentDark: "#9a7d4a",
  accentLight: "#e8d5aa",
  danger: "#c0392b",
  success: "#27ae60",
  fontDisplay: "'Cormorant Garamond', serif",
  fontSans: "'Syne', sans-serif",
};

/* ─── GLOBAL STYLES ─────────────────────────────────────────────── */
const GlobalStyle = () => (
  <style>{`
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      background: ${T.bg0};
      color: ${T.text0};
      font-family: ${T.fontSans};
      font-size: 14px;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
      min-height: 100vh;
    }
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: ${T.bg1}; }
    ::-webkit-scrollbar-thumb { background: ${T.bg3}; border-radius: 2px; }
    input, button, select { font-family: inherit; }
    button { cursor: pointer; }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes slideRight {
      from { transform: translateX(100%); }
      to { transform: translateX(0); }
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.4; }
    }
    @keyframes shimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    .fade-up { animation: fadeUp 0.5s ease forwards; }
    .fade-in { animation: fadeIn 0.3s ease forwards; }
  `}</style>
);

/* ─── DATA ──────────────────────────────────────────────────────── */
const CATEGORIES = ["All", "Apparel", "Electronics", "Footwear", "Accessories", "Home & Living"];

const PRODUCTS = [
  { id: 1, name: "Structured Wool Overcoat", category: "Apparel", price: 895, comparePrice: 1200, emoji: "🧥", tag: "BESTSELLER", rating: 4.9, reviews: 312, stock: 8, description: "Double-faced virgin wool in a relaxed silhouette. Horn buttons, satin lining. Timeless investment dressing.", sizes: ["XS", "S", "M", "L", "XL"], colors: ["Camel", "Slate", "Onyx"], new: false },
  { id: 2, name: "Precision Noise-Cancel Headphones", category: "Electronics", price: 449, comparePrice: null, emoji: "🎧", tag: "NEW", rating: 4.8, reviews: 2841, stock: 24, description: "Flagship 40mm drivers, 32-hour ANC battery life, lossless Bluetooth 5.3. Titanium headband with memory foam.", sizes: null, colors: ["Matte Black", "Platinum"], new: true },
  { id: 3, name: "Goodyear Welted Oxford", category: "Footwear", price: 485, comparePrice: 620, emoji: "👞", tag: "SALE", rating: 4.7, reviews: 186, stock: 5, description: "Full-grain calf leather, storm welt construction. 270° stitching. Lasting block and leather insole for unmatched break-in comfort.", sizes: ["7", "8", "9", "10", "11", "12"], colors: ["Cognac", "Black"], new: false },
  { id: 4, name: "Éclat Silk Scarf", category: "Accessories", price: 165, comparePrice: null, emoji: "🧣", tag: "NEW", rating: 5.0, reviews: 94, stock: 32, description: "Hand-rolled edges, 100% jacquard silk. Printed in Lyon. 90×90cm. Each scarf is individually numbered.", sizes: null, colors: ["Ivory", "Burgundy", "Navy"], new: true },
  { id: 5, name: "Titanium Smartwatch Ultra", category: "Electronics", price: 799, comparePrice: 950, emoji: "⌚", tag: "HOT", rating: 4.9, reviews: 5203, stock: 12, description: "Grade 5 titanium case, sapphire crystal. Always-on micro-LED. 96-hour GPS. ECG, blood oxygen, advanced sleep coaching.", sizes: ["41mm", "45mm"], colors: ["Space Black", "Natural"], new: false },
  { id: 6, name: "Merino Rollneck Sweater", category: "Apparel", price: 245, comparePrice: null, emoji: "🧶", tag: "CLASSIC", rating: 4.8, reviews: 428, stock: 19, description: "Grade-A Mongolian cashmere-merino blend. Garment-dyed for rich, fade-resistant color. Relaxed, enduring fit.", sizes: ["XS", "S", "M", "L", "XL", "XXL"], colors: ["Ecru", "Forest", "Bordeaux"], new: false },
  { id: 7, name: "Carbon Fibre Running Shoe", category: "Footwear", price: 285, comparePrice: 340, emoji: "👟", tag: "SALE", rating: 4.9, reviews: 1647, stock: 7, description: "Full-length carbon plate, ZoomX foam stack. 87% energy return. Engineered mesh upper. Sub-4 performance.", sizes: ["6", "7", "8", "9", "10", "11", "12"], colors: ["Volt", "Oreo", "All Black"], new: false },
  { id: 8, name: "Vegetable-Tan Leather Satchel", category: "Accessories", price: 545, comparePrice: null, emoji: "💼", tag: "HANDMADE", rating: 4.9, reviews: 267, stock: 4, description: "Bridle leather, solid brass hardware, English-made bridle thread. Develops a unique patina. Fits 15\" laptop.", sizes: null, colors: ["London Tan", "Heritage Brown"], new: false },
  { id: 9, name: "La Marzocco Espresso Machine", category: "Home & Living", price: 3200, comparePrice: 3800, emoji: "☕", tag: "PREMIUM", rating: 5.0, reviews: 412, stock: 3, description: "Dual boiler, PID temperature control, pre-infusion. Commercial-grade components. The machine used in the world's top cafés.", sizes: null, colors: ["Stainless", "Black Mirror"], new: false },
  { id: 10, name: "Linen Overshirt", category: "Apparel", price: 185, comparePrice: null, emoji: "👔", tag: "NEW", rating: 4.6, reviews: 83, stock: 22, description: "100% Portuguese linen, enzyme-washed for softness. Double chest pockets, single-button placket. Boxy, relaxed fit.", sizes: ["XS", "S", "M", "L", "XL"], colors: ["Stone", "Sage", "White"], new: true },
  { id: 11, name: "TWS Earbuds Pro X", category: "Electronics", price: 329, comparePrice: 399, emoji: "🎵", tag: "SALE", rating: 4.8, reviews: 6102, stock: 45, description: "Custom balanced armature + dynamic driver. IPX5, 36-hour case. Adaptive transparency, spatial audio, 6-mic array.", sizes: null, colors: ["Ivory", "Midnight", "Sage"], new: false },
  { id: 12, name: "Cast Iron Cookware Set", category: "Home & Living", price: 395, comparePrice: null, emoji: "🍳", tag: "NEW", rating: 4.9, reviews: 731, stock: 11, description: "Pre-seasoned with 4 generations of foundry knowledge. Set of 3 skillets + Dutch oven. Lifetime guarantee.", sizes: null, colors: ["Matte Black", "Enamel Blue", "Enamel Red"], new: true },
];

/* ─── HELPERS ───────────────────────────────────────────────────── */
const fmt = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 0 }).format(n);
const stars = (r) => "★".repeat(Math.round(r)) + "☆".repeat(5 - Math.round(r));
const randId = () => "ORD-" + Math.random().toString(36).substring(2, 9).toUpperCase();

/* ─── ICON COMPONENTS ───────────────────────────────────────────── */
const Icon = {
  Cart: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 001.99 1.61h9.72a2 2 0 001.99-1.61L23 6H6"/></svg>,
  Heart: ({ filled }) => <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>,
  Search: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  X: ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  ChevronRight: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
  Menu: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  Package: () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
  ArrowLeft: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  Check: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  Minus: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Plus: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Truck: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
  Shield: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  RotateCcw: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 102.13-9.36L1 10"/></svg>,
  Star: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Eye: () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  Tag: () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>,
};

/* ─── TOAST ─────────────────────────────────────────────────────── */
function Toast({ toasts, remove }) {
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 9999, display: "flex", flexDirection: "column", gap: 8 }}>
      {toasts.map(t => (
        <div key={t.id} className="fade-up" style={{
          background: T.bg2, border: `1px solid ${T.border}`, borderLeft: `3px solid ${t.type === "error" ? T.danger : T.accent}`,
          padding: "12px 16px", borderRadius: 8, display: "flex", alignItems: "center", gap: 10, minWidth: 260, maxWidth: 340,
          boxShadow: "0 8px 40px rgba(0,0,0,0.5)"
        }}>
          <span style={{ fontSize: 18 }}>{t.icon}</span>
          <span style={{ flex: 1, fontSize: 13, color: T.text0 }}>{t.message}</span>
          <button onClick={() => remove(t.id)} style={{ background: "none", border: "none", color: T.text2, padding: 2, lineHeight: 0 }}><Icon.X size={14} /></button>
        </div>
      ))}
    </div>
  );
}

/* ─── NAVBAR ────────────────────────────────────────────────────── */
function Navbar({ cartCount, wishCount, onCartOpen, page, setPage, searchVal, setSearchVal, mobileMenuOpen, setMobileMenuOpen }) {
  const navLinks = [
    { label: "Shop", key: "shop" },
    { label: "Collections", key: "shop" },
    { label: "Orders", key: "orders" },
    { label: "About", key: "shop" },
  ];

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 500,
      background: "rgba(10,10,10,0.92)", backdropFilter: "blur(20px) saturate(180%)",
      borderBottom: `1px solid ${T.border}`,
    }}>
      {/* Top bar */}
      <div style={{ background: T.accent, textAlign: "center", padding: "6px 16px", fontSize: 12, fontWeight: 600, color: T.bg0, letterSpacing: "0.1em" }}>
        FREE WORLDWIDE SHIPPING ON ORDERS OVER $200 · USE CODE: <strong>LUXE15</strong> FOR 15% OFF
      </div>

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", height: 64, gap: 24 }}>
        {/* Logo */}
        <div onClick={() => setPage("shop")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <div style={{
            width: 32, height: 32, background: T.accent, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: T.fontDisplay, fontWeight: 600, fontSize: 18, color: T.bg0
          }}>L</div>
          <span style={{ fontFamily: T.fontSans, fontWeight: 700, fontSize: 18, letterSpacing: "0.15em", color: T.text0 }}>LUXÉ</span>
        </div>

        {/* Nav links – desktop */}
        <nav style={{ display: "flex", gap: 4, marginLeft: 20, "@media(max-width:768px)": { display: "none" } }} className="nav-links">
          {navLinks.map(l => (
            <button key={l.label} onClick={() => setPage(l.key)} style={{
              background: "none", border: "none", color: T.text1, padding: "8px 14px", borderRadius: 6, fontSize: 13,
              fontWeight: 500, letterSpacing: "0.05em", transition: "color 0.2s",
              fontFamily: T.fontSans,
            }}
              onMouseEnter={e => e.currentTarget.style.color = T.text0}
              onMouseLeave={e => e.currentTarget.style.color = T.text1}
            >{l.label}</button>
          ))}
        </nav>

        {/* Search */}
        <div style={{ flex: 1, maxWidth: 360, margin: "0 auto", position: "relative" }}>
          <div style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: T.text2, pointerEvents: "none" }}>
            <Icon.Search />
          </div>
          <input
            value={searchVal}
            onChange={e => setSearchVal(e.target.value)}
            placeholder="Search products, brands..."
            style={{
              width: "100%", background: T.bg2, border: `1px solid ${T.border}`, borderRadius: 8,
              padding: "9px 14px 9px 38px", color: T.text0, fontSize: 13, outline: "none",
              transition: "border-color 0.2s",
            }}
            onFocus={e => e.target.style.borderColor = T.accent}
            onBlur={e => e.target.style.borderColor = T.border}
          />
        </div>

        {/* Right actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: "auto" }}>
          <button onClick={() => setPage("wishlist")} style={{ position: "relative", background: "none", border: "none", color: T.text1, padding: 8, borderRadius: 8, lineHeight: 0, transition: "color 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.color = T.accent}
            onMouseLeave={e => e.currentTarget.style.color = T.text1}>
            <Icon.Heart />
            {wishCount > 0 && <Badge count={wishCount} />}
          </button>
          <button onClick={onCartOpen} style={{
            display: "flex", alignItems: "center", gap: 8, background: T.accent, border: "none",
            color: T.bg0, padding: "8px 16px", borderRadius: 8, fontWeight: 700, fontSize: 13,
            fontFamily: T.fontSans, letterSpacing: "0.05em", transition: "background 0.2s", position: "relative",
          }}
            onMouseEnter={e => e.currentTarget.style.background = T.accentLight}
            onMouseLeave={e => e.currentTarget.style.background = T.accent}>
            <Icon.Cart />
            <span>Cart</span>
            {cartCount > 0 && <span style={{ background: T.bg0, color: T.accent, borderRadius: 20, padding: "1px 7px", fontSize: 11, fontWeight: 700 }}>{cartCount}</span>}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ display: "none", background: "none", border: "none", color: T.text1, padding: 8, lineHeight: 0 }} className="menu-toggle">
            <Icon.Menu />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div style={{ background: T.bg1, borderTop: `1px solid ${T.border}`, padding: "16px 24px" }}>
          {navLinks.map(l => (
            <button key={l.label} onClick={() => { setPage(l.key); setMobileMenuOpen(false); }} style={{
              display: "block", width: "100%", textAlign: "left", background: "none", border: "none", color: T.text0,
              padding: "12px 0", fontSize: 15, fontWeight: 500, borderBottom: `1px solid ${T.border}`, fontFamily: T.fontSans
            }}>{l.label}</button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .menu-toggle { display: flex !important; }
        }
      `}</style>
    </header>
  );
}

function Badge({ count }) {
  return (
    <span style={{
      position: "absolute", top: 2, right: 2, background: T.accent, color: T.bg0,
      width: 16, height: 16, borderRadius: "50%", display: "flex", alignItems: "center",
      justifyContent: "center", fontSize: 9, fontWeight: 700
    }}>{count}</span>
  );
}

/* ─── HERO ──────────────────────────────────────────────────────── */
function Hero({ setCategory }) {
  return (
    <section style={{ position: "relative", overflow: "hidden", minHeight: 580, display: "flex", alignItems: "center" }}>
      {/* Bg grid */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `linear-gradient(rgba(200,169,110,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,110,0.04) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 60% at 70% 50%, rgba(200,169,110,0.08) 0%, transparent 70%)" }} />

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "80px 24px", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
        <div className="fade-up">
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: `rgba(200,169,110,0.1)`, border: `1px solid rgba(200,169,110,0.2)`, borderRadius: 4, padding: "6px 12px", marginBottom: 24, color: T.accent, fontSize: 11, fontWeight: 700, letterSpacing: "0.15em" }}>
            <Icon.Tag /> SS 2025 COLLECTION
          </div>
          <h1 style={{ fontFamily: T.fontDisplay, fontSize: "clamp(42px, 6vw, 76px)", fontWeight: 300, lineHeight: 1.05, marginBottom: 24, color: T.text0, letterSpacing: "-0.01em" }}>
            Crafted for<br />
            <em style={{ fontStyle: "italic", color: T.accent }}>Those Who Know</em>
          </h1>
          <p style={{ color: T.text1, fontSize: 16, lineHeight: 1.8, maxWidth: 440, marginBottom: 40 }}>
            Curated excellence. Each piece selected for its provenance, material integrity, and enduring relevance. This is not trend — this is conviction.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button onClick={() => setCategory("All")} style={{
              background: T.accent, color: T.bg0, border: "none", padding: "14px 32px", borderRadius: 8,
              fontWeight: 700, fontSize: 13, letterSpacing: "0.1em", fontFamily: T.fontSans,
              transition: "all 0.2s", cursor: "pointer"
            }}
              onMouseEnter={e => { e.currentTarget.style.background = T.accentLight; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = T.accent; e.currentTarget.style.transform = "none"; }}>
              EXPLORE NOW
            </button>
            <button style={{
              background: "transparent", color: T.text0, border: `1px solid ${T.borderHover}`, padding: "14px 28px", borderRadius: 8,
              fontWeight: 500, fontSize: 13, letterSpacing: "0.05em", fontFamily: T.fontSans, transition: "all 0.2s", cursor: "pointer"
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = T.accent; e.currentTarget.style.color = T.accent; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = T.borderHover; e.currentTarget.style.color = T.text0; }}>
              View Lookbook
            </button>
          </div>
          {/* Stats */}
          <div style={{ display: "flex", gap: 40, marginTop: 56 }}>
            {[["12,000+", "Products"], ["4.9★", "Rating"], ["180+", "Brands"], ["48hr", "Delivery"]].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontFamily: T.fontDisplay, fontSize: 26, fontWeight: 600, color: T.accent, lineHeight: 1 }}>{n}</div>
                <div style={{ color: T.text2, fontSize: 11, marginTop: 4, letterSpacing: "0.1em", textTransform: "uppercase" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right column — featured cards */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, position: "relative" }} className="fade-up">
          {PRODUCTS.slice(0, 4).map((p, i) => (
            <div key={p.id} style={{
              background: T.bg1, border: `1px solid ${T.border}`, borderRadius: 12, padding: 20,
              transition: "all 0.3s", cursor: "default",
              animationDelay: `${i * 0.1}s`,
              transform: i % 2 === 1 ? "translateY(20px)" : "none",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = T.accent; e.currentTarget.style.transform = i % 2 === 1 ? "translateY(16px)" : "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = T.border; e.currentTarget.style.transform = i % 2 === 1 ? "translateY(20px)" : "none"; }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>{p.emoji}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: T.text0, marginBottom: 4, lineHeight: 1.3 }}>{p.name}</div>
              <div style={{ color: T.accent, fontWeight: 700, fontSize: 14 }}>{fmt(p.price)}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`@media(max-width:900px){ .hero-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

/* ─── TRUST BAR ─────────────────────────────────────────────────── */
function TrustBar() {
  const items = [
    { icon: <Icon.Truck />, title: "Free Shipping", sub: "Orders over $200" },
    { icon: <Icon.Shield />, title: "Secure Checkout", sub: "256-bit encryption" },
    { icon: <Icon.RotateCcw />, title: "Free Returns", sub: "30-day no-questions" },
    { icon: <Icon.Star />, title: "Authenticity", sub: "100% genuine goods" },
  ];
  return (
    <section style={{ borderTop: `1px solid ${T.border}`, borderBottom: `1px solid ${T.border}`, background: T.bg1 }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "28px 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24 }}>
        {items.map(it => (
          <div key={it.title} style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ color: T.accent, flexShrink: 0 }}>{it.icon}</div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 13, color: T.text0, marginBottom: 2 }}>{it.title}</div>
              <div style={{ fontSize: 12, color: T.text2 }}>{it.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── PRODUCT CARD ──────────────────────────────────────────────── */
function ProductCard({ product, onQuickView, onAddToCart, isWishlisted, onWishlist }) {
  const [hovered, setHovered] = useState(false);
  const discount = product.comparePrice ? Math.round((1 - product.price / product.comparePrice) * 100) : null;

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: T.bg1, border: `1px solid ${hovered ? T.borderHover : T.border}`,
        borderRadius: 12, overflow: "hidden", transition: "all 0.3s", cursor: "pointer",
        transform: hovered ? "translateY(-4px)" : "none",
        boxShadow: hovered ? "0 20px 60px rgba(0,0,0,0.5)" : "none",
        position: "relative",
      }}>
      {/* Image area */}
      <div style={{ position: "relative", background: T.bg2, height: 220, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <span style={{ fontSize: 80, transition: "transform 0.3s", transform: hovered ? "scale(1.1)" : "scale(1)" }}>{product.emoji}</span>

        {/* Badges */}
        <div style={{ position: "absolute", top: 12, left: 12, display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ background: tagColor(product.tag), color: T.bg0, padding: "3px 8px", borderRadius: 4, fontSize: 10, fontWeight: 700, letterSpacing: "0.1em" }}>{product.tag}</span>
          {discount && <span style={{ background: T.danger, color: "white", padding: "3px 8px", borderRadius: 4, fontSize: 10, fontWeight: 700 }}>-{discount}%</span>}
        </div>

        {/* Wishlist */}
        <button onClick={e => { e.stopPropagation(); onWishlist(product.id); }} style={{
          position: "absolute", top: 12, right: 12, background: isWishlisted ? "rgba(200,169,110,0.2)" : "rgba(0,0,0,0.6)",
          border: `1px solid ${isWishlisted ? T.accent : T.border}`, borderRadius: 8, padding: 8,
          color: isWishlisted ? T.accent : T.text1, lineHeight: 0, transition: "all 0.2s",
          opacity: hovered ? 1 : 0, transform: hovered ? "translateX(0)" : "translateX(8px)"
        }}>
          <Icon.Heart filled={isWishlisted} />
        </button>

        {/* Quick view */}
        <button onClick={e => { e.stopPropagation(); onQuickView(product); }} style={{
          position: "absolute", bottom: 12, left: "50%", transform: `translateX(-50%) translateY(${hovered ? 0 : "8px"})`,
          background: "rgba(0,0,0,0.85)", border: `1px solid ${T.borderHover}`, color: T.text0,
          padding: "8px 20px", borderRadius: 6, fontSize: 12, fontWeight: 600, letterSpacing: "0.05em",
          transition: "all 0.25s", opacity: hovered ? 1 : 0, whiteSpace: "nowrap",
          display: "flex", alignItems: "center", gap: 6, fontFamily: T.fontSans,
        }}>
          <Icon.Eye /> QUICK VIEW
        </button>

        {product.stock <= 5 && <div style={{ position: "absolute", bottom: 12, right: 12, background: "rgba(192,57,43,0.9)", color: "white", padding: "3px 8px", borderRadius: 4, fontSize: 10, fontWeight: 700 }}>LOW STOCK</div>}
      </div>

      {/* Info */}
      <div style={{ padding: "16px 20px 20px" }}>
        <div style={{ fontSize: 11, color: T.text2, fontWeight: 600, letterSpacing: "0.1em", marginBottom: 6, textTransform: "uppercase" }}>{product.category}</div>
        <div style={{ fontSize: 15, fontWeight: 600, color: T.text0, marginBottom: 8, lineHeight: 1.35, height: 40, overflow: "hidden" }}>{product.name}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
          <span style={{ color: T.accent, fontSize: 12 }}>{stars(product.rating)}</span>
          <span style={{ color: T.text2, fontSize: 11 }}>({product.reviews.toLocaleString()})</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <span style={{ fontSize: 19, fontWeight: 700, color: T.text0 }}>{fmt(product.price)}</span>
            {product.comparePrice && <span style={{ fontSize: 13, color: T.text2, textDecoration: "line-through", marginLeft: 8 }}>{fmt(product.comparePrice)}</span>}
          </div>
          <button onClick={e => { e.stopPropagation(); onAddToCart(product, null, null); }} style={{
            background: hovered ? T.accent : T.bg3, color: hovered ? T.bg0 : T.text1,
            border: `1px solid ${hovered ? "transparent" : T.border}`, padding: "8px 14px", borderRadius: 6,
            fontSize: 12, fontWeight: 700, fontFamily: T.fontSans, letterSpacing: "0.05em", transition: "all 0.2s", whiteSpace: "nowrap"
          }}>ADD +</button>
        </div>
      </div>
    </article>
  );
}

function tagColor(tag) {
  const map = { "BESTSELLER": "#c8a96e", "NEW": "#27ae60", "SALE": "#c0392b", "HOT": "#e67e22", "CLASSIC": "#8e44ad", "HANDMADE": "#16a085", "PREMIUM": "#c8a96e", "CLASSIC": "#7f8c8d" };
  return map[tag] || T.accent;
}

/* ─── QUICK VIEW MODAL ───────────────────────────────────────────── */
function QuickViewModal({ product, onClose, onAddToCart, isWishlisted, onWishlist }) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);
  const discount = product.comparePrice ? Math.round((1 - product.price / product.comparePrice) * 100) : null;

  useEffect(() => { document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = ""; }; }, []);

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", zIndex: 800, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div onClick={e => e.stopPropagation()} className="fade-up" style={{
        background: T.bg1, border: `1px solid ${T.border}`, borderRadius: 16, width: "100%", maxWidth: 840,
        display: "grid", gridTemplateColumns: "1fr 1fr", overflow: "hidden", maxHeight: "90vh", overflowY: "auto",
      }}>
        {/* Left: Image */}
        <div style={{ background: T.bg2, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 400, position: "relative" }}>
          <span style={{ fontSize: 110 }}>{product.emoji}</span>
          {discount && <div style={{ position: "absolute", top: 20, left: 20, background: T.danger, color: "white", padding: "4px 10px", borderRadius: 4, fontSize: 12, fontWeight: 700 }}>-{discount}%</div>}
        </div>
        {/* Right: Details */}
        <div style={{ padding: 36, display: "flex", flexDirection: "column", gap: 0 }}>
          <button onClick={onClose} style={{ alignSelf: "flex-end", background: T.bg3, border: "none", color: T.text1, borderRadius: 8, padding: 8, lineHeight: 0, marginBottom: 20, cursor: "pointer" }}><Icon.X /></button>
          <div style={{ fontSize: 11, color: T.accent, fontWeight: 700, letterSpacing: "0.15em", marginBottom: 10, textTransform: "uppercase" }}>{product.category}</div>
          <h2 style={{ fontFamily: T.fontDisplay, fontSize: 28, fontWeight: 400, color: T.text0, lineHeight: 1.2, marginBottom: 12 }}>{product.name}</h2>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <span style={{ color: T.accent, fontSize: 14 }}>{stars(product.rating)}</span>
            <span style={{ color: T.text2, fontSize: 12 }}>{product.reviews.toLocaleString()} reviews</span>
            <span style={{ fontSize: 12, color: product.stock <= 5 ? T.danger : T.success }}>• {product.stock <= 5 ? `Only ${product.stock} left` : "In stock"}</span>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 20 }}>
            <span style={{ fontFamily: T.fontDisplay, fontSize: 34, fontWeight: 600, color: T.text0 }}>{fmt(product.price)}</span>
            {product.comparePrice && <span style={{ fontSize: 18, color: T.text2, textDecoration: "line-through" }}>{fmt(product.comparePrice)}</span>}
          </div>
          <p style={{ color: T.text1, fontSize: 14, lineHeight: 1.7, marginBottom: 24 }}>{product.description}</p>

          {/* Colors */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: T.text2, letterSpacing: "0.1em", marginBottom: 10, textTransform: "uppercase" }}>Color: <span style={{ color: T.text0 }}>{selectedColor}</span></div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {product.colors.map(c => (
                <button key={c} onClick={() => setSelectedColor(c)} style={{
                  padding: "6px 14px", borderRadius: 6, border: `1.5px solid ${selectedColor === c ? T.accent : T.border}`,
                  background: selectedColor === c ? "rgba(200,169,110,0.1)" : "transparent", color: selectedColor === c ? T.accent : T.text1,
                  fontSize: 12, fontWeight: 500, cursor: "pointer", transition: "all 0.2s", fontFamily: T.fontSans
                }}>{c}</button>
              ))}
            </div>
          </div>

          {/* Sizes */}
          {product.sizes && (
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: T.text2, letterSpacing: "0.1em", marginBottom: 10, textTransform: "uppercase" }}>Size</div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {product.sizes.map(s => (
                  <button key={s} onClick={() => setSelectedSize(s)} style={{
                    width: 42, height: 42, borderRadius: 6, border: `1.5px solid ${selectedSize === s ? T.accent : T.border}`,
                    background: selectedSize === s ? "rgba(200,169,110,0.1)" : "transparent", color: selectedSize === s ? T.accent : T.text1,
                    fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "all 0.2s", fontFamily: T.fontSans
                  }}>{s}</button>
                ))}
              </div>
            </div>
          )}

          {/* Qty + Add */}
          <div style={{ display: "flex", gap: 10, marginTop: "auto" }}>
            <div style={{ display: "flex", alignItems: "center", border: `1px solid ${T.border}`, borderRadius: 8, overflow: "hidden" }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ background: "none", border: "none", color: T.text0, padding: "10px 14px", cursor: "pointer", lineHeight: 0, transition: "background 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.background = T.bg3}
                onMouseLeave={e => e.currentTarget.style.background = "none"}><Icon.Minus /></button>
              <span style={{ padding: "0 14px", fontSize: 14, fontWeight: 600, minWidth: 36, textAlign: "center" }}>{qty}</span>
              <button onClick={() => setQty(qty + 1)} style={{ background: "none", border: "none", color: T.text0, padding: "10px 14px", cursor: "pointer", lineHeight: 0, transition: "background 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.background = T.bg3}
                onMouseLeave={e => e.currentTarget.style.background = "none"}><Icon.Plus /></button>
            </div>
            <button onClick={() => { onAddToCart(product, selectedSize, selectedColor, qty); onClose(); }} style={{
              flex: 1, background: T.accent, color: T.bg0, border: "none", borderRadius: 8, fontWeight: 700,
              fontSize: 13, letterSpacing: "0.1em", cursor: "pointer", fontFamily: T.fontSans, transition: "all 0.2s"
            }}
              onMouseEnter={e => e.currentTarget.style.background = T.accentLight}
              onMouseLeave={e => e.currentTarget.style.background = T.accent}>
              ADD TO CART
            </button>
            <button onClick={() => onWishlist(product.id)} style={{
              background: isWishlisted ? "rgba(200,169,110,0.1)" : T.bg3, border: `1px solid ${isWishlisted ? T.accent : T.border}`,
              color: isWishlisted ? T.accent : T.text1, borderRadius: 8, padding: "10px 14px", lineHeight: 0, cursor: "pointer", transition: "all 0.2s"
            }}><Icon.Heart filled={isWishlisted} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── CART DRAWER ───────────────────────────────────────────────── */
function CartDrawer({ cart, open, onClose, onUpdate, onRemove, onCheckout }) {
  const subtotal = cart.reduce((a, c) => a + c.price * c.qty, 0);
  const shipping = subtotal > 200 ? 0 : 18;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <>
      {open && <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 600, backdropFilter: "blur(4px)" }} />}
      <aside style={{
        position: "fixed", top: 0, right: 0, bottom: 0, width: 440, maxWidth: "100vw",
        background: T.bg1, borderLeft: `1px solid ${T.border}`,
        zIndex: 700, display: "flex", flexDirection: "column",
        transform: open ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.35s cubic-bezier(.4,0,.2,1)",
        boxShadow: open ? "-20px 0 60px rgba(0,0,0,0.5)" : "none",
      }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", borderBottom: `1px solid ${T.border}` }}>
          <div>
            <h2 style={{ fontFamily: T.fontDisplay, fontSize: 22, fontWeight: 400, color: T.text0 }}>Your Cart</h2>
            <p style={{ fontSize: 12, color: T.text2, marginTop: 2 }}>{cart.reduce((a, c) => a + c.qty, 0)} items</p>
          </div>
          <button onClick={onClose} style={{ background: T.bg2, border: `1px solid ${T.border}`, color: T.text1, borderRadius: 8, padding: 9, lineHeight: 0, cursor: "pointer" }}><Icon.X /></button>
        </div>

        {/* Free shipping progress */}
        {subtotal < 200 && (
          <div style={{ padding: "14px 24px", background: "rgba(200,169,110,0.06)", borderBottom: `1px solid ${T.border}` }}>
            <div style={{ fontSize: 12, color: T.text1, marginBottom: 8 }}>
              Add <strong style={{ color: T.accent }}>{fmt(200 - subtotal)}</strong> more for free shipping
            </div>
            <div style={{ height: 3, background: T.bg3, borderRadius: 2 }}>
              <div style={{ height: "100%", width: `${Math.min(100, (subtotal / 200) * 100)}%`, background: T.accent, borderRadius: 2, transition: "width 0.3s" }} />
            </div>
          </div>
        )}

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px", color: T.text2 }}>
              <div style={{ color: T.bg3, marginBottom: 20 }}><Icon.Package /></div>
              <div style={{ fontFamily: T.fontDisplay, fontSize: 22, color: T.text1, marginBottom: 8 }}>Your cart is empty</div>
              <p style={{ fontSize: 13 }}>Add items to get started</p>
            </div>
          ) : cart.map(item => (
            <div key={item.cartId} style={{ display: "flex", gap: 14, padding: "16px 0", borderBottom: `1px solid ${T.border}` }}>
              <div style={{ width: 72, height: 72, background: T.bg2, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, flexShrink: 0 }}>{item.emoji}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: T.text0, marginBottom: 4, lineHeight: 1.3 }}>{item.name}</div>
                {(item.selectedSize || item.selectedColor) && (
                  <div style={{ fontSize: 11, color: T.text2, marginBottom: 8 }}>
                    {item.selectedColor && <span>{item.selectedColor}</span>}
                    {item.selectedSize && <span> · Size {item.selectedSize}</span>}
                  </div>
                )}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", border: `1px solid ${T.border}`, borderRadius: 6, overflow: "hidden" }}>
                    <button onClick={() => onUpdate(item.cartId, -1)} style={{ background: "none", border: "none", color: T.text1, padding: "6px 10px", cursor: "pointer", lineHeight: 0, fontSize: 14 }}><Icon.Minus /></button>
                    <span style={{ padding: "0 8px", fontSize: 13, fontWeight: 600 }}>{item.qty}</span>
                    <button onClick={() => onUpdate(item.cartId, 1)} style={{ background: "none", border: "none", color: T.text1, padding: "6px 10px", cursor: "pointer", lineHeight: 0, fontSize: 14 }}><Icon.Plus /></button>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontWeight: 700, fontSize: 15, color: T.text0 }}>{fmt(item.price * item.qty)}</span>
                    <button onClick={() => onRemove(item.cartId)} style={{ background: "none", border: "none", color: T.text2, cursor: "pointer", padding: 4, transition: "color 0.2s" }}
                      onMouseEnter={e => e.currentTarget.style.color = T.danger}
                      onMouseLeave={e => e.currentTarget.style.color = T.text2}><Icon.X size={14} /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: "20px 24px", borderTop: `1px solid ${T.border}` }}>
            {[["Subtotal", fmt(subtotal)], ["Shipping", shipping === 0 ? "Free" : fmt(shipping)], ["Tax (8%)", fmt(tax)]].map(([l, v]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: T.text1, marginBottom: 10 }}>
                <span>{l}</span><span style={{ color: v === "Free" ? T.success : T.text0 }}>{v}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, fontWeight: 700, color: T.text0, padding: "12px 0 0", borderTop: `1px solid ${T.border}` }}>
              <span>Total</span><span style={{ color: T.accent, fontFamily: T.fontDisplay, fontSize: 22 }}>{fmt(total)}</span>
            </div>
            <button onClick={onCheckout} style={{
              width: "100%", marginTop: 16, background: T.accent, color: T.bg0, border: "none", padding: 16, borderRadius: 8,
              fontWeight: 700, fontSize: 14, letterSpacing: "0.1em", cursor: "pointer", fontFamily: T.fontSans, transition: "all 0.2s"
            }}
              onMouseEnter={e => e.currentTarget.style.background = T.accentLight}
              onMouseLeave={e => e.currentTarget.style.background = T.accent}>
              PROCEED TO CHECKOUT →
            </button>
            <p style={{ textAlign: "center", fontSize: 11, color: T.text2, marginTop: 12 }}>🔒 Secured with 256-bit SSL encryption</p>
          </div>
        )}
      </aside>
    </>
  );
}

/* ─── SHOP PAGE ─────────────────────────────────────────────────── */
function ShopPage({ cart, wishlist, onAddToCart, onWishlist, searchVal, activeCategory, setActiveCategory }) {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [sortBy, setSortBy] = useState("featured");

  const filtered = PRODUCTS.filter(p => {
    const catMatch = activeCategory === "All" || p.category === activeCategory;
    const searchMatch = !searchVal || p.name.toLowerCase().includes(searchVal.toLowerCase()) || p.category.toLowerCase().includes(searchVal.toLowerCase());
    return catMatch && searchMatch;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "newest") return (b.new ? 1 : 0) - (a.new ? 1 : 0);
    return 0;
  });

  return (
    <div>
      <Hero setCategory={setActiveCategory} />
      <TrustBar />

      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "48px 24px" }}>
        {/* Category filter */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28, flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)} style={{
                padding: "8px 18px", borderRadius: 6, border: `1px solid ${activeCategory === cat ? T.accent : T.border}`,
                background: activeCategory === cat ? "rgba(200,169,110,0.1)" : "transparent",
                color: activeCategory === cat ? T.accent : T.text1,
                fontSize: 12, fontWeight: 600, letterSpacing: "0.06em", cursor: "pointer",
                transition: "all 0.2s", fontFamily: T.fontSans,
              }}>{cat.toUpperCase()}</button>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 12, color: T.text2 }}>{sorted.length} products</span>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{
              background: T.bg2, border: `1px solid ${T.border}`, color: T.text0, borderRadius: 6,
              padding: "8px 12px", fontSize: 12, fontFamily: T.fontSans, outline: "none", cursor: "pointer"
            }}>
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {sorted.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 20px", color: T.text2 }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <div style={{ fontFamily: T.fontDisplay, fontSize: 24, color: T.text1, marginBottom: 8 }}>No products found</div>
            <p style={{ fontSize: 14 }}>Try adjusting your search or filters</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
            {sorted.map(p => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct}
                onAddToCart={onAddToCart} isWishlisted={wishlist.has(p.id)} onWishlist={onWishlist} />
            ))}
          </div>
        )}
      </div>

      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)}
          onAddToCart={onAddToCart} isWishlisted={wishlist.has(quickViewProduct.id)} onWishlist={onWishlist} />
      )}
    </div>
  );
}

/* ─── CHECKOUT PAGE ─────────────────────────────────────────────── */
function CheckoutPage({ cart, onBack, onOrderComplete }) {
  const [step, setStep] = useState(1); // 1: Shipping, 2: Payment, 3: Review
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", address: "", city: "", state: "", zip: "", country: "US", phone: "", cardNum: "", cardExp: "", cardCvv: "", cardName: "", payMethod: "card" });
  const [loading, setLoading] = useState(false);

  const subtotal = cart.reduce((a, c) => a + c.price * c.qty, 0);
  const shipping = subtotal > 200 ? 0 : 18;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const inputStyle = { width: "100%", background: T.bg2, border: `1px solid ${T.border}`, borderRadius: 8, padding: "11px 14px", color: T.text0, fontSize: 14, fontFamily: T.fontSans, outline: "none", transition: "border-color 0.2s" };
  const labelStyle = { fontSize: 11, color: T.text2, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", display: "block", marginBottom: 6 };

  const placeOrder = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onOrderComplete(randId(), total); }, 1800);
  };

  const steps = ["Shipping", "Payment", "Review"];

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }}>
      <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 8, background: "none", border: "none", color: T.text1, cursor: "pointer", fontSize: 13, marginBottom: 32, fontFamily: T.fontSans, transition: "color 0.2s" }}
        onMouseEnter={e => e.currentTarget.style.color = T.text0}
        onMouseLeave={e => e.currentTarget.style.color = T.text1}>
        <Icon.ArrowLeft /> Back to Shop
      </button>

      {/* Step indicator */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: 40 }}>
        {steps.map((s, i) => (
          <div key={s} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
                background: i + 1 < step ? T.accent : i + 1 === step ? T.accent : T.bg3,
                color: i + 1 <= step ? T.bg0 : T.text2, fontSize: 13, fontWeight: 700, border: `2px solid ${i + 1 <= step ? T.accent : T.border}`,
                transition: "all 0.3s"
              }}>
                {i + 1 < step ? <Icon.Check /> : i + 1}
              </div>
              <span style={{ fontSize: 13, fontWeight: 600, color: i + 1 === step ? T.text0 : T.text2 }}>{s}</span>
            </div>
            {i < steps.length - 1 && <div style={{ height: 1, width: 60, background: i + 1 < step ? T.accent : T.border, margin: "0 16px", transition: "background 0.3s" }} />}
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 28, alignItems: "start" }}>
        {/* Left form */}
        <div>
          {step === 1 && (
            <div style={{ background: T.bg1, border: `1px solid ${T.border}`, borderRadius: 12, padding: 32 }} className="fade-in">
              <h2 style={{ fontFamily: T.fontDisplay, fontSize: 24, marginBottom: 24, color: T.text0 }}>Shipping Information</h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                <div><label style={labelStyle}>First Name</label><input style={inputStyle} value={form.firstName} onChange={e => update("firstName", e.target.value)} placeholder="John" onFocus={e => e.target.style.borderColor = T.accent} onBlur={e => e.target.style.borderColor = T.border} /></div>
                <div><label style={labelStyle}>Last Name</label><input style={inputStyle} value={form.lastName} onChange={e => update("lastName", e.target.value)} placeholder="Doe" onFocus={e => e.target.style.borderColor = T.accent} onBlur={e => e.target.style.borderColor = T.border} /></div>
              </div>
              <div style={{ marginBottom: 16 }}><label style={labelStyle}>Email Address</label><input style={inputStyle} type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="john@example.com" onFocus={e => e.target.style.borderColor = T.accent} onBlur={e => e.target.style.borderColor = T.border} /></div>
              <div style={{ marginBottom: 16 }}><label style={labelStyle}>Phone</label><input style={inputStyle} value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="+1 (555) 000-0000" onFocus={e => e.target.style.borderColor = T.accent} onBlur={e => e.target.style.borderColor = T.border} /></div>
              <div style={{ marginBottom: 16 }}><label style={labelStyle}>Street Address</label><input style={inputStyle} value={form.address} onChange={e => update("address", e.target.value)} placeholder="123 Main Street, Apt 4B" onFocus={e => e.target.style.borderColor = T.accent} onBlur={e => e.target.style.borderColor = T.border} /></div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                <div><label style={labelStyle}>City</label><input style={inputStyle} value={form.city} onChange={e => update("city", e.target.value)} placeholder="New York" onFocus={e => e.target.style.borderColor = T.accent} onBlur={e => e.target.style.borderColor = T.border} /></div>
                <div><label style={labelStyle}>State</label><input style={inputStyle} value={form.state} onChange={e => update("state", e.target.value)} placeholder="NY" onFocus={e => e.target.style.borderColor = T.accent} onBlur={e => e.target.style.borderColor = T.border} /></div>
                <div><label style={labelStyle}>ZIP Code</label><input style={inputStyle} value={form.zip} onChange={e => update("zip", e.target.value)} placeholder="10001" onFocus={e => e.target.style.borderColor = T.accent} onBlur={e => e.target.style.borderColor = T.border} /></div>
              </div>
              <button onClick={() => setStep(2)} style={{ marginTop: 28, background: T.accent, color: T.bg0, border: "none", padding: "14px 32px", borderRadius: 8, fontWeight: 700, fontSize: 13, letterSpacing: "0.1em", cursor: "pointer", fontFamily: T.fontSans }}>CONTINUE TO PAYMENT →</button>
            </div>
          )}

          {step === 2 && (
            <div style={{ background: T.bg1, border: `1px solid ${T.border}`, borderRadius: 12, padding: 32 }} className="fade-in">
              <h2 style={{ fontFamily: T.fontDisplay, fontSize: 24, marginBottom: 24, color: T.text0 }}>Payment Details</h2>
              {/* Payment methods */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, marginBottom: 28 }}>
                {[["card", "💳", "Credit Card"], ["paypal", "🅿️", "PayPal"], ["apple", "🍎", "Apple Pay"]].map(([val, ico, label]) => (
                  <button key={val} onClick={() => update("payMethod", val)} style={{
                    border: `1.5px solid ${form.payMethod === val ? T.accent : T.border}`,
                    background: form.payMethod === val ? "rgba(200,169,110,0.08)" : "transparent",
                    borderRadius: 8, padding: "12px 8px", cursor: "pointer", transition: "all 0.2s", textAlign: "center"
                  }}>
                    <div style={{ fontSize: 22, marginBottom: 4 }}>{ico}</div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: form.payMethod === val ? T.accent : T.text1, letterSpacing: "0.05em" }}>{label}</div>
                  </button>
                ))}
              </div>
              {form.payMethod === "card" && (
                <>
                  <div style={{ marginBottom: 16 }}><label style={labelStyle}>Cardholder Name</label><input style={inputStyle} value={form.cardName} onChange={e => update("cardName", e.target.value)} placeholder="John Doe" onFocus={e => e.target.style.borderColor = T.accent} onBlur={e => e.target.style.borderColor = T.border} /></div>
                  <div style={{ marginBottom: 16 }}><label style={labelStyle}>Card Number</label><input style={inputStyle} value={form.cardNum} onChange={e => update("cardNum", e.target.value)} placeholder="4242 4242 4242 4242" maxLength={19} onFocus={e => e.target.style.borderColor = T.accent} onBlur={e => e.target.style.borderColor = T.border} /></div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div><label style={labelStyle}>Expiry Date</label><input style={inputStyle} value={form.cardExp} onChange={e => update("cardExp", e.target.value)} placeholder="MM / YY" onFocus={e => e.target.style.borderColor = T.accent} onBlur={e => e.target.style.borderColor = T.border} /></div>
                    <div><label style={labelStyle}>CVV</label><input style={inputStyle} value={form.cardCvv} onChange={e => update("cardCvv", e.target.value)} placeholder="•••" maxLength={4} onFocus={e => e.target.style.borderColor = T.accent} onBlur={e => e.target.style.borderColor = T.border} /></div>
                  </div>
                </>
              )}
              <div style={{ display: "flex", gap: 10, marginTop: 28 }}>
                <button onClick={() => setStep(1)} style={{ background: T.bg3, color: T.text1, border: `1px solid ${T.border}`, padding: "14px 24px", borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: T.fontSans }}>← Back</button>
                <button onClick={() => setStep(3)} style={{ background: T.accent, color: T.bg0, border: "none", padding: "14px 32px", borderRadius: 8, fontWeight: 700, fontSize: 13, letterSpacing: "0.1em", cursor: "pointer", fontFamily: T.fontSans }}>REVIEW ORDER →</button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ background: T.bg1, border: `1px solid ${T.border}`, borderRadius: 12, padding: 32 }} className="fade-in">
              <h2 style={{ fontFamily: T.fontDisplay, fontSize: 24, marginBottom: 24, color: T.text0 }}>Review Your Order</h2>
              {cart.map(item => (
                <div key={item.cartId} style={{ display: "flex", gap: 14, padding: "14px 0", borderBottom: `1px solid ${T.border}`, alignItems: "center" }}>
                  <div style={{ width: 56, height: 56, background: T.bg2, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, flexShrink: 0 }}>{item.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: T.text0 }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: T.text2 }}>Qty: {item.qty} {item.selectedColor ? `· ${item.selectedColor}` : ""} {item.selectedSize ? `· Size ${item.selectedSize}` : ""}</div>
                  </div>
                  <div style={{ fontWeight: 700, color: T.text0 }}>{fmt(item.price * item.qty)}</div>
                </div>
              ))}
              <div style={{ marginTop: 20, padding: "16px 0 0", borderTop: `1px solid ${T.border}` }}>
                <p style={{ fontSize: 13, color: T.text2 }}>Shipping to: <strong style={{ color: T.text0 }}>{form.address || "123 Main St"}, {form.city || "New York"}</strong></p>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
                <button onClick={() => setStep(2)} style={{ background: T.bg3, color: T.text1, border: `1px solid ${T.border}`, padding: "14px 24px", borderRadius: 8, fontWeight: 600, fontSize: 13, cursor: "pointer", fontFamily: T.fontSans }}>← Back</button>
                <button onClick={placeOrder} disabled={loading} style={{
                  flex: 1, background: loading ? T.bg3 : T.accent, color: loading ? T.text2 : T.bg0,
                  border: "none", padding: "14px 32px", borderRadius: 8, fontWeight: 700, fontSize: 14,
                  letterSpacing: "0.1em", cursor: loading ? "default" : "pointer", fontFamily: T.fontSans, transition: "all 0.2s"
                }}>
                  {loading ? "PROCESSING..." : `PLACE ORDER · ${fmt(total)}`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary */}
        <div style={{ background: T.bg1, border: `1px solid ${T.border}`, borderRadius: 12, padding: 24, position: "sticky", top: 100 }}>
          <h3 style={{ fontFamily: T.fontDisplay, fontSize: 20, marginBottom: 20, color: T.text0 }}>Order Summary</h3>
          <div style={{ maxHeight: 280, overflowY: "auto", marginBottom: 20 }}>
            {cart.map(item => (
              <div key={item.cartId} style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 14 }}>
                <div style={{ width: 44, height: 44, background: T.bg2, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0, position: "relative" }}>
                  {item.emoji}
                  <span style={{ position: "absolute", top: -6, right: -6, background: T.accent, color: T.bg0, width: 18, height: 18, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700 }}>{item.qty}</span>
                </div>
                <div style={{ flex: 1, fontSize: 12, color: T.text1, lineHeight: 1.4 }}>{item.name}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: T.text0, flexShrink: 0 }}>{fmt(item.price * item.qty)}</div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 16 }}>
            {[["Subtotal", fmt(subtotal)], ["Shipping", shipping === 0 ? "Free" : fmt(shipping)], ["Tax (8%)", fmt(tax)]].map(([l, v]) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: T.text1, marginBottom: 10 }}>
                <span>{l}</span><span style={{ color: v === "Free" ? T.success : T.text0 }}>{v}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 16, color: T.text0, paddingTop: 12, borderTop: `1px solid ${T.border}`, marginTop: 4 }}>
              <span>Total</span>
              <span style={{ color: T.accent, fontFamily: T.fontDisplay, fontSize: 22 }}>{fmt(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── SUCCESS PAGE ───────────────────────────────────────────────── */
function SuccessPage({ orderId, total, onContinue }) {
  return (
    <div style={{ maxWidth: 600, margin: "80px auto", padding: "0 24px", textAlign: "center" }} className="fade-up">
      <div style={{ width: 100, height: 100, background: "rgba(39,174,96,0.1)", border: `2px solid ${T.success}`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 32px", fontSize: 44 }}>🎉</div>
      <div style={{ fontFamily: T.fontDisplay, fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 300, color: T.text0, marginBottom: 12, lineHeight: 1.2 }}>Order Confirmed!</div>
      <p style={{ color: T.text1, fontSize: 15, lineHeight: 1.7, maxWidth: 420, margin: "0 auto 28px" }}>
        Thank you for your purchase. Your order is being prepared with care and will ship within 1–2 business days.
      </p>
      <div style={{ background: T.bg1, border: `1px solid ${T.border}`, borderRadius: 12, padding: "20px 28px", marginBottom: 32, display: "inline-block" }}>
        <div style={{ fontSize: 11, color: T.text2, fontWeight: 700, letterSpacing: "0.1em", marginBottom: 6, textTransform: "uppercase" }}>Order Number</div>
        <div style={{ fontFamily: T.fontDisplay, fontSize: 24, color: T.accent, fontWeight: 600 }}>{orderId}</div>
        <div style={{ fontSize: 13, color: T.text1, marginTop: 6 }}>Total: {fmt(total)}</div>
      </div>
      <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
        <button onClick={onContinue} style={{ background: T.accent, color: T.bg0, border: "none", padding: "14px 32px", borderRadius: 8, fontWeight: 700, fontSize: 13, letterSpacing: "0.1em", cursor: "pointer", fontFamily: T.fontSans }}>CONTINUE SHOPPING</button>
        <button style={{ background: "transparent", color: T.text0, border: `1px solid ${T.border}`, padding: "14px 24px", borderRadius: 8, fontWeight: 500, fontSize: 13, cursor: "pointer", fontFamily: T.fontSans }}>Track Order</button>
      </div>
    </div>
  );
}

/* ─── ORDERS PAGE ─────────────────────────────────────────────────── */
function OrdersPage({ orders, onContinue }) {
  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px" }}>
      <button onClick={onContinue} style={{ display: "flex", alignItems: "center", gap: 8, background: "none", border: "none", color: T.text1, cursor: "pointer", fontSize: 13, marginBottom: 32, fontFamily: T.fontSans }}
        onMouseEnter={e => e.currentTarget.style.color = T.text0}
        onMouseLeave={e => e.currentTarget.style.color = T.text1}>
        <Icon.ArrowLeft /> Back to Shop
      </button>
      <h1 style={{ fontFamily: T.fontDisplay, fontSize: 36, fontWeight: 300, marginBottom: 32, color: T.text0 }}>My Orders</h1>
      {orders.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 20px", color: T.text2 }}>
          <div style={{ color: T.bg3, marginBottom: 20, display: "inline-block" }}><Icon.Package /></div>
          <div style={{ fontFamily: T.fontDisplay, fontSize: 26, color: T.text1, marginBottom: 8 }}>No orders yet</div>
          <button onClick={onContinue} style={{ marginTop: 20, background: T.accent, color: T.bg0, border: "none", padding: "12px 28px", borderRadius: 8, fontWeight: 700, cursor: "pointer", fontFamily: T.fontSans }}>Start Shopping</button>
        </div>
      ) : orders.map(ord => (
        <div key={ord.id} style={{ background: T.bg1, border: `1px solid ${T.border}`, borderRadius: 12, marginBottom: 16, overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", borderBottom: `1px solid ${T.border}` }}>
            <div>
              <div style={{ fontFamily: T.fontDisplay, fontSize: 18, color: T.accent }}>{ord.id}</div>
              <div style={{ fontSize: 12, color: T.text2, marginTop: 2 }}>{ord.date}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ background: "rgba(39,174,96,0.1)", color: T.success, border: `1px solid rgba(39,174,96,0.2)`, padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>Processing</span>
              <span style={{ fontFamily: T.fontDisplay, fontSize: 22, color: T.text0 }}>{fmt(ord.total)}</span>
            </div>
          </div>
          <div style={{ padding: "16px 24px", display: "flex", flexWrap: "wrap", gap: 10 }}>
            {ord.items.map(item => (
              <div key={item.cartId} style={{ display: "flex", alignItems: "center", gap: 8, background: T.bg2, borderRadius: 8, padding: "8px 12px" }}>
                <span style={{ fontSize: 20 }}>{item.emoji}</span>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: T.text0 }}>{item.name}</div>
                  <div style={{ fontSize: 11, color: T.text2 }}>Qty: {item.qty}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ─── WISHLIST PAGE ─────────────────────────────────────────────── */
function WishlistPage({ wishlist, onAddToCart, onWishlist, onBack }) {
  const wished = PRODUCTS.filter(p => wishlist.has(p.id));
  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }}>
      <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 8, background: "none", border: "none", color: T.text1, cursor: "pointer", fontSize: 13, marginBottom: 32, fontFamily: T.fontSans }}>
        <Icon.ArrowLeft /> Back to Shop
      </button>
      <h1 style={{ fontFamily: T.fontDisplay, fontSize: 36, fontWeight: 300, marginBottom: 32, color: T.text0 }}>Wishlist <span style={{ color: T.accent }}>({wished.length})</span></h1>
      {wished.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 20px", color: T.text2 }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🤍</div>
          <div style={{ fontFamily: T.fontDisplay, fontSize: 26, color: T.text1, marginBottom: 8 }}>Your wishlist is empty</div>
          <button onClick={onBack} style={{ marginTop: 20, background: T.accent, color: T.bg0, border: "none", padding: "12px 28px", borderRadius: 8, fontWeight: 700, cursor: "pointer", fontFamily: T.fontSans }}>Explore Products</button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
          {wished.map(p => <ProductCard key={p.id} product={p} onQuickView={() => {}} onAddToCart={onAddToCart} isWishlisted={true} onWishlist={onWishlist} />)}
        </div>
      )}
    </div>
  );
}

/* ─── FOOTER ────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer style={{ background: T.bg1, borderTop: `1px solid ${T.border}`, marginTop: 80 }}>
      <div style={{ maxWidth: 1400, margin: "0 auto", padding: "60px 24px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
              <div style={{ width: 28, height: 28, background: T.accent, borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: T.fontDisplay, fontWeight: 600, fontSize: 16, color: T.bg0 }}>L</div>
              <span style={{ fontFamily: T.fontSans, fontWeight: 700, fontSize: 16, letterSpacing: "0.15em", color: T.text0 }}>LUXÉ</span>
            </div>
            <p style={{ color: T.text2, fontSize: 13, lineHeight: 1.7, maxWidth: 280 }}>Curated excellence. Each piece selected for its provenance, material integrity, and enduring relevance.</p>
          </div>
          {[["Shop", ["New Arrivals", "Best Sellers", "Sale", "Collections", "Brands"]], ["Support", ["Contact Us", "Shipping Policy", "Returns", "Size Guide", "FAQ"]], ["Company", ["About", "Careers", "Press", "Sustainability", "Legal"]]].map(([title, links]) => (
            <div key={title}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", color: T.text0, marginBottom: 16, textTransform: "uppercase" }}>{title}</div>
              {links.map(l => <div key={l} style={{ fontSize: 13, color: T.text2, marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.color = T.text0}
                onMouseLeave={e => e.currentTarget.style.color = T.text2}>{l}</div>)}
            </div>
          ))}
        </div>
        <div style={{ borderTop: `1px solid ${T.border}`, paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <p style={{ fontSize: 12, color: T.text2 }}>© 2025 LUXÉ. All rights reserved.</p>
          <div style={{ display: "flex", gap: 8 }}>
            {["Visa", "Mastercard", "AMEX", "PayPal"].map(p => (
              <span key={p} style={{ background: T.bg3, border: `1px solid ${T.border}`, borderRadius: 4, padding: "4px 8px", fontSize: 10, fontWeight: 700, color: T.text2, letterSpacing: "0.05em" }}>{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── ROOT APP ──────────────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState("shop"); // shop | checkout | success | orders | wishlist
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState(new Set());
  const [cartOpen, setCartOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [searchVal, setSearchVal] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [orders, setOrders] = useState([]);
  const [lastOrder, setLastOrder] = useState(null);
  const toastIdRef = useRef(0);

  const showToast = useCallback((message, icon = "✓", type = "success") => {
    const id = ++toastIdRef.current;
    setToasts(t => [...t, { id, message, icon, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000);
  }, []);

  const removeToast = useCallback((id) => setToasts(t => t.filter(x => x.id !== id)), []);

  const addToCart = useCallback((product, size, color, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === product.id && c.selectedSize === size && c.selectedColor === color);
      if (existing) return prev.map(c => c.cartId === existing.cartId ? { ...c, qty: c.qty + qty } : c);
      return [...prev, { ...product, qty, selectedSize: size, selectedColor: color, cartId: `${product.id}-${size}-${color}-${Date.now()}` }];
    });
    showToast(`${product.name} added to cart`, "🛍️");
  }, [showToast]);

  const updateCart = useCallback((cartId, delta) => {
    setCart(prev => prev.map(c => c.cartId === cartId ? { ...c, qty: Math.max(1, c.qty + delta) } : c));
  }, []);

  const removeFromCart = useCallback((cartId) => {
    setCart(prev => prev.filter(c => c.cartId !== cartId));
    showToast("Item removed", "🗑️");
  }, [showToast]);

  const toggleWishlist = useCallback((id) => {
    setWishlist(prev => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); showToast("Removed from wishlist", "💔"); }
      else { next.add(id); showToast("Added to wishlist", "❤️"); }
      return next;
    });
  }, [showToast]);

  const handleCheckout = () => { setCartOpen(false); setPage("checkout"); };

  const handleOrderComplete = (orderId, total) => {
    const order = { id: orderId, total, date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }), items: [...cart] };
    setOrders(prev => [order, ...prev]);
    setLastOrder({ id: orderId, total });
    setCart([]);
    setPage("success");
  };

  const cartCount = cart.reduce((a, c) => a + c.qty, 0);

  return (
    <>
      <FontLink />
      <GlobalStyle />
      <Navbar
        cartCount={cartCount} wishCount={wishlist.size} onCartOpen={() => setCartOpen(true)}
        page={page} setPage={setPage} searchVal={searchVal} setSearchVal={setSearchVal}
        mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen}
      />
      <CartDrawer cart={cart} open={cartOpen} onClose={() => setCartOpen(false)} onUpdate={updateCart} onRemove={removeFromCart} onCheckout={handleCheckout} />

      <main>
        {page === "shop" && <ShopPage cart={cart} wishlist={wishlist} onAddToCart={addToCart} onWishlist={toggleWishlist} searchVal={searchVal} activeCategory={activeCategory} setActiveCategory={setActiveCategory} />}
        {page === "checkout" && (cart.length > 0 ? <CheckoutPage cart={cart} onBack={() => setPage("shop")} onOrderComplete={handleOrderComplete} /> : <div style={{ textAlign: "center", padding: "80px 24px" }}><div style={{ fontFamily: T.fontDisplay, fontSize: 28, color: T.text1, marginBottom: 16 }}>Your cart is empty</div><button onClick={() => setPage("shop")} style={{ background: T.accent, color: T.bg0, border: "none", padding: "12px 28px", borderRadius: 8, fontWeight: 700, cursor: "pointer", fontFamily: T.fontSans }}>Go Shopping</button></div>)}
        {page === "success" && lastOrder && <SuccessPage orderId={lastOrder.id} total={lastOrder.total} onContinue={() => setPage("shop")} />}
        {page === "orders" && <OrdersPage orders={orders} onContinue={() => setPage("shop")} />}
        {page === "wishlist" && <WishlistPage wishlist={wishlist} onAddToCart={addToCart} onWishlist={toggleWishlist} onBack={() => setPage("shop")} />}
      </main>

      <Footer />
      <Toast toasts={toasts} remove={removeToast} />
    </>
  );
}