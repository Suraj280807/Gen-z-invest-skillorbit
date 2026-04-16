"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { GraduationCap, Smartphone, Swords } from "lucide-react";
import ThreeDLogo from "@/components/ThreeDLogo";
import UserProfile from "@/components/UserProfile";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    // Call once initially to set the state correctly based on current scroll position
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* 
        Spacer to prevent layout shift and overlapping since the navbar is fixed.
        Maintains fixed padding between the navbar and the first div. 
      */}
      <div className={`transition-all duration-500 ease-in-out ${isScrolled ? "h-[70px]" : "h-[180px] md:h-[220px]"}`} />
      
      <header
        className={`fixed z-[100] flex flex-col md:flex-row justify-between items-center transition-all duration-500 ease-in-out ${
          isScrolled
            ? "top-0 left-0 w-full px-6 py-2 bg-background border-b border-white/10 shadow-xl shadow-black/80 rounded-none m-0"
            : "top-4 left-0 right-0 max-w-7xl mx-auto px-6 py-4 glass rounded-3xl mx-2 md:mx-auto shadow-lg shadow-black/20 gap-4"
        }`}
        style={{ willChange: "transform, padding, border-radius, box-shadow" }}
      >
        <div className={`flex items-center gap-6 ${isScrolled ? "gap-4" : ""}`}>
          <ThreeDLogo size={isScrolled ? "w-12 h-12 md:w-16 md:h-16" : "w-16 h-16 md:w-20 md:h-20"} />
          <div>
            <h1 className={`${isScrolled ? "text-3xl md:text-4xl" : "text-4xl md:text-5xl lg:text-6xl"} transition-all duration-500 font-black tracking-tighter mb-1 font-display drop-shadow-[0_0_15px_rgba(204,255,0,0.4)]`}>
              <span className="text-primary">G</span>en<span className="text-secondary">Z</span> <span className="text-foreground">Invest</span>
            </h1>
            <p className={`text-foreground/70 text-xs md:text-sm font-medium tracking-wide max-w-sm uppercase opacity-80 transition-all duration-500 overflow-hidden ${isScrolled ? "h-0 opacity-0 m-0" : "h-auto opacity-100"}`}>
              Your daily market alpha. No boomer jargon.
            </p>
          </div>
        </div>
        
        {/* Action Buttons Container */}
        <div className={`flex flex-wrap gap-4 ${isScrolled ? "scale-90 md:scale-100 origin-right transition-transform duration-500" : ""}`}>
          <Link
            href="/learn"
            className={`relative group px-6 py-3 rounded-full bg-neutral-900 border border-white/20 text-white font-bold text-lg flex items-center gap-2 overflow-hidden transition-all hover:scale-105 hover:border-lime-400/50 hover:shadow-[0_0_30px_rgba(163,230,53,0.3)] active:scale-95 ${isScrolled ? "px-4 py-2 text-base" : ""}`}
          >
            <span className="absolute inset-0 bg-lime-400/10 translate-x-[-100%] active:translate-x-[100%] duration-1000 group-hover:translate-x-[100%] ease-in-out"></span>
            <GraduationCap size={isScrolled ? 18 : 20} className="text-lime-400 group-hover:rotate-12 transition-transform" />
            <span className={isScrolled ? "hidden md:inline" : ""}>Learn</span>
          </Link>

          <Link
            href="/flashcards"
            className={`relative group px-6 py-3 rounded-full bg-neutral-900 border border-white/20 text-white font-bold text-lg flex items-center gap-2 overflow-hidden transition-all hover:scale-105 hover:border-amber-500/50 hover:shadow-[0_0_30px_rgba(245,158,11,0.3)] active:scale-95 ${isScrolled ? "px-4 py-2 text-base" : ""}`}
          >
            <span className="absolute inset-0 bg-amber-500/10 translate-x-[-100%] active:translate-x-[100%] duration-1000 group-hover:translate-x-[100%] ease-in-out"></span>
            <Smartphone size={isScrolled ? 18 : 20} className="text-amber-500 group-hover:rotate-12 transition-transform" />
            <span className={isScrolled ? "hidden md:inline" : ""}>Swipe</span>
          </Link>

          <Link
            href="/brand-wars"
            className={`relative group px-6 py-3 rounded-full bg-neutral-900 border border-white/20 text-white font-bold text-lg flex items-center gap-2 overflow-hidden transition-all hover:scale-105 hover:border-red-500/50 hover:shadow-[0_0_30px_rgba(239,68,68,0.3)] active:scale-95 ${isScrolled ? "px-4 py-2 text-base" : ""}`}
          >
            <span className="absolute inset-0 bg-red-500/10 translate-x-[-100%] active:translate-x-[100%] duration-1000 group-hover:translate-x-[100%] ease-in-out"></span>
            <Swords size={isScrolled ? 18 : 20} className="text-red-500 group-hover:scale-125 transition-transform" />
            <span className={isScrolled ? "hidden lg:inline" : ""}>Brand Wars</span>
          </Link>

          <UserProfile />
        </div>
      </header>
    </>
  );
}
