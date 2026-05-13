import { useEffect, useState } from "react";

/**
 * Hero.tsx — The ThirdPerson AI
 *
 * Redesigned hero with curved floating navbar + full-screen hero.
 * Palette: #000 pure black | #0a0806 card bg | #f0ece4 warm white
 *          #c8850a base gold | #e8a020 bright gold-orange
 * Typography: Cinzel (display) · Cormorant Garamond (italic body)
 * Animations: CSS-only — shimmer, breathe, spin, particle float, fade-rise
 */

// ─── Logo mark ─────────────────────────────────────────────────────────────────
function LogoMark({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <circle cx="22" cy="22" r="20" stroke="rgba(200,133,10,0.25)" strokeWidth="0.8" />
      <circle cx="22" cy="22" r="13" stroke="rgba(200,133,10,0.15)" strokeWidth="0.6" />
      <line x1="22" y1="2"  x2="22" y2="9"  stroke="rgba(200,133,10,0.6)"  strokeWidth="1" />
      <line x1="22" y1="35" x2="22" y2="42" stroke="rgba(200,133,10,0.6)"  strokeWidth="1" />
      <line x1="2"  y1="22" x2="9"  y2="22" stroke="rgba(200,133,10,0.6)"  strokeWidth="1" />
      <line x1="35" y1="22" x2="42" y2="22" stroke="rgba(200,133,10,0.6)"  strokeWidth="1" />
      <circle cx="22" cy="22" r="2.8" fill="#c8850a" opacity="0.9" />
      <circle cx="22" cy="22" r="1.2" fill="#f0ece4" opacity="0.75" />
      <line x1="7"  y1="7"  x2="10" y2="10" stroke="rgba(200,133,10,0.22)" strokeWidth="0.7" />
      <line x1="37" y1="7"  x2="34" y2="10" stroke="rgba(200,133,10,0.22)" strokeWidth="0.7" />
      <line x1="37" y1="37" x2="34" y2="34" stroke="rgba(200,133,10,0.22)" strokeWidth="0.7" />
      <line x1="7"  y1="37" x2="10" y2="34" stroke="rgba(200,133,10,0.22)" strokeWidth="0.7" />
    </svg>
  );
}



// ─── Floating particle dots ────────────────────────────────────────────────────
const PARTICLES = [
  { top: "18%", left: "12%",  size: 2,   delay: "0s",   dur: "6s"  },
  { top: "32%", left: "8%",   size: 1.5, delay: "1.2s", dur: "8s"  },
  { top: "55%", left: "15%",  size: 1,   delay: "0.5s", dur: "7s"  },
  { top: "72%", left: "9%",   size: 2,   delay: "2s",   dur: "5.5s" },
  { top: "20%", right: "11%", size: 1.5, delay: "0.8s", dur: "7.5s" },
  { top: "42%", right: "7%",  size: 1,   delay: "1.6s", dur: "6.5s" },
  { top: "65%", right: "13%", size: 2,   delay: "0.3s", dur: "8.5s" },
  { top: "80%", right: "8%",  size: 1.5, delay: "2.4s", dur: "6s"  },
  { top: "15%", left: "42%",  size: 1,   delay: "1s",   dur: "9s"  },
  { top: "88%", left: "38%",  size: 1.5, delay: "0.6s", dur: "7s"  },
];

// ─── Navbar ────────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const NAV_LINKS = ["About Us", "Contact", "Sign In", "Pricing"];

  return (
    <nav
      style={{
        position: "fixed",
        top: 20,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 100,
        width: "min(960px, calc(100vw - 40px))",
        borderRadius: "100px",
        background: scrolled
          ? "rgba(10,8,6,0.88)"
          : "rgba(10,8,6,0.60)",
        border: "1px solid rgba(200,133,10,0.22)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        boxShadow: scrolled
          ? "0 8px 40px rgba(0,0,0,0.55), 0 0 0 0.5px rgba(200,133,10,0.1)"
          : "0 4px 24px rgba(0,0,0,0.35)",
        transition: "background 0.4s ease, box-shadow 0.4s ease",
        padding: "0 8px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", height: 58, gap: 0 }}>

        {/* Logo */}
        <a
          href="#"
          style={{
            display: "flex", alignItems: "center", gap: 10,
            textDecoration: "none", paddingLeft: 16, flexShrink: 0,
          }}
        >
          <div style={{ position: "relative", width: 38, height: 38 }}>
            <div
              className="nav-spin"
              style={{
                position: "absolute", inset: -4, borderRadius: "50%",
                border: "1px solid rgba(200,133,10,0.15)",
                borderTopColor: "rgba(200,133,10,0.55)",
              }}
            />
            <LogoMark size={38} />
          </div>
          <div style={{ lineHeight: 1 }}>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: "0.48rem", letterSpacing: "0.5em", color: "rgba(200,133,10,0.55)", marginBottom: 2 }}>THE</div>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.2em", color: "#f0ece4" }}>
              THIRDPERSON <span className="nav-shimmer">AI</span>
            </div>
          </div>
        </a>

        <div style={{ flex: 1 }} />

        {/* Desktop links */}
        <div className="nav-links-desktop" style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {NAV_LINKS.map(lk => (
            <NavLink key={lk} href="#">{lk}</NavLink>
          ))}
        </div>

        {/* CTA button */}
        <div style={{ paddingRight: 8, paddingLeft: 8 }} className="nav-links-desktop">
          <a
            href="#"
            className="nav-cta"
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "0.52rem",
              letterSpacing: "0.32em",
              textTransform: "uppercase",
              color: "#0a0806",
              background: "linear-gradient(135deg, #e8a020 0%, #c8850a 100%)",
              border: "none",
              padding: "10px 22px",
              borderRadius: "100px",
              textDecoration: "none",
              display: "inline-block",
              cursor: "pointer",
              transition: "opacity 0.2s, box-shadow 0.2s",
            }}
          >
            Analyse My Chat
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen(v => !v)}
          style={{
            display: "none", background: "none", border: "none",
            cursor: "pointer", padding: "10px 16px", marginRight: 4,
            flexDirection: "column", gap: 4, alignItems: "center",
          }}
          aria-label="Menu"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{ display: "block", width: 18, height: 1, background: "#c8850a", opacity: menuOpen && i === 1 ? 0 : 1, transform: menuOpen ? (i === 0 ? "rotate(45deg) translate(3px,3px)" : i === 2 ? "rotate(-45deg) translate(3px,-3px)" : "none") : "none", transition: "all 0.25s" }} />
          ))}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          borderTop: "1px solid rgba(200,133,10,0.15)",
          padding: "12px 20px 16px",
          display: "flex", flexDirection: "column", gap: 4,
        }}>
          {NAV_LINKS.map(lk => (
            <a key={lk} href="#" style={{ fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "1rem", color: "rgba(240,236,228,0.55)", textDecoration: "none", padding: "8px 0", borderBottom: "1px solid rgba(200,133,10,0.08)" }}>
              {lk}
            </a>
          ))}
          <a href="#" style={{ fontFamily: "'Cinzel', serif", fontSize: "0.52rem", letterSpacing: "0.3em", textTransform: "uppercase", color: "#c8850a", textDecoration: "none", padding: "12px 0 0", marginTop: 4 }}>
            Analyse My Chat →
          </a>
        </div>
      )}
    </nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  const [hover, setHover] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        fontFamily: "'Cinzel', serif",
        fontSize: "0.56rem",
        letterSpacing: "0.28em",
        textTransform: "uppercase",
        color: hover ? "#c8850a" : "rgba(240,236,228,0.5)",
        textDecoration: "none",
        padding: "8px 16px",
        borderRadius: "100px",
        background: hover ? "rgba(200,133,10,0.06)" : "transparent",
        transition: "all 0.22s ease",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </a>
  );
}

// ─── Main Hero ─────────────────────────────────────────────────────────────────
export default function Hero() {
  // const [loaded, setLoaded] = useState(false);
  // useEffect(() => {
  //   const t = setTimeout(() => setLoaded(true), 80);
  //   return () => clearTimeout(t);
  // }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap');

        *, *::before, *::after { box-sizing: border-box; }
        html, body { background: #000 !important; margin: 0; padding: 0; }

        @keyframes breathe    { 0%,100%{opacity:0.55} 50%{opacity:1} }
        @keyframes spinSlow   { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes floatUp    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-7px)} }
        @keyframes floatDrift { 0%,100%{transform:translateY(0) translateX(0)} 33%{transform:translateY(-8px) translateX(4px)} 66%{transform:translateY(-4px) translateX(-3px)} }
        @keyframes shimmerSweep { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes fadeRiseIn { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes scaleIn    { from{opacity:0;transform:scale(0.94)} to{opacity:1;transform:scale(1)} }
        @keyframes orbPulse   { 0%,100%{transform:translate(-50%,-50%) scale(1);opacity:0.7} 50%{transform:translate(-50%,-50%) scale(1.1);opacity:1} }
        @keyframes lineDraw   { from{stroke-dashoffset:300} to{stroke-dashoffset:0} }
        @keyframes navSpinAnim { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }

        .nav-spin { animation: navSpinAnim 20s linear infinite; }

        .nav-shimmer {
          background: linear-gradient(100deg, #c8850a 0%, #f0ece4 40%, #e8a020 55%, #f0ece4 70%, #c8850a 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmerSweep 4.5s linear infinite;
        }

        .hero-shimmer {
          background: linear-gradient(100deg, #c8850a 0%, #f0ece4 35%, #e8a020 50%, #f0ece4 65%, #c8850a 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmerSweep 5s linear infinite;
        }

        .h-breathe    { animation: breathe 4s ease-in-out infinite; }
        .h-float      { animation: floatUp 5s ease-in-out infinite; }
        .h-drift      { animation: floatDrift 7s ease-in-out infinite; }
        .h-orb-pulse  { animation: orbPulse 5.5s ease-in-out infinite; }

        .h-fade-1 { animation: fadeRiseIn 1s ease both; animation-delay: 0.1s; }
        .h-fade-2 { animation: fadeRiseIn 1s ease both; animation-delay: 0.28s; }
        .h-fade-3 { animation: fadeRiseIn 1s ease both; animation-delay: 0.46s; }
        .h-fade-4 { animation: fadeRiseIn 1s ease both; animation-delay: 0.64s; }
        .h-fade-5 { animation: fadeRiseIn 1s ease both; animation-delay: 0.82s; }
        .h-fade-6 { animation: fadeRiseIn 1s ease both; animation-delay: 1.0s; }
        .h-scale-in { animation: scaleIn 1.2s ease both; animation-delay: 0.2s; }

        .nav-cta:hover { opacity: 0.82; box-shadow: 0 0 20px rgba(200,133,10,0.25) !important; }

        .hero-cta-primary {
          position: relative; overflow: hidden;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .hero-cta-primary::after {
          content:''; position:absolute; inset:0;
          background: linear-gradient(100deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%);
          background-size: 200% 100%; background-position: -200% center;
          transition: background-position 0.5s ease;
        }
        .hero-cta-primary:hover::after { background-position: 200% center; }
        .hero-cta-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 40px rgba(200,133,10,0.3), 0 0 80px rgba(200,133,10,0.1) !important;
        }

        .hero-cta-secondary {
          transition: border-color 0.25s, color 0.25s, background 0.25s;
        }
        .hero-cta-secondary:hover {
          border-color: rgba(200,133,10,0.5) !important;
          color: rgba(240,236,228,0.85) !important;
          background: rgba(200,133,10,0.06) !important;
        }

        .stat-card {
          transition: border-color 0.25s, background 0.25s, transform 0.25s;
        }
        .stat-card:hover {
          border-color: rgba(200,133,10,0.35) !important;
          background: rgba(200,133,10,0.07) !important;
          transform: translateY(-3px);
        }

        .particle-dot {
          position: absolute;
          border-radius: 50%;
          background: #c8850a;
          animation: floatDrift var(--dur) ease-in-out infinite;
          animation-delay: var(--delay);
          opacity: 0.35;
        }

        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }

        .line-draw-svg line, .line-draw-svg path {
          stroke-dasharray: 300;
          stroke-dashoffset: 300;
          animation: lineDraw 2.5s ease forwards;
        }
        .line-draw-svg line:nth-child(1) { animation-delay: 0.8s; }
        .line-draw-svg line:nth-child(2) { animation-delay: 1.0s; }
        .line-draw-svg line:nth-child(3) { animation-delay: 1.2s; }
        .line-draw-svg line:nth-child(4) { animation-delay: 1.4s; }
      `}</style>

      {/* ── Navbar ── */}
      <Navbar />

      {/* ── Hero Section ── */}
     <section
  style={{
    position: "relative",
    minHeight: "100svh",
    background: "#000",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",

    paddingTop: "clamp(110px, 14vw, 180px)",
    paddingBottom: "clamp(60px, 8vw, 100px)",

    paddingInline: "clamp(1rem, 4vw, 4rem)",

    overflow: "hidden",
  }}
>
        {/* ── Background radial glow ── */}
        <div
          className="h-orb-pulse"
          style={{
            position: "absolute", top: "44%", left: "50%",
            transform: "translate(-50%, -50%)",
            width: "min(800px, 90vw)", height: "min(600px, 70vh)",
            background: "radial-gradient(ellipse, rgba(200,133,10,0.07) 0%, rgba(200,133,10,0.02) 45%, transparent 70%)",
            pointerEvents: "none", zIndex: 0,
          }}
        />
        {/* Subtle second orb offset */}
        <div
          className="h-breathe"
          style={{
            position: "absolute", top: "25%", left: "30%",
            width: "min(400px, 50vw)", height: "min(300px, 40vh)",
            background: "radial-gradient(ellipse, rgba(200,133,10,0.03) 0%, transparent 70%)",
            pointerEvents: "none", zIndex: 0,
            animationDelay: "2s",
          }}
        />

        {/* ── Noise texture ── */}
        <div
          style={{
            position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none", opacity: 0.025,
            backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundSize: "180px 180px",
          }}
        />

        

        {/* ── Floating particles ── */}
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="particle-dot"
            style={{
              top: p.top,
              left: (p as any).left,
              right: (p as any).right,
              width: p.size,
              height: p.size,
              ["--dur" as string]: p.dur,
              ["--delay" as string]: p.delay,
            }}
          />
        ))}

        {/* ── Animated line grid accent ── */}
        <svg
          className="line-draw-svg"
          style={{ position:"absolute", inset:0, width:"100%", height:"100%", pointerEvents:"none", zIndex:0, opacity:0.18 }}
          viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice"
        >
          {/* Diagonal cross lines, very subtle */}
          <line x1="0" y1="800" x2="400" y2="0" stroke="rgba(200,133,10,0.4)" strokeWidth="0.5" />
          <line x1="1200" y1="800" x2="800" y2="0" stroke="rgba(200,133,10,0.4)" strokeWidth="0.5" />
          <line x1="0" y1="0" x2="1200" y2="800" stroke="rgba(200,133,10,0.15)" strokeWidth="0.3" />
          <line x1="1200" y1="0" x2="0" y2="800" stroke="rgba(200,133,10,0.15)" strokeWidth="0.3" />
        </svg>

      

        {/* ═══════════════════════════════════════════════════
            MAIN CONTENT
        ═══════════════════════════════════════════════════ */}
        <div
          style={{
            position: "relative", zIndex: 10,
            display: "flex", flexDirection: "column", alignItems: "center",
            textAlign: "center",
            maxWidth: 720, width: "100%",
          }}
        >
          {/* Eyebrow badge */}
         

          {/* Main heading */}
          <h1
            className="h-fade-2"
            style={{
              fontFamily: "'Cinzel', serif",
              fontWeight: 500,
              fontSize: "clamp(2.6rem, 7.5vw, 5.8rem)",
              lineHeight: 1.06,
              letterSpacing: "0.06em",
              color: "#f0ece4",

              marginBottom: "0.6rem",
              textShadow: "0 0 80px rgba(200,133,10,0.12)",
              whiteSpace: "nowrap",

            }}
          >
            Third Person AI
          </h1>

          {/* Ornament divider */}
          <div
            className="h-fade-3"
            style={{ display:"flex", alignItems:"center", gap:16, width:"100%", maxWidth:320, marginBottom:"2rem" }}
          >
            <div style={{ flex:1, height:1, background:"linear-gradient(to right, transparent, rgba(200,133,10,0.35))" }}/>
            <LogoMark size={30} />
            <div style={{ flex:1, height:1, background:"linear-gradient(to left, transparent, rgba(200,133,10,0.35))" }}/>
          </div>

          {/* Sub-copy */}
          <p
            className="h-fade-4"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontStyle: "italic", fontWeight: 300,
              fontSize: "clamp(1.05rem, 2.2vw, 1.35rem)",
              color: "rgba(240,236,228,0.52)",
              lineHeight: 1.7,
              letterSpacing: "0.025em",
              maxWidth: 520,
              marginBottom: "3rem",
            }}
          >
            We analyse the subtle patterns, emotional shifts, and
            behavioural signals hidden inside your conversations —
            then hand you back a portrait only you could recognise.
          </p>

          {/* CTA buttons */}
          <div
            className="h-fade-5"
            style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", marginBottom: "4rem" }}
          >
            <button
              className="hero-cta-primary"
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "0.58rem", letterSpacing: "0.38em", textTransform: "uppercase",
                color: "#0a0806",
                background: "linear-gradient(135deg, #e8a020 0%, #c8850a 60%, #a86a06 100%)",
                border: "none",
                padding: "15px 36px",
                borderRadius: "30px",
                cursor: "pointer",
                boxShadow: "0 4px 28px rgba(200,133,10,0.22), inset 0 1px 0 rgba(255,255,255,0.14)",
              }}
            >
              Analyse My Conversation
            </button>
            <button
              className="hero-cta-secondary"
              style={{
                fontFamily: "'Cinzel', serif",
                fontSize: "0.58rem", letterSpacing: "0.38em", textTransform: "uppercase",
                color: "rgba(240,236,228,0.55)",
                background: "transparent",
                border: "1px solid rgba(200,133,10,0.22)",
                padding: "15px 36px",
                borderRadius: "30px",
                cursor: "pointer",
              }}
            >
              See How It Works
            </button>
          </div>
    
         </div>

      </section>
    </>
  );
}