import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Props {
  children: React.ReactNode;
}

const ScrollReveal = ({ children }: Props) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;

    if (!el) return;

    gsap.set(el, {
      y: 140,
      scale: 0.92,
      rotateX: 10,
      opacity: 0.4,
      transformPerspective: 1200,
      transformOrigin: "top center",
    });

    gsap.to(el, {
      y: 0,
      scale: 1,
      rotateX: 0,
      opacity: 1,
      ease: "power3.out",

      scrollTrigger: {
        trigger: el,
        start: "top bottom",
        end: "top center",
        scrub: 1.4,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative will-change-transform"
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;