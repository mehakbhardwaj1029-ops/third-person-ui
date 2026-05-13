import { useEffect, useRef, useState } from "react";

/**
 * HowItWorks.tsx
 *
 * Fixed: Small gap between subtitle and video container
 */

function useBlackPage() {
  useEffect(() => {
    const prev = {
      body: document.body.style.background,
      html: document.documentElement.style.background,
    };
    document.body.style.background = "#000";
    document.documentElement.style.background = "#000";
    return () => {
      document.body.style.background = prev.body;
      document.documentElement.style.background = prev.html;
    };
  }, []);
}

function useInView(threshold = 0.18) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, inView };
}

const delay = (ms: number) => ({ transitionDelay: `${ms}ms` });

export default function HowItWorks() {
  useBlackPage();
  const { ref: sectionRef, inView } = useInView(0.15);

  return (
    <>
      <style>{`
        html, body {
          background: #000 !important;
          margin: 0;
          padding: 0;
        }
        @keyframes glowBreathe { 0%,100% { opacity: 0.75; } 50% { opacity: 1; } }
        @keyframes shimmerSweep {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes floatUp { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-6px); } }
        @keyframes spinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        
        .glow-breathe { animation: glowBreathe 3.6s ease-in-out infinite; }
        .float-up { animation: floatUp 4s ease-in-out infinite; }
        .spin-slow { animation: spinSlow 18s linear infinite; }
        
        .fade-rise {
          opacity: 0;
          transform: translateY(22px);
          transition: opacity 0.9s ease, transform 0.9s ease;
        }
        .fade-rise.visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

     <section
  ref={sectionRef as React.RefObject<HTMLElement>}
  className="
    relative w-full bg-black
    flex flex-col items-center justify-start
    overflow-hidden
    px-6
    pt-24
    pb-[320px] md:pb-28
  "
>
        {/* Background effects */}
        <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 65% 55% at 50% 58%, rgba(200,133,10,0.07) 0%, transparent 70%)" }} />
        <div className="pointer-events-none absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")", backgroundSize: "180px 180px" }} />

        {/* EYEBROW */}
        <p
          className={`fade-rise relative z-10 font-['Cinzel'] text-[0.65rem] tracking-[0.55em] uppercase ${inView ? "visible" : ""}`}
          style={{ color: "#c8850a", marginTop: "2.5rem", marginBottom: "1.25rem", transitionDelay: "80ms" }}
        >
          See How It Works
        </p>

        {/* Hairline */}
        <div
          className={`fade-rise relative z-10 mt-8 mb-10 h-px w-16 ${inView ? "visible" : ""}`}
          style={{ background: "linear-gradient(to right, transparent, #c8850a, transparent)", transitionDelay: "160ms" }}
        />

        {/* MAIN HEADING */}
        <h2
          className={`fade-rise relative z-10 mb-6 text-center font-['Cinzel'] font-medium leading-[1.15] tracking-[0.12em] ${inView ? "visible" : ""}`}
          style={{ fontSize: "clamp(2rem, 5.2vw, 4rem)", ...delay(240) }}
        />

        {/* SUBTITLE */}
        <p
          className={`fade-rise relative z-10 mb-10 md:mb-16 max-w-xl text-center font-['Cormorant_Garamond'] italic font-light ${inView ? "visible" : ""}`}
          style={{
            fontSize: "clamp(1.05rem, 2vw, 1.38rem)",
            color: "rgba(240,236,228,0.58)",
            letterSpacing: "0.03em",
            lineHeight: "1.45",
            ...delay(380),
          }}
        >
          You are just one click away from detangling the threads
          of anxiety, confusion, and noise your brain has been carrying
          alone.
        </p>

        {/* VIDEO CONTAINER */}
        <div
          className={`fade-rise relative z-10 ${inView ? "visible" : ""}`}
          style={{
            width: "min(860px, 90vw)",
            marginTop: "2.5rem",        // ← Increased slightly more
            ...delay(440),
          }}
        >
          {/* Glow Halo */}
          <div
            className="glow-breathe absolute rounded-[28px] pointer-events-none"
            style={{
              inset: "-36px",
              boxShadow: [
                // "0 0 60px 10px rgba(240,236,228,0.06)",
                // "0 0 130px 30px rgba(232,160,32,0.08)",
                // "0 0 260px 70px rgba(232,160,32,0.04)",
              ].join(","),
            }}
          />

          {/* Middle Glow Ring */}
          <div
            className="absolute rounded-[22px] pointer-events-none"
            style={{
              inset: "-10px",
              boxShadow: [
                "0 0 18px 4px rgba(240,236,228,0.14)",
                "0 0 40px 10px rgba(232,160,32,0.16)",
              ].join(","),
            }}
          />

          {/* Inner Border */}
          <div
            className="absolute inset-0 rounded-2xl pointer-events-none z-20"
            style={{ boxShadow: "inset 0 0 0 1px rgba(232,160,32,0.28)" }}
          />

          {/* Video Box */}
          <div
            className="relative w-full overflow-hidden rounded-2xl"
            style={{ aspectRatio: "16 / 8", background: "#0a0a0a" }}
          >
            <div
              className="absolute inset-0 pointer-events-none"
              // style={{ background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(232,160,32,0.06) 0%, transparent 70%)" }}
            />

            {/* Play Button */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 z-10 ">
              <div className="relative flex items-center justify-center">
                <div className="spin-slow absolute rounded-full" style={{ width: 88, height: 88, border: "1px solid rgba(232,160,32,0.25)", borderTopColor: "rgba(232,160,32,0.7)" }} />
                <div className="glow-breathe absolute rounded-full" style={{ width: 78, height: 78, 
                   }} />
                
                <button
                  aria-label="Play video"
                  className="relative flex items-center justify-center rounded-full cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95"
                  style={{
                    width: 68, height: 68,
                    background: "radial-gradient(circle at 38% 38%, rgba(240,236,228,0.18), rgba(0,0,0,0.6))",
                    border: "1px solid rgba(240,236,228,0.22)",
                    backdropFilter: "blur(6px)",
                  }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" style={{ marginLeft: 3 }}>
                    <polygon points="6,3 21,12 6,21" fill="#f0ece4" opacity="0.92" />
                  </svg>
                </button>
              </div>

              <p className="font-['Cinzel'] uppercase tracking-[0.4em] text-[0.6rem]" style={{ color: "rgba(240,236,228,0.35)" }}>
                Watch the demo
              </p>
            </div>

            {/* Corner Accents */}
            {["top-0 left-0", "top-0 right-0 rotate-90", "bottom-0 right-0 rotate-180", "bottom-0 left-0 -rotate-90"].map((pos, i) => (
              <div key={i} className={`absolute ${pos} w-6 h-6 pointer-events-none`} style={{ opacity: 0.55 }}>
                <div className="absolute top-0 left-0 w-full h-px" style={{ background: "#c8850a" }} />
                <div className="absolute top-0 left-0 h-full w-px" style={{ background: "#c8850a" }} />
              </div>
            ))}
          </div>
        </div>

        <div className="h-[180px] md:h-[80px]" />

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none" style={{ background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.95))" }} />
      </section>
    </>
  );
}