"use client";
import { useEffect, useState, useRef } from "react";
import gsap from "gsap";

export default function Loader({ onComplete, totalFrames = 121 }) {
  const [loadedCount, setLoadedCount] = useState(0);
  const [text, setText] = useState("");
  const loaderRef = useRef(null);
  
  const typewriterText = "A fruit. A feeling. A form.";
  
  useEffect(() => {
    // 1. Preload 121 Images
    let loaded = 0;
    const loadImages = () => {
      for (let i = 1; i <= totalFrames; i++) {
        const img = new Image();
        const paddedIndex = String(i).padStart(3, "0");
        img.src = `/apple_images/ezgif-frame-${paddedIndex}.jpg`;
        img.onload = () => {
          loaded++;
          setLoadedCount(loaded);
        };
        img.onerror = () => {
          loaded++; // Count as loaded even on error to prevent infinite loading
          setLoadedCount(loaded);
        };
      }
    };
    
    // 2. Typewriter Animation Sequence
    const typeSequence = async () => {
      const wait = (ms) => new Promise(r => setTimeout(r, ms));
      
      // typing "apple"
      await wait(300);
      setText("a"); await wait(150);
      setText("ap"); await wait(150);
      setText("app"); await wait(150);
      setText("appl"); await wait(150);
      setText("apple"); await wait(400);
      setText("apple ."); await wait(400);
      
      // deleting "apple"
      setText("apple"); await wait(100);
      setText("appl"); await wait(100);
      setText("app"); await wait(100);
      setText("ap"); await wait(100);
      setText("a"); await wait(100);
      setText(""); await wait(100);
      
      // typing "A fruit. A feeling. A form."
      for (let i = 1; i <= typewriterText.length; i++) {
        setText(typewriterText.substring(0, i));
        await wait(60);
      }
    };

    loadImages();
    typeSequence();
  }, [totalFrames]);

  // Wait for both conditions: text finished typing, AND images loaded
  useEffect(() => {
    if (loadedCount >= totalFrames && text === typewriterText) {
      setTimeout(() => {
        gsap.to(loaderRef.current, {
          opacity: 0,
          duration: 0.8,
          onComplete: () => onComplete(true)
        });
      }, 600); // Pause 600ms before fade out as requested
    }
  }, [loadedCount, totalFrames, text, onComplete]);

  const progress = Math.round((loadedCount / totalFrames) * 100);

  return (
    <div
      ref={loaderRef}
      className="bg-black fixed inset-0 z-50 flex items-center justify-center font-[font1] text-white"
    >
      <div className="text-2xl md:text-4xl text-center flex items-center h-12">
        <span>{text}</span>
        <span className="animate-pulse ml-1">|</span>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-white/20">
        <div 
          className="h-full bg-white transition-all duration-300 ease-out" 
          style={{ width: `${progress}%` }} 
        />
      </div>
    </div>
  );
}
