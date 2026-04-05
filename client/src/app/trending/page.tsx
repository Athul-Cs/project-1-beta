"use client";

import { Flame, RefreshCw, Hash, ArrowUpRight, Activity } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";

interface TrendingWord {
  text: string;
  weight: number;
  color: string;
  trend: "up" | "down";
}

export default function TrendingHeatmap() {
  const [trendingWords, setTrendingWords] = useState<TrendingWord[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTrendingData = async () => {
    try {
      setIsRefreshing(true);
      setError(null);
      const res = await fetch('/api/trending');
      const json = await res.json();
      
      if (json.success && json.data) {
        setTrendingWords(json.data.slice(0, 15)); // Display top 15 words
      } else {
        setError(json.error || "Failed to load data");
      }
    } catch (err) {
      setError("Network error fetching live data");
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    setMounted(true);
    fetchTrendingData();
  }, []);

  const handleRefresh = () => {
    fetchTrendingData();
  };

  // Helper to determine tailwind text sizes based on weight
  const getSizeClass = (weight: number) => {
    if (weight >= 90) return "text-5xl md:text-7xl font-black";
    if (weight >= 75) return "text-4xl md:text-5xl font-extrabold";
    if (weight >= 60) return "text-2xl md:text-3xl font-bold";
    if (weight >= 45) return "text-xl md:text-2xl font-semibold";
    return "text-base md:text-lg font-medium opacity-70";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[80vh] relative">
      
      {/* Header */}
      <div className="text-center mb-16 relative z-10 flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-[#ff007f55] mb-4 shadow-xl">
          <Activity className="w-4 h-4 text-[#ff007f] animate-pulse" />
          <span className="text-xs uppercase tracking-widest text-[#ff007f] font-bold">Global Data Stream</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-white drop-shadow-md">
          Trending <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff007f] to-[#ff00ff]">Heatmap</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-6">
          Real-time algorithmic sentiment tracker. Watch which GTA 6 keywords, rumors, and leaks are blowing up across social media platforms right now.
        </p>

        <button 
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-2 px-6 py-2 bg-[#10101d] border border-[#ffffff22] hover:border-[#00f0ff] hover:bg-[#1a1a2e] rounded-full text-[#00f0ff] uppercase tracking-widest text-xs font-bold transition-all"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          {isRefreshing ? 'Fetching...' : 'Live Refresh Sync'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Heatmap Cloud */}
        <div className="col-span-1 lg:col-span-3 glass-panel p-8 rounded-3xl border border-[#ffffff11] relative overflow-hidden bg-[#050510] shadow-[0_10px_40px_rgba(0,0,0,0.5)] min-h-[500px] flex items-center justify-center">
            
            {/* Background glowing orb */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#ff007f11] rounded-full blur-[100px] pointer-events-none"></div>

            <div className={`flex flex-wrap items-center justify-center gap-x-6 gap-y-4 max-w-3xl transition-opacity duration-500 ${isRefreshing ? 'opacity-30' : 'opacity-100'}`}>
              {error && <div className="text-red-500 font-bold uppercase tracking-widest bg-red-500/10 px-4 py-2 border border-red-500/30 rounded">{error}</div>}
              {mounted && !error && trendingWords.map((word, index) => (
                <div 
                  key={index} 
                  className={`relative group cursor-crosshair transition-all duration-300 hover:scale-110 hover:z-20 ${getSizeClass(word.weight)}`}
                  style={{ 
                    color: word.color, 
                    textShadow: `0 0 ${word.weight / 4}px ${word.color}88`,
                    animationDelay: `${index * 50}ms`
                  }}
                >
                  <span className="uppercase tracking-tighter hover:text-white transition-colors animate-fade-in-up inline-block">
                    {word.text}
                  </span>
                  
                  {/* Tooltip */}
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black border border-[#ffffff22] px-3 py-1 rounded text-xs text-white font-mono opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none flex items-center gap-2 shadow-xl">
                    <Hash className="w-3 h-3 text-gray-500" />
                    <span>Vol: {(Math.floor((word.weight / 100) * 8000)).toLocaleString()}</span>
                    {word.trend === 'up' ? <ArrowUpRight className="w-3 h-3 text-green-500" /> : <ArrowUpRight className="w-3 h-3 text-red-500 rotate-90" />}
                  </div>
                </div>
              ))}
              {mounted && !error && trendingWords.length === 0 && !isRefreshing && (
                 <div className="text-gray-400 font-bold uppercase tracking-widest text-sm">Waiting for signal...</div>
              )}
            </div>
        </div>

        {/* Side Stats */}
        <div className="col-span-1 space-y-6">
           <div className="glass-panel p-6 rounded-2xl border border-[#ffffff11] bg-[#10101d]">
             <h3 className="text-sm font-bold uppercase tracking-widest text-[#ff007f] mb-4 flex items-center gap-2">
               <Flame className="w-4 h-4" /> Top Breakouts
             </h3>
             <ul className="space-y-4">
               {trendingWords.filter(w => w.trend === 'up').slice(0, 4).map((word, i) => (
                 <li key={i} className="flex items-center justify-between border-b border-[#ffffff11] pb-2 last:border-0 last:pb-0">
                   <span className="text-white font-black uppercase text-sm tracking-widest">{word.text}</span>
                   <span className="text-green-400 font-mono text-xs">+{Math.floor(word.weight / 2)}%</span>
                 </li>
               ))}
             </ul>
           </div>

           <div className="glass-panel p-6 rounded-2xl border border-[#ffffff11] bg-gradient-to-br from-[#ff007f22] to-transparent border-[#ff007f55]">
             <h3 className="text-xl font-black uppercase tracking-widest text-white mb-2">Want to set alerts?</h3>
             <p className="text-gray-400 text-sm mb-4">Pro Insiders can set SMS alerts for specific keyword volume spikes.</p>
             <Link href="/premium" className="block text-center w-full px-4 py-3 bg-[#ff007f] hover:bg-[#d00068] text-white uppercase tracking-widest font-bold text-xs rounded-xl shadow-[0_0_15px_#ff007f55] transition-colors">
               Upgrade to Pro
             </Link>
           </div>
        </div>

      </div>
    </div>
  );
}
