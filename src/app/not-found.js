"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function NotFound() {
  const textRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );
  }, []);

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6 relative overflow-hidden">
      
      {/* Soft glow */}
      <div className="absolute w-[400px] h-[400px] rounded-full bg-white/5 blur-3xl top-1/4 left-1/2 -translate-x-1/2" />

      <div ref={textRef} className="relative z-10 text-center max-w-2xl">
        <p className="text-xs md:text-sm uppercase tracking-[0.4em] text-white/40 mb-4 font-[font2]">
          404 — Not Found
        </p>

        <h1 className="text-5xl md:text-7xl font-[font1] leading-none tracking-tight">
          Apple . <br /> Not Found.
        </h1>

        <p className="mt-6 text-sm md:text-base text-white/55 font-[font2] max-w-md mx-auto leading-relaxed">
          The page you’re looking for doesn’t exist — or perhaps it transformed into something else.
        </p>

        <Link
          href="/"
          className="inline-block mt-10 border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.3em] text-white/70 hover:text-white hover:border-white/50 transition-all duration-300"
        >
          Return Home
        </Link>
      </div>
    </main>
  );
}