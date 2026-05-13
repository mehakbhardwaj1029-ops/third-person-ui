import { useEffect, useRef, useState } from "react";

/**
 * PersonalityFlashCards.tsx
 *
 * Responsive version
 * Desktop styling/design remains identical
 * Only responsiveness/scaling/layout behavior improved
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

function useInView(threshold = 0.15) {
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

const delay = (ms: number) => ({
  transitionDelay: `${ms}ms`,
});

const CARDS = [
  {
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-12 h-12"
      >
        <circle
          cx="24"
          cy="24"
          r="18"
          stroke="rgba(200,133,10,0.35)"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M24 10 C24 10 14 18 14 26 C14 32 18.5 36 24 36 C29.5 36 34 32 34 26 C34 18 24 10 24 10Z"
          stroke="#c8850a"
          strokeWidth="1.2"
          fill="rgba(200,133,10,0.08)"
          strokeLinejoin="round"
        />
        <path
          d="M18 24 Q24 20 30 24"
          stroke="rgba(232,160,32,0.6)"
          strokeWidth="1"
          fill="none"
        />
        <circle cx="24" cy="28" r="1.5" fill="#e8a020" opacity="0.8" />
      </svg>
    ),
    label: "VISIONARY",
    sub: "SEES BEYOND THE HORIZON",
    tag: "MEHAK",
    accent: "rgba(200,133,10,0.18)",
    accentBorder: "rgba(200,133,10,0.30)",
  },

  {
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-12 h-12"
      >
        <polygon
          points="24,8 28,20 42,20 31,28 35,40 24,32 13,40 17,28 6,20 20,20"
          stroke="#c8850a"
          strokeWidth="1.2"
          fill="rgba(200,133,10,0.08)"
          strokeLinejoin="round"
        />
      </svg>
    ),
    label: "RESILIENT",
    sub: "BENDS, NEVER BREAKS",
    tag: "MEHAK",
    accent: "rgba(200,133,10,0.14)",
    accentBorder: "rgba(232,160,32,0.28)",
  },

  {
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-12 h-12"
      >
        <path
          d="M24 38 C16 38 12 32 12 26 C12 20 18 14 24 8 C24 8 20 18 26 22 C28 24 32 22 32 18 C36 24 36 30 32 34 C30 36 27 38 24 38Z"
          stroke="#c8850a"
          strokeWidth="1.2"
          fill="rgba(200,133,10,0.10)"
          strokeLinejoin="round"
        />
      </svg>
    ),
    label: "PASSIONATE",
    sub: "BURNS WITH PURPOSE",
    tag: "MEHAK",
    accent: "rgba(200,133,10,0.16)",
    accentBorder: "rgba(200,133,10,0.32)",
  },

  {
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-12 h-12"
      >
        <circle
          cx="24"
          cy="24"
          r="16"
          stroke="rgba(200,133,10,0.35)"
          strokeWidth="1"
          fill="none"
        />
      </svg>
    ),
    label: "EXPLORER",
    sub: "CHARTS THE UNKNOWN",
    tag: "MEHAK",
    accent: "rgba(200,133,10,0.13)",
    accentBorder: "rgba(232,160,32,0.26)",
  },

  {
    icon: (
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-12 h-12"
      >
        <polygon
          points="24,8 40,36 8,36"
          stroke="#c8850a"
          strokeWidth="1.2"
          fill="rgba(200,133,10,0.08)"
          strokeLinejoin="round"
        />
      </svg>
    ),
    label: "INTUITIVE",
    sub: "FEELS BEFORE THINKING",
    tag: "MEHAK",
    accent: "rgba(200,133,10,0.15)",
    accentBorder: "rgba(200,133,10,0.28)",
  },
];

function FlashCard({
  card,
  state,
  stackIndex,
}: {
  card: typeof CARDS[0];
  state: "active" | "idle" | "behind";
  stackIndex: number;
}) {
  const isActive = state === "active";
  const isBehind = state === "behind";

  const stackOffset = stackIndex * 14;
  const stackRotate = (stackIndex - 2) * 3.5;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transition:
          "transform 0.85s cubic-bezier(0.34,1.36,0.64,1), opacity 0.75s ease, box-shadow 0.75s ease",

        transform: isActive
          ? "translateY(-28px) rotateX(4deg) rotateY(-4deg) scale(1.06)"
          : `translateY(${stackOffset}px) rotateX(2deg) rotateY(${stackRotate}deg) scale(${
              1 - stackIndex * 0.04
            })`,

        opacity: isBehind ? 0 : isActive ? 1 : 0.72 - stackIndex * 0.12,
        zIndex: isActive ? 20 : 10 - stackIndex,

        boxShadow: isActive
          ? [
              "0 32px 80px rgba(0,0,0,0.7)",
              "0 0 40px 6px rgba(200,133,10,0.18)",
            ].join(",")
          : "0 8px 32px rgba(0,0,0,0.5)",

        borderRadius: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "20px",

          background: `radial-gradient(
            ellipse 70% 60% at 50% 30%,
            ${card.accent} 0%,
            rgba(12,10,6,0.97) 80%
          ), #0c0a06`,

          border: `1px solid ${card.accentBorder}`,

          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",

          padding: "clamp(16px, 3vw, 22px)",

          boxSizing: "border-box",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: "clamp(0.42rem, 1.5vw, 0.48rem)",
            letterSpacing: "0.35em",
            color: "rgba(200,133,10,0.65)",
            border: "1px solid rgba(200,133,10,0.28)",
            padding: "3px 9px",
            borderRadius: "2px",
          }}
        >
          {card.tag}
        </div>

        <div>{card.icon}</div>

        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "clamp(0.9rem, 3vw, 1.05rem)",
              fontWeight: 600,
              letterSpacing: "0.28em",
              color: "#f0ece4",
              marginBottom: "6px",
            }}
          >
            {card.label}
          </div>

          <div
            style={{
              width: "100%",
              height: "1px",
              background:
                "linear-gradient(to right, transparent, rgba(200,133,10,0.5), transparent)",
              marginBottom: "6px",
            }}
          />

          <div
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(0.52rem, 2vw, 0.6rem)",
              letterSpacing: "0.22em",
              color: "rgba(240,236,228,0.45)",
              fontStyle: "italic",
            }}
          >
            {card.sub}
          </div>
        </div>
      </div>
    </div>
  );
}

function CardStack({ inView }: { inView: boolean }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!inView) return;

    const t = setTimeout(() => setStarted(true), 600);

    return () => clearTimeout(t);
  }, [inView]);

  useEffect(() => {
    if (!started) return;

    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CARDS.length);
    }, 2400);

    return () => clearInterval(interval);
  }, [started]);

  return (
    <div
      style={{
        position: "relative",

        width: "clamp(190px, 52vw, 220px)",
        height: "clamp(260px, 70vw, 300px)",

        perspective: "900px",
        perspectiveOrigin: "50% 60%",
      }}
    >
      {CARDS.map((card, i) => {
        const distance = (i - activeIdx + CARDS.length) % CARDS.length;

        const state =
          distance === 0 ? "active" : distance <= 3 ? "idle" : "behind";

        return (
          <FlashCard
            key={card.label}
            card={card}
            state={state}
            stackIndex={distance}
          />
        );
      })}
    </div>
  );
}

export default function FlashCards() {
  useBlackPage();

  const { ref: sectionRef, inView } = useInView(0.12);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:wght@300;400;500&display=swap');

        html, body {
          background: #000 !important;
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }

        .fade-rise {
          opacity: 0;
          transform: translateY(24px);
          transition: opacity 0.95s ease, transform 0.95s ease;
        }

        .fade-rise.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .cta-btn {
          position: relative;
          overflow: hidden;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .cta-btn:hover {
          transform: translateY(-2px);
        }

        .trait-pill {
          transition: all 0.25s ease;
        }

        .trait-pill:hover {
          background: rgba(200,133,10,0.15) !important;
          border-color: rgba(200,133,10,0.45) !important;
        }

        @media (max-width: 1024px) {
          .mobile-center {
            text-align: center;
            align-items: center !important;
          }
        }
      `}</style>

      <section
        ref={sectionRef as React.RefObject<HTMLElement>}
        className="
          relative w-full bg-black
          flex flex-col items-center
          overflow-hidden
        "
        style={{
          paddingTop: "clamp(1rem, 2vw, 2rem)",
          paddingBottom: "clamp(3rem, 6vw, 5rem)",
        }}
      >
        {/* MAIN LAYOUT */}
        <div
          className="
            relative z-10 w-full
            flex flex-col lg:flex-row
            items-center justify-center
          "
          style={{
            gap: "clamp(2rem, 5vw, 5rem)",
          }}
        >
          {/* LEFT */}
          <div
            className={`
              flex-1 flex flex-col items-start
              w-full mobile-center
            `}
            style={{
              paddingLeft: "clamp(1.2rem, 5vw, 8rem)",
              paddingRight: "clamp(1.2rem, 4vw, 4rem)",
              paddingTop: "2rem",
              paddingBottom: "2rem",
              maxWidth: "680px",
            }}
          >
            <h2
              className={`fade-rise ${inView ? "visible" : ""}`}
              style={{
                fontFamily: "'Cinzel', serif",
                fontWeight: 500,

                fontSize: "clamp(2rem, 7vw, 3.4rem)",

                lineHeight: 1.12,
                letterSpacing: "0.06em",
                color: "#c8850a",
                marginBottom: "1.6rem",
                ...delay(60),
              }}
            >
              Generate your Personalized
              <br />
              Flash Cards
            </h2>

            <p
              className={`fade-rise ${inView ? "visible" : ""}`}
              style={{
                fontFamily: "'Cormorant Garamond', serif",

                fontSize: "clamp(1rem, 3.8vw, 1.28rem)",

                color: "rgba(240,236,228,0.55)",
                lineHeight: 1.65,
                fontStyle: "italic",
                fontWeight: 300,
                letterSpacing: "0.02em",
                marginBottom: "2.4rem",
                ...delay(120),
              }}
            >
              Through a series of thoughtful prompts, our AI performs a deep
              analysis of your psyche then distills it into a set of
              personalised flash cards, each one a mirror of a trait only you
              carry.
            </p>

            <div
              className={`fade-rise flex flex-wrap gap-2.5 ${
                inView ? "visible" : ""
              }`}
              style={{
                marginBottom: "2.8rem",
                ...delay(400),
                maxWidth: "100%",
              }}
            >
              {[
                "Strengths",
                "Core Values",
                "Hidden Fears",
                "Growth Edges",

              ].map((t) => (
                <span
                  key={t}
                  className="trait-pill"
                  style={{
                    fontFamily: "'Cinzel', serif",

                    fontSize: "clamp(0.5rem, 2vw, 0.55rem)",

                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    color: "rgba(240,236,228,0.65)",
                    border: "1px solid rgba(200,133,10,0.22)",
                    background: "rgba(200,133,10,0.07)",
                    padding: "6px 14px",
                    borderRadius: "20px",
                    cursor: "default",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            <div
              className={`fade-rise ${inView ? "visible" : ""}`}
              style={{ ...delay(180) }}
            >
              <button
                className="cta-btn"
                style={{
                  fontFamily: "'Cinzel', serif",

                  fontSize: "clamp(0.58rem, 1.8vw, 0.65rem)",

                  letterSpacing: "0.45em",
                  textTransform: "uppercase",
                  color: "#0a0a06",

                  background:
                    "linear-gradient(135deg, #e8a020 0%, #c8850a 60%, #a86a06 100%)",

                  border: "none",

                  padding:
                    "clamp(12px, 2vw, 14px) clamp(24px, 5vw, 36px)",

                  borderRadius: "30px",
                  cursor: "pointer",

                  boxShadow:
                    "0 4px 24px rgba(200,133,10,0.2), inset 0 1px 0 rgba(255,255,255,0.12)",
                }}
              >
                Generate My Cards
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div
            className={`
              fade-rise
              flex-shrink-0
              flex flex-col items-center justify-center
              w-full lg:w-auto
              ${inView ? "visible" : ""}
            `}
            style={{
              paddingRight: "clamp(1rem, 5vw, 8rem)",
              paddingLeft: "clamp(1rem, 4vw, 4rem)",
              paddingTop: "2rem",
              paddingBottom: "2rem",
              ...delay(240),
            }}
          >
            <div
              style={{
                position: "relative",

                width: "clamp(240px, 70vw, 340px)",
                height: "clamp(320px, 90vw, 420px)",

                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",

                  transform: "translate(-50%, -50%)",

                  width: "clamp(190px, 52vw, 220px)",
                  height: "clamp(260px, 70vw, 300px)",
                }}
              >
                <CardStack inView={inView} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, transparent, rgba(0,0,0,0.92))",
          }}
        />
      </section>
    </>
  );
}