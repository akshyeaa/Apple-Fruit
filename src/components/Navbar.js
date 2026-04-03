"use client";
import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollToPlugin);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const links = [
    { id: "hero", label: "Origin" },
    { id: "glass", label: "Glass" },
    { id: "transition", label: "Metamorphosis" },
    { id: "furry", label: "Texture" },
    { id: "essence", label: "Essence" },
    { id: "footer", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Navbar backdrop styling
      if (window.scrollY > window.innerHeight * 0.5) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Check active section (naive vertical approach)
      const scrollY = window.scrollY;
      const totalH = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollY / totalH;

      if (progress < 0.08) setActiveSection("hero");
      else if (progress < 0.33) setActiveSection("glass");
      else if (progress < 0.66) setActiveSection("transition");
      else if (progress < 0.91) setActiveSection("furry");
      else if (progress < 0.99) setActiveSection("essence");
      else setActiveSection("footer");
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (id, e) => {
    e.preventDefault();
    if (id === "footer") {
      gsap.to(window, { duration: 1.5, scrollTo: "#footer", ease: "power3.inOut" });
      return;
    }
    
    // Smooth scroll based on percentage logic derived from the spec:
    const totalH = document.documentElement.scrollHeight - window.innerHeight;
    let targetY = 0;
    
    switch (id) {
      case "hero": targetY = 0; break;
      case "glass": targetY = totalH * 0.08; break;
      case "transition": targetY = totalH * 0.33; break;
      case "furry": targetY = totalH * 0.66; break;
      case "essence": targetY = totalH * 0.91; break;
      default: targetY = 0;
    }

    gsap.to(window, { duration: 1.5, scrollTo: targetY, ease: "power3.inOut" });
  };

  return (
    <nav className={`fixed top-0 left-0 w-full h-[56px] z-40 transition-all duration-500 flex items-center justify-between px-6 md:px-12 ${scrolled ? 'bg-black/30 backdrop-blur-sm' : 'bg-transparent'}`}>
      <div className="font-[font1] text-white text-sm tracking-[0.3em] flex items-center cursor-pointer" onClick={(e) => handleScrollTo("hero", e)}>
        APPLE<span className="text-[10px] ml-1">●</span>
      </div>
      
      <div className="hidden md:flex items-center space-x-8 font-[font2] text-xs uppercase tracking-widest">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={(e) => handleScrollTo(link.id, e)}
            className={`transition-colors duration-300 ${activeSection === link.id ? 'text-white font-medium' : 'text-white/50 hover:text-white/80'}`}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
