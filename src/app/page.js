"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Page() {
  const [loading, setLoading] = useState(true);
  
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  
  // Section refs for animations
  const heroRef = useRef(null);
  const glass1Ref = useRef(null);
  const glass2Ref = useRef(null);
  const glass3Ref = useRef(null);
  
  const trans1Ref = useRef(null);
  const trans2Ref = useRef(null);
  const trans3Ref = useRef(null);
  const trans4Ref = useRef(null);
  
  const furry1Ref = useRef(null);
  const furry2Ref = useRef(null);
  const furry3Ref = useRef(null);
  
  const essence1Ref = useRef(null);
  const essence2Ref = useRef(null);
  
  const imagesRef = useRef([]);

  useEffect(() => {
    const handleWheel = (e) => {
      e.preventDefault();

      const scrollMultiplier = 2.5; // 🔥 increase this (1.5 → 3)

      window.scrollBy({
        top: e.deltaY * scrollMultiplier,
        behavior: "auto"
      });
    };

    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  useEffect(() => {
    if (loading) return; // wait for loader to finish and inject images into cache

    gsap.registerPlugin(ScrollTrigger);

    // Populate images array
    const preloadImages = () => {
      for (let i = 1; i <= 121; i++) {
        const img = new Image();
        img.src = `/apple_images/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;
        imagesRef.current.push(img);
      }
    };
    if (imagesRef.current.length === 0) preloadImages();

    let ctx = gsap.context(() => {
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");
      
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const render = (progress) => {
        const frameIndex = Math.min(
          120,
          Math.max(0, Math.round(progress * 120))
        );
        const img = imagesRef.current[frameIndex];
        
        if (img && img.complete) {
          // Object cover formula for canvas
          const hRatio = canvas.width / img.width;
          const vRatio = canvas.height / img.height;
          const ratio = Math.max(hRatio, vRatio);
          const centerShift_x = (canvas.width - img.width * ratio) / 2;
          const centerShift_y = (canvas.height - img.height * ratio) / 2;
          
          context.clearRect(0, 0, canvas.width, canvas.height);
          context.drawImage(img, 0, 0, img.width, img.height,
                             centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
        }
      };

      // Draw initial frame
      if (imagesRef.current[0] && imagesRef.current[0].complete) {
        render(0);
      } else {
        imagesRef.current[0].onload = () => render(0);
      }

      // Handle Resize
      window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        render(ScrollTrigger.getAll()[0]?.progress || 0);
      });

      // Main Canvas ScrollTrigger
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          window.requestAnimationFrame(() => render(self.progress));
        }
      });

      // ------- PARALLAX SCROLL TRIGGER ANIMATIONS -------
      // This creates a timeline that fades in, slowly floats up, and fades out,
      // all tied directly to the scrollbar so it scrubs perfectly forward and reverse.
      const createParallaxScrub = (ref, startPct, endPct, yOffset = 80) => {
        if (!ref.current) return;
        gsap.set(ref.current, { opacity: 0, y: yOffset, visibility: "visible" });
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: () => `top+=${startPct * 100}% top`,
            end: () => `top+=${endPct * 100}% top`,
            scrub: 1 // 1 second smoothing
          }
        });
        tl.to(ref.current, { opacity: 1, y: yOffset * 0.5, duration: 0.2, ease: "none" })
          .to(ref.current, { y: -yOffset * 0.5, duration: 0.6, ease: "none" })
          .to(ref.current, { opacity: 0, y: -yOffset, duration: 0.2, ease: "none" });
      };

      const pct = (frame) => (frame / 121);

      // Hero - Intro Animation + scrub out
      if (heroRef.current) {
        gsap.set(heroRef.current, { visibility: "visible" });
        gsap.fromTo(heroRef.current.querySelectorAll(".hero-text"), 
          { opacity: 0, y: 60 }, 
          { opacity: 1, y: 0, stagger: 0.2, duration: 1.5, ease: 'power3.out' }
        );
        gsap.to(heroRef.current, {
          opacity: 0,
          y: -100,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: `top+=${pct(10) * 100}% top`,
            scrub: 1
          }
        });
      }

      // Glass Subsections
      createParallaxScrub(glass1Ref, pct(10), pct(20), 100);
      createParallaxScrub(glass2Ref, pct(20), pct(30), 80);
      createParallaxScrub(glass3Ref, pct(30), pct(40), 100);

      // Transition Subsections
      createParallaxScrub(trans1Ref, pct(40), pct(50), 120);
      createParallaxScrub(trans2Ref, pct(50), pct(60), 80);
      createParallaxScrub(trans3Ref, pct(60), pct(70), 150);
      createParallaxScrub(trans4Ref, pct(70), pct(80), 80);

      // Furry Subsections
      createParallaxScrub(furry1Ref, pct(80), pct(85), 100);
      createParallaxScrub(furry2Ref, pct(85), pct(97), 80);
      // createParallaxScrub(furry3Ref, pct(100), pct(110), 100);

      // Essence Subsections
      // createParallaxScrub(essence1Ref, pct(110), pct(116), 80);
      
      // Final CTA - Stays visible at the very end
      if (essence2Ref.current) {
        gsap.set(essence2Ref.current, { opacity: 0, y: 50, visibility: "visible" });
        gsap.to(essence2Ref.current, {
          opacity: 1,
          y: 0,
          scrollTrigger: {
            trigger: containerRef.current,
            start: `top+=${pct(116) * 100}% top`,
            end: `top+=${pct(121) * 100}% top`,
            scrub: 1
          }
        });
      }

    }, containerRef);

    return () => ctx.revert();
  }, [loading]);

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      {!loading && <Navbar />}

      {/* Main SCROLL CONTAINER 400vh to capture native momentum scrolling */}
      <div ref={containerRef} className="relative w-full h-[350vh] bg-black" style={{ display: loading ? 'none' : 'block' }}>
        
        {/* Pinned Canvas */}
        <div className="sticky top-0 left-0 w-full h-screen overflow-hidden pointer-events-none z-0">
          <canvas ref={canvasRef} className="block w-full h-full object-cover"></canvas>
        </div>

        {/* Text Overlays - absolute positioned against the viewport when sticky via pointer-events-none wrappers */}
        <div className="fixed top-0 left-0 w-full h-screen pointer-events-none z-10 p-8 md:p-16">
          
          {/* HERO */}
          <div ref={heroRef} className="absolute left-[5%] top-[15%] max-w-2xl text-left invisible">
            <h1 className="hero-text text-6xl md:text-8xl font-[font1] text-white leading-none tracking-tight">
              Nature's first<br/>geometry.
            </h1>
            <p className="hero-text text-sm md:text-base font-[font2] text-white/60 tracking-widest uppercase mt-6 max-w-xs">
              Every apple begins as light filtered through leaves.
            </p>
            <div className="absolute left-[50vw] top-[75vh] -translate-x-1/2 flex flex-col items-center opacity-70">
              <span className="text-white/30 text-xs tracking-[0.5em] font-[font2] uppercase mr-[-0.5em] animate-pulse">SCROLL</span>
              <span className="text-white/30 mt-2 animate-bounce">↓</span>
            </div>
          </div>

          {/* GLASS */}
          <div ref={glass1Ref} className="absolute right-[5%] top-[30%] max-w-[220px] text-left invisible">
            <div className="text-white/40 text-xs font-[font2] tracking-[0.4em] uppercase mb-3">01 — Form</div>
            <h2 className="text-2xl md:text-3xl font-[font1] text-white leading-snug">A form so pure, light passes through it.</h2>
            <p className="text-sm font-[font2] text-white/50 leading-relaxed mt-4">The glass apple is an idea of perfection — smooth, weightless, immune to time.</p>
          </div>

          <div ref={glass2Ref} className="absolute inset-x-0 top-[20%] text-center max-w-xl mx-auto invisible p-4">
            <p className="text-3xl md:text-5xl font-[font1] text-white/80 leading-tight italic">
              "Transparent to the world. Opaque to nothing."
            </p>
          </div>

          <div ref={glass3Ref} className="absolute left-[5%] top-[30%] max-w-[200px] text-left invisible">
            <div className="text-white/40 text-xs font-[font2] tracking-[0.4em] uppercase mb-3">02 — Clarity</div>
            <h2 className="text-2xl font-[font1] text-white leading-snug">Clarity is its own kind of armor.</h2>
            <p className="text-white/30 text-xs font-[font2] tracking-wider mt-6">5,000+ varieties grown worldwide</p>
          </div>

          {/* TRANSITION */}
          <div ref={trans1Ref} className="absolute inset-x-0 top-[10%] text-center invisible">
            <h2 className="text-4xl md:text-6xl font-[font1] text-white tracking-tight">Something is changing.</h2>
            <p className="text-sm font-[font2] text-white/50 tracking-widest uppercase mt-4">Glass splinters into fiber. Smoothness finds its voice.</p>
          </div>

          <div ref={trans2Ref} className="absolute left-[5%] bottom-[15%] max-w-sm text-left invisible">
            <p className="text-xl md:text-2xl font-[font1] text-white/70 italic leading-snug">
              "Every surface tells a story — this one grew it."
            </p>
            <p className="text-xs font-[font2] text-white/40 tracking-wider mt-4">The apple is not changing its nature. It is revealing it.</p>
          </div>

          <div ref={trans3Ref} className="absolute right-[5%] top-[30%] flex flex-col space-y-8 invisible">
            <div className="fact-card flex flex-col items-end text-right">
              <span className="text-4xl font-[font1] text-white/80">7,500</span>
              <span className="text-xs font-[font2] text-white/40 tracking-wider uppercase mt-1">apple varieties exist on earth</span>
            </div>
            <div className="fact-card flex flex-col items-end text-right">
              <span className="text-4xl font-[font1] text-white/80">4,000</span>
              <span className="text-xs font-[font2] text-white/40 tracking-wider uppercase mt-1">years of cultivation history</span>
            </div>
            <div className="fact-card flex flex-col items-end text-right">
              <span className="text-4xl font-[font1] text-white/80">83%</span>
              <span className="text-xs font-[font2] text-white/40 tracking-wider uppercase mt-1">water by composition</span>
            </div>
          </div>

          <div ref={trans4Ref} className="absolute left-[5%] top-[15%] max-w-xs text-left invisible">
            <h2 className="text-3xl font-[font1] text-white leading-none">Mid-<br/>metamorphosis.</h2>
            <p className="text-sm font-[font2] text-white/50 mt-4 leading-relaxed">Neither what it was nor what it will become. The most honest moment.</p>
          </div>

          {/* FURRY */}
          <div ref={furry1Ref} className="absolute right-[5%] top-[15%] max-w-[220px] text-right invisible">
            <div className="text-white/40 text-xs font-[font2] tracking-[0.4em] uppercase mb-2">03 — Touch</div>
            <h2 className="text-4xl md:text-5xl font-[font1] text-white leading-none">Now you<br/>can feel it.</h2>
            <p className="text-sm font-[font2] text-white/55 mt-4 leading-relaxed">The apple grows a skin you want to reach for. Texture as invitation.</p>
          </div>

            <div ref={furry2Ref} className="absolute inset-x-0 bottom-[45%] text-center invisible">
              <p className="text-2xl md:text-4xl font-[font1] text-white italic leading-tight max-w-2xl mx-auto">
              "Nature never finishes. It only becomes more itself."
            </p>
            </div>
          {/* <div ref={furry1Ref} >
            
          </div> */}

          {/* <div ref={furry3Ref} className="absolute left-[5%] top-[10%] text-left max-w-[200px] invisible">
            <div className="text-white/40 text-xs font-[font2] tracking-[0.4em] uppercase mb-2">04 — Life</div>
            <h2 className="text-2xl font-[font1] text-white leading-snug">Grown from soil, rain, and light.</h2>
            <ul className="mt-4 space-y-2 text-sm font-[font2] text-white/50">
              <li>— Rich in Vitamin C</li>
              <li>— Natural source of fiber</li>
              <li>— Antioxidant powerhouse</li>
              <li>— Harvested in autumn</li>
            </ul>
          </div> */}

          {/* ESSENCE */}
          {/* <div ref={essence1Ref} className="absolute inset-x-0 top-[10%] text-center invisible">
            <div className="text-white/40 text-xs font-[font2] tracking-[0.4em] uppercase">05 — Essence</div>
            <h2 className="text-3xl md:text-5xl font-[font1] text-white leading-tight mt-4 max-w-xl mx-auto">
              This is what an apple always wanted to be.
            </h2>
          </div> */}

          {/* <div ref={essence2Ref} className="absolute inset-x-0 bottom-[10%] text-center invisible">
            <div>
              <p className="text-base font-[font2] text-white/60 tracking-widest uppercase">From glass to grain. From idea to earth.</p>
              <p className="text-sm font-[font2] text-white/30 tracking-wider mt-4 italic">Some things must transform to be understood.</p>
              <div 
                className="inline-block mt-8 text-white/50 text-xs font-[font2] tracking-[0.4em] uppercase border border-white/20 px-6 py-3 hover:border-white/60 hover:text-white transition-all duration-300 cursor-pointer pointer-events-auto"
                onClick={(e) => {
                  e.preventDefault();
                  gsap.to(window, { duration: 1.5, scrollTo: "#footer", ease: "power3.inOut" });
                }}
              >
                Explore More ↓
              </div>
            </div>
          </div> */}

        </div>
      </div>

      {!loading && <Footer />}
    </>
  );
}
