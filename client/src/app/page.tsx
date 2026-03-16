"use client";

import Countdown from "@/components/Countdown";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, TrendingUp, Flame, AlertTriangle } from "lucide-react";
import { useEffect, useState, useRef } from "react";

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates to range [-1, 1]
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePosition({ x, y });
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = window.innerHeight;
      const progress = Math.min(scrollY / maxScroll, 1);
      setScrollProgress(progress);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Parallax calculations
  const bgTranslateX = mousePosition.x * 20; // Background moves subtly opposite
  const bgTranslateY = mousePosition.y * 20;
  
  const fgTranslateX = mousePosition.x * -30; // Foreground moves distinctly with mouse
  const fgTranslateY = mousePosition.y * -30;

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)] relative bg-[#030308]">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex flex-col items-center justify-center text-center px-4">
        
        {/* Deep Background Image with Mouse Parallax & Scroll Fade */}
        <div 
          className="absolute inset-0 z-0 h-[120vh] w-[110vw] -left-[5vw] -top-[10vh]"
          style={{ 
            transform: `translate(${bgTranslateX}px, ${bgTranslateY}px) translateY(${scrollProgress * 200}px)`,
            opacity: 1 - scrollProgress * 1.5,
            transition: 'transform 0.1s ease-out'
          }}
        >
          <Image 
            src="/vice_city_bg.png" 
            alt="Vice City Skyline" 
            layout="fill" 
            objectFit="cover"
            quality={100}
            unoptimized={true}
            priority
            className="opacity-70"
          />
          {/* Neon Fade Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#030308] via-transparent to-[#ff007f11]"></div>
        </div>

        {/* Foreground Interactive Content */}
        <div 
          className="relative z-10 max-w-5xl mx-auto"
          style={{ 
            transform: `translate(${fgTranslateX}px, ${fgTranslateY}px) scale(${1 - scrollProgress * 0.1})`,
            transition: 'transform 0.1s ease-out'
          }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-[#ff007f55] mb-8 shadow-xl backdrop-blur-xl">
            <span className="w-2 h-2 rounded-full bg-[#ff007f] animate-pulse"></span>
            <span className="text-xs uppercase tracking-widest text-[#ff007f] font-semibold">Release Date: Nov 19, 2026</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter mb-6 drop-shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
            <span className="block text-white">Return To</span>
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#ff007f] to-[#bf00ff] drop-shadow-[0_0_25px_rgba(255,0,127,0.5)]">Vice City</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-white max-w-3xl mx-auto mb-12 drop-shadow-lg font-medium bg-black/30 backdrop-blur-sm p-4 rounded-xl border border-white/10">
            The ultimate countdown, news aggregator, and leak tracker for the most anticipated game of the decade.
          </p>
          
          <div className="scale-110 drop-shadow-[0_10px_50px_rgba(0,240,255,0.2)]">
            <Countdown />
          </div>
        </div>
      </section>

      {/* Featured Sections Grid with Scroll Reveal (simplified by adjusting y offset based on scroll) */}
      <section 
        className="py-16 px-4 md:px-8 max-w-7xl mx-auto w-full relative z-20"
        style={{
          transform: `translateY(${Math.max(100 - scrollProgress * 300, 0)}px)`,
          opacity: Math.min(scrollProgress * 3, 1),
          transition: 'opacity 0.5s ease-out, transform 0.5s ease-out'
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Latest News Card */}
          <Link href="/news" className="group glass-panel rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-2 hover:border-[#00f0ff] hover:shadow-[0_10px_30px_rgba(0,240,255,0.2)] flex flex-col items-start justify-between min-h-[250px] relative overflow-hidden bg-[#10101d]/90 backdrop-blur-md">
            <div className="absolute -right-10 -top-10 text-[#00f0ff] opacity-10 group-hover:scale-110 transition-transform duration-500">
              <TrendingUp size={120} />
            </div>
            <div className="relative z-10 w-full">
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="text-[#00f0ff] w-6 h-6" />
                <h3 className="text-xl font-bold text-white uppercase tracking-wide">Latest News</h3>
              </div>
              <p className="text-gray-400 text-sm mb-6">Catch up on all official announcements and community theories.</p>
              <div className="bg-[#050510] rounded-lg p-4 border border-[#ffffff0a] group-hover:bg-[#1a1a2e] transition-colors">
                <p className="text-xs text-[#00f0ff] mb-1">2 hours ago</p>
                <p className="text-sm text-gray-200 line-clamp-2">Rockstar updates terms of service ahead of major announcements...</p>
              </div>
            </div>
            <div className="flex items-center text-[#00f0ff] text-sm mt-4 font-semibold uppercase tracking-widest relative z-10 group-hover:translate-x-2 transition-transform">
              View Feed <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </Link>

          {/* Leak Tracker Card */}
          <Link href="/leaks" className="group glass-panel rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-2 hover:border-[#ff007f] hover:shadow-[0_10px_30px_rgba(255,0,127,0.2)] flex flex-col items-start justify-between min-h-[250px] relative overflow-hidden bg-[#10101d]/90 backdrop-blur-md">
             <div className="absolute -right-10 -top-10 text-[#ff007f] opacity-10 group-hover:scale-110 transition-transform duration-500">
              <AlertTriangle size={120} />
            </div>
            <div className="relative z-10 w-full">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="text-[#ff007f] w-6 h-6" />
                <h3 className="text-xl font-bold text-white uppercase tracking-wide">Leak Tracker</h3>
              </div>
              <p className="text-gray-400 text-sm mb-6">Archive of all verified and unverified leaks with confidence scores.</p>
              <div className="bg-[#050510] rounded-lg p-4 border border-[#ffffff0a] group-hover:bg-[#1a1a2e] transition-colors flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#ff007f] mb-1">Trending</p>
                  <p className="text-sm text-gray-200">Map Expansion Rumor</p>
                </div>
                <span className="px-2 py-1 bg-[#ff000033] text-[#ff007f] text-xs font-bold rounded">Unverified</span>
              </div>
            </div>
            <div className="flex items-center text-[#ff007f] text-sm mt-4 font-semibold uppercase tracking-widest relative z-10 group-hover:translate-x-2 transition-transform">
              Explore Timeline <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </Link>

          {/* Hype Analytics Card */}
          <Link href="/analytics" className="group glass-panel rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-2 hover:border-[#bf00ff] hover:shadow-[0_10px_30px_rgba(191,0,255,0.2)] flex flex-col items-start justify-between min-h-[250px] relative overflow-hidden bg-[#10101d]/90 backdrop-blur-md">
             <div className="absolute -right-10 -top-10 text-[#bf00ff] opacity-10 group-hover:scale-110 transition-transform duration-500">
              <Flame size={120} />
            </div>
            <div className="relative z-10 w-full">
              <div className="flex items-center gap-2 mb-4">
                <Flame className="text-[#bf00ff] w-6 h-6" />
                <h3 className="text-xl font-bold text-white uppercase tracking-wide">Hype Analytics</h3>
              </div>
              <p className="text-gray-400 text-sm mb-6">Real-time metrics tracking social mentions, searches, and sentiment.</p>
              
              <div className="flex gap-2 items-end h-12 w-full mt-2">
                <div className="w-1/5 bg-[#ffffff10] rounded-t group-hover:bg-[#bf00ff33] transition-colors h-1/3"></div>
                <div className="w-1/5 bg-[#ffffff10] rounded-t group-hover:bg-[#bf00ff55] transition-colors h-1/2"></div>
                <div className="w-1/5 bg-[#ffffff10] rounded-t group-hover:bg-[#bf00ff77] transition-colors h-2/3"></div>
                <div className="w-1/5 bg-[#bf00ff55] rounded-t group-hover:bg-[#bf00ffaa] transition-colors h-4/5 shadow-[0_0_10px_#bf00ff66]"></div>
                <div className="w-1/5 bg-[#bf00ff] rounded-t group-hover:bg-[#df55ff] transition-colors h-full shadow-[0_0_15px_#bf00ff] animate-pulse"></div>
              </div>
            </div>
            <div className="flex items-center text-[#bf00ff] text-sm mt-4 font-semibold uppercase tracking-widest relative z-10 group-hover:translate-x-2 transition-transform">
              View Stats <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </Link>

        </div>
      </section>
      
      {/* Community Section Preview */}
      <section className="py-24 px-4 relative z-20">
        <div className="max-w-4xl mx-auto text-center glass-panel p-12 rounded-3xl border border-[#ffffff11] bg-gradient-to-b from-[#10101d] to-[#050510]">
          <h2 className="text-4xl font-bold mb-6 uppercase tracking-wider text-white">Join the <span className="text-[#ff007f] drop-shadow-[0_0_15px_rgba(255,0,127,0.5)]">Discussion</span></h2>
          <p className="text-gray-400 mb-10 text-lg">Discuss theories, vote on polls, and prepare for the biggest entertainment launch in history.</p>
          <div className="flex justify-center gap-6 flex-wrap">
            <Link href="/characters" className="px-8 py-4 rounded-full border border-gray-600 hover:border-[#00f0ff] hover:text-[#00f0ff] hover:shadow-[0_0_20px_rgba(0,240,255,0.2)] transition-all uppercase tracking-widest text-sm font-bold bg-[#050510]">
              Characters Database
            </Link>
            <Link href="/map" className="px-8 py-4 rounded-full border border-gray-600 hover:border-[#ff007f] hover:text-[#ff007f] hover:shadow-[0_0_20px_rgba(255,0,127,0.2)] transition-all uppercase tracking-widest text-sm font-bold bg-[#050510]">
              Interactive Map
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
