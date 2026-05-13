import { useEffect, useRef, useState } from "react";

/**
 * Footer.tsx — The ThirdPerson AI
 *
 * Pure black page bg. Rounded-corner footer card floating on top of it.
 * Palette: #000 outer | #0a0806 footer bg | #f0ece4 warm white | #c8850a / #e8a020 gold-orange
 * Typography: Cinzel (display) · Cormorant Garamond (body italic)
 */

// ─── Helpers ───────────────────────────────────────────────────────────────────
function useInView(threshold = 0.08) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Neural threads ────────────────────────────────────────────────────────────


// ─── Logo mark SVG ─────────────────────────────────────────────────────────────
function LogoMark({ size = 42 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <circle cx="22" cy="22" r="20" stroke="rgba(200,133,10,0.22)" strokeWidth="0.8" />
      <circle cx="22" cy="22" r="13" stroke="rgba(200,133,10,0.15)" strokeWidth="0.6" />
      <line x1="22" y1="2"  x2="22" y2="9"  stroke="rgba(200,133,10,0.55)" strokeWidth="1" />
      <line x1="22" y1="35" x2="22" y2="42" stroke="rgba(200,133,10,0.55)" strokeWidth="1" />
      <line x1="2"  y1="22" x2="9"  y2="22" stroke="rgba(200,133,10,0.55)" strokeWidth="1" />
      <line x1="35" y1="22" x2="42" y2="22" stroke="rgba(200,133,10,0.55)" strokeWidth="1" />
      <circle cx="22" cy="22" r="2.8" fill="#c8850a" opacity="0.9" />
      <circle cx="22" cy="22" r="1.2" fill="#f0ece4" opacity="0.7" />
      <line x1="7"  y1="7"  x2="10" y2="10" stroke="rgba(200,133,10,0.2)" strokeWidth="0.7" />
      <line x1="37" y1="7"  x2="34" y2="10" stroke="rgba(200,133,10,0.2)" strokeWidth="0.7" />
      <line x1="37" y1="37" x2="34" y2="34" stroke="rgba(200,133,10,0.2)" strokeWidth="0.7" />
      <line x1="7"  y1="37" x2="10" y2="34" stroke="rgba(200,133,10,0.2)" strokeWidth="0.7" />
    </svg>
  );
}

// ─── Hairline ──────────────────────────────────────────────────────────────────
function Hairline() {
  return (
    <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(200,133,10,0.22), transparent)" }} />
  );
}

// ─── Social link ───────────────────────────────────────────────────────────────
function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const [hover, setHover] = useState(false);
  return (
    <a
      href={href} aria-label={label}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        width: 36, height: 36,
        border: `1px solid ${hover ? "rgba(200,133,10,0.55)" : "rgba(200,133,10,0.18)"}`,
        borderRadius: "2px",
        color: hover ? "#c8850a" : "rgba(240,236,228,0.38)",
        boxShadow: hover ? "0 0 14px rgba(200,133,10,0.16)" : "none",
        transition: "all 0.22s ease",
        textDecoration: "none",
      }}
    >
      {children}
    </a>
  );
}

// ─── Nav link ──────────────────────────────────────────────────────────────────
function NL({ href, children }: { href: string; children: React.ReactNode }) {
  const [hover, setHover] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontStyle: "italic", fontWeight: 300,
        fontSize: "0.88rem", letterSpacing: "0.04em",
        color: hover ? "rgba(240,236,228,0.72)" : "rgba(240,236,228,0.35)",
        textDecoration: "none",
        display: "block", marginBottom: "0.65rem",
        transition: "color 0.2s",
      }}
    >
      {children}
    </a>
  );
}

// ─── Email waitlist input ──────────────────────────────────────────────────────
function EmailInput() {
  const [val, setVal] = useState("");
  const [sent, setSent] = useState(false);
  const [btnHover, setBtnHover] = useState(false);
  if (sent) return (
    <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "0.9rem", color: "#c8850a", letterSpacing: "0.04em" }}>
      You're on the list — we'll be in touch.
    </p>
  );
  return (
    <div style={{ display: "flex" }}>
      <input
        type="email" placeholder="your@email.com" value={val}
        onChange={e => setVal(e.target.value)}
        onKeyDown={e => e.key === "Enter" && val.trim() && setSent(true)}
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontStyle: "italic", fontSize: "0.88rem", letterSpacing: "0.03em",
          color: "#f0ece4",
          background: "rgba(200,133,10,0.05)",
          border: "1px solid rgba(200,133,10,0.2)", borderRight: "none",
          padding: "10px 16px", outline: "none",
          width: 210, borderRadius: "2px 0 0 2px",
          caretColor: "#c8850a",
        }}
      />
      <button
        onClick={() => val.trim() && setSent(true)}
        onMouseEnter={() => setBtnHover(true)} onMouseLeave={() => setBtnHover(false)}
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: "0.5rem", letterSpacing: "0.3em", textTransform: "uppercase",
          color: "#0a0806",
          background: "linear-gradient(135deg, #e8a020 0%, #c8850a 100%)",
          border: "none", padding: "10px 16px",
          cursor: "pointer", borderRadius: "0 2px 2px 0",
          opacity: btnHover ? 0.85 : 1,
          transition: "opacity 0.2s",
          whiteSpace: "nowrap",
        }}
      >
        Notify Me
      </button>
    </div>
  );
}

// ─── Main Footer Component ─────────────────────────────────────────────────────
export default function Footer() {
  const { ref, inView } = useInView(0.06);

  const NAV = [
    {
      heading: "Product",
      links: [
        { l: "How It Works", h: "#" },
        { l: "Flash Cards",  h: "#" },
        { l: "Deep Analysis", h: "#" },
        { l: "Pricing",      h: "#" },
      ],
    },
    {
      heading: "Company",
      links: [
        { l: "About",    h: "#" },
        { l: "Research", h: "#" },
        { l: "Blog",     h: "#" },
        { l: "Careers",  h: "#" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { l: "Privacy Policy",   h: "#" },
        { l: "Terms of Service", h: "#" },
        { l: "Data Handling",    h: "#" },
        { l: "Cookie Policy",    h: "#" },
      ],
    },
    {
      heading: "Connect",
      links: [
        { l: "hello@thirdperson.ai", h: "mailto:hello@thirdperson.ai" },
        { l: "Twitter / X",         h: "#" },
        { l: "LinkedIn",            h: "#" },
        { l: "Press Kit",           h: "#" },
      ],
    },
  ];


  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap');
        html, body { background: #000 !important; margin: 0; padding: 0; }

        @keyframes glowBreathe  { 0%,100%{opacity:0.55} 50%{opacity:1} }
        @keyframes spinSlow     { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes shimmerSweep { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes tagScroll    { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }

        .f-breathe   { animation: glowBreathe  4.5s ease-in-out infinite; }
        .f-spin      { animation: spinSlow     24s  linear    infinite; }
        .f-shimmer   {
          background: linear-gradient(100deg, #c8850a 0%, #f0ece4 38%, #e8a020 52%, #f0ece4 66%, #c8850a 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmerSweep 5s linear infinite;
        }
        .f-tag-track { display:flex; width:max-content; animation: tagScroll 22s linear infinite; }
        .f-tag-track:hover { animation-play-state: paused; }

        .f-fade {
          opacity: 0; transform: translateY(18px);
          transition: opacity 0.85s ease, transform 0.85s ease;
        }
        .f-fade.vis { opacity: 1; transform: translateY(0); }

        .f-col-head {
          font-family: 'Cinzel', serif;
          font-size: 0.57rem; letter-spacing: 0.38em; text-transform: uppercase;
          color: rgba(200,133,10,0.62); margin-bottom: 1.1rem;
        }
      `}</style>

      {/* ── Outer pure black canvas ─────────────────────────────────────────── */}
      <div style={{ background: "#000", padding: "0 clamp(1rem, 4vw, 3.5rem) clamp(2rem, 5vw, 3.5rem)" }}>

        {/* ── Footer card ──────────────────────────────────────────────────── */}
        <footer
          ref={ref as React.RefObject<HTMLElement>}
          style={{
            position: "relative",
            background: "#0a0806",
            backgroundImage: "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(200,133,10,0.06) 0%, transparent 65%)",
            border: "1px solid rgba(200,133,10,0.16)",
            borderRadius: "24px",
            overflow: "hidden",
          }}
        >
          {/* Noise */}
          <div style={{
            position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none", opacity: 0.03,
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundSize: "180px 180px",
          }} />

          {/* Ambient top glow */}
          <div className="f-breathe" style={{
            position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
            width: "65%", height: "280px",
            background: "radial-gradient(ellipse, rgba(200,133,10,0.07) 0%, transparent 70%)",
            pointerEvents: "none", zIndex: 0,
          }} />


          {/* Corner brackets */}
          {/* TL */}
          <div style={{ position:"absolute", top:16, left:16, width:26, height:26, opacity:0.45, pointerEvents:"none", zIndex:2 }}>
            <div style={{ position:"absolute", top:0, left:0, width:"100%", height:1, background:"linear-gradient(to right, #c8850a, transparent)" }}/>
            <div style={{ position:"absolute", top:0, left:0, height:"100%", width:1, background:"linear-gradient(to bottom, #c8850a, transparent)" }}/>
          </div>
          {/* TR */}
          <div style={{ position:"absolute", top:16, right:16, width:26, height:26, opacity:0.45, pointerEvents:"none", zIndex:2 }}>
            <div style={{ position:"absolute", top:0, right:0, width:"100%", height:1, background:"linear-gradient(to left, #c8850a, transparent)" }}/>
            <div style={{ position:"absolute", top:0, right:0, height:"100%", width:1, background:"linear-gradient(to bottom, #c8850a, transparent)" }}/>
          </div>
          {/* BL */}
          <div style={{ position:"absolute", bottom:16, left:16, width:26, height:26, opacity:0.45, pointerEvents:"none", zIndex:2 }}>
            <div style={{ position:"absolute", bottom:0, left:0, width:"100%", height:1, background:"linear-gradient(to right, #c8850a, transparent)" }}/>
            <div style={{ position:"absolute", bottom:0, left:0, height:"100%", width:1, background:"linear-gradient(to top, #c8850a, transparent)" }}/>
          </div>
          {/* BR */}
          <div style={{ position:"absolute", bottom:16, right:16, width:26, height:26, opacity:0.45, pointerEvents:"none", zIndex:2 }}>
            <div style={{ position:"absolute", bottom:0, right:0, width:"100%", height:1, background:"linear-gradient(to left, #c8850a, transparent)" }}/>
            <div style={{ position:"absolute", bottom:0, right:0, height:"100%", width:1, background:"linear-gradient(to top, #c8850a, transparent)" }}/>
          </div>

          {/* ══════════════════════════════════════════════════════════════════
              TOP — Brand block + nav columns
          ══════════════════════════════════════════════════════════════════ */}
          <div
            className="relative z-10"
            style={{ padding: "clamp(2.5rem, 5vw, 4rem) clamp(2rem, 7vw, 5.5rem) 0" }}
          >
            <div className="flex flex-col lg:flex-row gap-14 lg:gap-6">

              {/* Brand */}
              <div
                className={`f-fade ${inView ? "vis" : ""}`}
                style={{ flexShrink: 0, maxWidth: 340, transitionDelay: "0ms" }}
              >
                {/* Logo row */}
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: "1.7rem" }}>
                  <div style={{ position: "relative", width: 44, height: 44, flexShrink: 0 }}>
                    <div className="f-spin" style={{
                      position: "absolute", inset: -5, borderRadius: "50%",
                      border: "1px solid rgba(200,133,10,0.18)", borderTopColor: "rgba(200,133,10,0.6)",
                    }} />
                    <LogoMark />
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Cinzel', serif", fontSize: "0.52rem", letterSpacing: "0.52em", color: "rgba(200,133,10,0.5)", marginBottom: 3 }}>THE</div>
                    <div style={{ fontFamily: "'Cinzel', serif", fontSize: "0.95rem", fontWeight: 600, letterSpacing: "0.2em", color: "#f0ece4" }}>
                      THIRDPERSON <span className="f-shimmer">AI</span>
                    </div>
                  </div>
                </div>

                {/* Tagline */}
                <p style={{
                  fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontWeight: 300,
                  fontSize: "1.05rem", color: "rgba(240,236,228,0.45)",
                  lineHeight: 1.68, letterSpacing: "0.02em", marginBottom: "2rem",
                }}>
                  Your conversations hold more truth than you realise.
                  We read between every line and hand you back a mirror.
                </p>

                {/* Waitlist */}
                <p style={{ fontFamily: "'Cinzel', serif", fontSize: "0.52rem", letterSpacing: "0.42em", textTransform: "uppercase", color: "rgba(200,133,10,0.52)", marginBottom: "0.85rem" }}>
                  Join the waitlist
                </p>
                <EmailInput />

                {/* Socials */}
                <div style={{ display: "flex", gap: 10, marginTop: "1.6rem" }}>
                  <SocialLink href="#" label="X / Twitter">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L2.25 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/>
                    </svg>
                  </SocialLink>
                  <SocialLink href="#" label="LinkedIn">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </SocialLink>
                  <SocialLink href="#" label="Instagram">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                    </svg>
                  </SocialLink>
                </div>
              </div>

              <div style={{ flex: 1 }} />

              {/* Nav columns */}
              <div className="flex flex-wrap gap-10 lg:gap-14">
                {NAV.map((col, ci) => (
                  <div
                    key={col.heading}
                    className={`f-fade ${inView ? "vis" : ""}`}
                    style={{ transitionDelay: `${100 + ci * 80}ms`, minWidth: 105 }}
                  >
                    <div className="f-col-head">{col.heading}</div>
                    {col.links.map(lk => <NL key={lk.l} href={lk.h}>{lk.l}</NL>)}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════════════════
              CENTRE — Manifesto block
          ══════════════════════════════════════════════════════════════════ */}
          <div
            className={`f-fade ${inView ? "vis" : ""} relative z-10 flex flex-col items-center text-center`}
            style={{ padding: "clamp(3.5rem, 6vw, 5.5rem) clamp(2rem, 7vw, 5.5rem)", transitionDelay: "200ms" }}
          >
          

            {/* Big heading */}
            <h2 style={{
              fontFamily: "'Cinzel', serif", fontWeight: 500,
              fontSize: "clamp(1.85rem, 5vw, 3.8rem)", lineHeight: 1.1,
              letterSpacing: "0.08em", color: "#f0ece4",
              marginBottom: "1.3rem",
              textShadow: "0 0 80px rgba(200,133,10,0.10)",
            }}>
              Every conversation<br />
              <span >reveals something</span>
            </h2>

            {/* Sub copy */}
            <p style={{
              fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic",
              fontSize: "clamp(0.95rem, 1.8vw, 1.18rem)",
              color: "#e8a020", maxWidth: 500,
              lineHeight: 1.7, letterSpacing: "0.025em", marginBottom: "2.8rem",
            }}>
              The ThirdPerson AI studies the patterns, rhythms, and silences
              in the way you communicate — then translates them into
              a portrait only you could recognise.
            </p>

            {/* Ornament divider */}
            <div style={{ display: "flex", alignItems: "center", gap: 20, width: "100%", maxWidth: 340 }}>
              <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, transparent, rgba(200,133,10,0.28))" }} />
              <div className="f-breathe"><LogoMark size={36} /></div>
              <div style={{ flex: 1, height: 1, background: "linear-gradient(to left, transparent, rgba(200,133,10,0.28))" }} />
            </div>
          </div>

          {/* ══════════════════════════════════════════════════════════════════
              SCROLLING TAG BAR
          ══════════════════════════════════════════════════════════════════ */}
          <Hairline />
        
          <Hairline />

          {/* ══════════════════════════════════════════════════════════════════
              BOTTOM BAR — copyright + legal links
          ══════════════════════════════════════════════════════════════════ */}
          <div
            className={`f-fade ${inView ? "vis" : ""} relative z-10`}
            style={{
              display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 14,
              padding: "1.3rem clamp(2rem, 7vw, 5.5rem) 2rem",
              transitionDelay: "480ms",
            }}
          >
            <p style={{ fontFamily: "'Cinzel', serif", fontSize: "0.48rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(240,236,228,0.18)" }}>
              © 2025 The ThirdPerson AI · All rights reserved
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              {["Privacy", "Terms", "Data Policy"].map((lbl, i, arr) => (
                <span key={lbl} style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <a
                    href="#"
                    style={{ fontFamily: "'Cinzel', serif", fontSize: "0.48rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(240,236,228,0.3)", textDecoration: "none", transition: "color 0.2s" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#c8850a"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(240,236,228,0.3)"; }}
                  >
                    {lbl}
                  </a>
                  {i < arr.length - 1 && <span style={{ width: 1, height: 10, background: "rgba(200,133,10,0.18)", display: "inline-block" }} />}
                </span>
              ))}
            </div>

            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "0.72rem", color: "rgba(240,236,228,0.16)", letterSpacing: "0.04em" }}>
              Built with intention · Analysed with care
            </p>
          </div>

        </footer>
      </div>
    </>
  );
}