import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * ScrollZoom — "Third Person AI" cinematic landing experience.
 *
 * Sequence:
 *  Phase 1  (scroll 0 → 65%)
 *    – Full black background with galaxy particles drifting
 *    – Hero image centered at ~52% of viewport, scales up uniformly
 *    – Particles fade out as image expands
 *
 *  Phase 2  (scroll 65%)
 *    – Image fully covers viewport
 *
 *  Phase 3  (scroll 65% → 90%)
 *    – Subtitle "unlock the threads of your mind" fades in
 *    – Headline "THIRD PERSON AI" fades in above it
 *    – Both float upward as they appear
 *
 * Setup:
 *   Place your hero image at /public/hero.jpg
 *   (change IMAGE_SRC below for a different path)
 */

const IMAGE_SRC     = "/hero.png";
const SCROLL_RANGE  = 1200;    // total scrollable px
const ZOOM_END      = 0.38;    // fraction of scroll where image fills screen
const TEXT_START    = 0.40;
const TEXT_END      = 0.58;
const INITIAL_COVER = 0.3;    // image starts at 52% of viewport coverage
const PARTICLE_COUNT = 7000;
const CAMERA_Z      = 6;

export default function Intro() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

      // page setup
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.background = "#000";
    document.body.style.overflowX = "hidden";

    const sentinel = document.createElement("div");
    sentinel.style.cssText = [
      "position:absolute",
      "top:0",
      "left:0",
      "width:1px",
      `height:${SCROLL_RANGE + window.innerHeight}px`,
      "pointer-events:none",
    ].join(";");
    document.body.appendChild(sentinel);

 
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#000000");

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      200
    );
    camera.position.z = CAMERA_Z;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.cssText = [
      "position:fixed",
      "top:0",
      "left:0",
      "width:100vw",
      "height:100vh",
      "pointer-events:none",
      "z-index:1",
    ].join(";");
    mount.appendChild(renderer.domElement);

      // Visible-world-size helper
    const visibleSize = () => {
      const vFov = (camera.fov * Math.PI) / 180;
      const h = 2 * Math.tan(vFov / 2) * CAMERA_Z;
      return { w: h * camera.aspect, h };
    };

      // Image plane
    const geo  = new THREE.PlaneGeometry(1, 1);
    const mat  = new THREE.MeshBasicMaterial({ transparent: true, opacity: 1 });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    let imageAspect = 16 / 9;
    let texReady    = false;
    const applyScale = (frac: number) => {
      const { w, h } = visibleSize();

      let fullW: number, fullH: number;
      if (imageAspect >= camera.aspect) {
        fullH = h;
        fullW = h * imageAspect;
      } else {
        fullW = w;
        fullH = w / imageAspect;
      }

      const initW = fullW * INITIAL_COVER;
      const initH = fullH * INITIAL_COVER;

      const mW = THREE.MathUtils.lerp(initW, fullW, frac);
      const mH = THREE.MathUtils.lerp(initH, fullH, frac);

      mesh.scale.set(mW, mH, 1);
    };

    const texLoader = new THREE.TextureLoader();
    texLoader.load(
      IMAGE_SRC,
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        mat.map = tex;
        mat.needsUpdate = true;
        if (tex.image?.width && tex.image?.height) {
          imageAspect = tex.image.width / tex.image.height;
        }
        texReady = true;
        applyScale(0);
      },
      undefined,
      () => {
        texReady = true;
        applyScale(0);
      }
    );

      //  Particle system  (amber galaxy drift)
    const pPos = new Float32Array(PARTICLE_COUNT * 3);
    const pVel: { x: number; y: number; z: number }[] = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      pPos[i3]     = (Math.random() - 0.5) * 24;
      pPos[i3 + 1] = (Math.random() - 0.5) * 14;
      pPos[i3 + 2] = (Math.random() - 0.5) * 26;
      pVel.push({
        x: (Math.random() - 0.5) * 0.016,
        y: (Math.random() - 0.5) * 0.016,
        z: (Math.random() - 0.5) * 0.016,
      });
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    pGeo.setDrawRange(0, PARTICLE_COUNT);

    const pMat = new THREE.PointsMaterial({
      color: "#d97706",
      size: 0.02,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });

    const particleSystem = new THREE.Points(pGeo, pMat);
    scene.add(particleSystem);
    scene.add(new THREE.AmbientLight(0xffffff, 1.2));

      //  DOM overlay (subtitle + headline)
    const overlay = document.createElement("div");
    overlay.style.cssText = [
      "position:fixed",
      "top:0",
      "left:0",
      "width:100vw",
      "height:100vh",
      "display:flex",
      "flex-direction:column",
      "align-items:center",
      "justify-content:center",
      "pointer-events:none",
      "z-index:10",
    ].join(";");

    const subtitle = document.createElement("p");
    subtitle.textContent = "Detangle the threads of your brain";
    subtitle.style.cssText = [
  "font-family:'Cinzel',serif",

  // responsive size
  "font-size:clamp(1.1rem,3.8vw,4.8rem)",

  // keeps single line
  "white-space:nowrap",

  // cinematic spacing
  "letter-spacing:0.14em",

  "text-transform:uppercase",

  // bright luxury color
  "color:#f0ece4",

  // 3D pop-out effect
  "text-shadow:",
  "0 1px 0 rgba(255,255,255,0.08),",
  "0 2px 0 rgba(200,133,10,0.12),",
  "0 4px 10px rgba(200,133,10,0.18),",
  "0 10px 30px rgba(200,133,10,0.24),",
  "0 20px 80px rgba(200,133,10,0.22)",

  // perspective depth
  "transform-style:preserve-3d",

  "margin:0",
  "opacity:0",

  // smooth rendering
  "will-change:transform, opacity",
  ].join(";");

    overlay.appendChild(subtitle);
    document.body.appendChild(overlay);

      // Scroll listener
    let scrollProgress = 0;
    const onScroll = () => {
      scrollProgress = Math.min(window.scrollY / SCROLL_RANGE, 1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

      // Resize listener
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      if (texReady) applyScale(curZoom);
    };
    window.addEventListener("resize", onResize);

      //  Smoothed animation state
    let curZoom           = 0;
    let curParticleOpacity = 0.9;
    let curTextOpacity    = 0;

      //  RAF loop
    let animId = 0;

    const tick = () => {
      animId = requestAnimationFrame(tick);

      const zRaw    = Math.min(scrollProgress / ZOOM_END, 1);
      const zEased  = zRaw < 0.5
        ? 4 * zRaw ** 3
        : 1 - (-2 * zRaw + 2) ** 3 / 2;
      curZoom += (zEased - curZoom) * 0.14;

      // ── particles fade
      const pTarget = Math.max(0, 1 - scrollProgress / (ZOOM_END * 0.75));
      curParticleOpacity += (pTarget * 0.9 - curParticleOpacity) * 0.1;

      // ── text fade
      const tRaw   = (scrollProgress - TEXT_START) / (TEXT_END - TEXT_START);
      const tTarget = Math.max(0, Math.min(tRaw, 1));
      curTextOpacity += (tTarget - curTextOpacity) * 0.12;

      if (texReady) applyScale(curZoom);

      // ── drift particles
      const pos = pGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;
        pos[i3]     += pVel[i].x * 0.5;
        pos[i3 + 1] += pVel[i].y * 0.5;
        pos[i3 + 2] += pVel[i].z * 0.5;
        // loop z so particles feel infinite
        if (pos[i3 + 2] >  13) pos[i3 + 2] = -13;
        if (pos[i3 + 2] < -13) pos[i3 + 2] =  13;
      }
      pGeo.attributes.position.needsUpdate = true;
      pMat.opacity = Math.max(0, curParticleOpacity);

      const lift = (1 - curTextOpacity) * 22;
      subtitle.style.opacity  = String(curTextOpacity);
      subtitle.style.transform = `
        perspective(1200px)
        translateY(${lift}px)
        translateZ(${curTextOpacity * 40}px)
        rotateX(${(1 - curTextOpacity) * 12}deg)
      `;
      renderer.render(scene, camera);
    };

    tick();

      // Cleanup
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      geo.dispose();
      mat.dispose();
      pGeo.dispose();
      pMat.dispose();
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
      if (document.body.contains(sentinel))    document.body.removeChild(sentinel);
      if (document.body.contains(overlay))     document.body.removeChild(overlay);
      document.body.style.background  = "";
      document.body.style.overflowX   = "";
    };
  }, []);

    // React render
  return (
    <>
      <div ref={mountRef} />

      <div
        style={{
          position: "fixed",
          bottom: "8vh",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          pointerEvents: "none",
          zIndex: 20,
          animation: "hintIn 1s ease 2.2s both",
        }}
      >
        <span
          style={{
            fontFamily: "'Georgia', serif",
            fontSize: "0.6rem",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "rgba(217,119,6,0.65)",
          }}
        >
          scroll
        </span>
        <svg
          width="16" height="16" viewBox="0 0 24 24"
          fill="none"
          stroke="rgba(217,119,6,0.65)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ animation: "chevBounce 2s ease-in-out infinite" }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>

      <style>{`
        *, *::before, *::after { box-sizing: border-box; }
        html, body {
          margin: 0; padding: 0;
          background: #000;
          overflow-x: hidden;
        }
        @keyframes chevBounce {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(5px); }
        }
        @keyframes hintIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </>
  );
}