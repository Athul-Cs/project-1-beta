"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ExternalLink, Clock, Filter, Sparkles, AlertCircle, Info, Loader2 } from "lucide-react";

type NewsCategory = "All" | "Official" | "Community" | "Leaks" | "Rumors";

interface NewsItem {
  id: string;
  title: string;
  source: string;
  summary: string;
  category: "Official" | "Community" | "Leaks" | "Rumors";
  timestamp: string;
  link: string;
  image: string | null;
}

export default function NewsFeed() {
  const [activeTab, setActiveTab] = useState<NewsCategory>("All");
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNews() {
      try {
        const res = await fetch("http://localhost:3001/api/news");
        if (res.ok) {
          const data = await res.json();
          const formattedData = data.map((item: any) => ({
            ...item,
            timestamp: new Date(item.timestamp).toLocaleDateString(undefined, { 
              month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
            })
          }));
          setNews(formattedData);
        }
      } catch (error) {
        console.error("Failed to fetch news:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchNews();
  }, []);

  const filteredNews = news.filter(item => activeTab === "All" || item.category === activeTab);

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'Official': return <Info className="w-4 h-4 text-[#bf00ff]" />;
      case 'Leaks': return <AlertCircle className="w-4 h-4 text-[#ff007f]" />;
      case 'Rumors': return <Sparkles className="w-4 h-4 text-[#ffff00]" />;
      default: return <Sparkles className="w-4 h-4 text-[#00f0ff]" />;
    }
  };

  const getCategoryGlow = (category: string) => {
    switch(category) {
      case 'Official': return "group-hover:shadow-[0_0_30px_rgba(191,0,255,0.3)] border-[#bf00ff33]";
      case 'Leaks': return "group-hover:shadow-[0_0_30px_rgba(255,0,127,0.3)] border-[#ff007f33]";
      case 'Rumors': return "group-hover:shadow-[0_0_30px_rgba(255,255,0,0.3)] border-[#ffff0033]";
      default: return "group-hover:shadow-[0_0_30px_rgba(0,240,255,0.3)] border-[#00f0ff33]";
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 relative z-10">
        <div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#bf00ff]">News</span> Feed
          </h1>
          <p className="text-gray-400">The latest official announcements, theories, and unverified leaks.</p>
        </div>
        
        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
          <Filter className="w-5 h-5 text-gray-400 mr-2 shrink-0" />
          {["All", "Official", "Community", "Leaks", "Rumors"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat as NewsCategory)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeTab === cat 
                  ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.5)] scale-105' 
                  : 'bg-[#10101d]/60 backdrop-blur-md text-gray-400 border border-[#ffffff11] hover:bg-[#1a1a2e] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1,2,3,4].map((n) => (
            <div key={n} className="rounded-2xl h-[400px] bg-[#1a1a2e]/50 animate-pulse border border-[#ffffff11] flex flex-col overflow-hidden">
               <div className="h-48 bg-[#252542]/50 w-full mb-4"></div>
               <div className="p-6 flex-grow flex flex-col gap-4">
                 <div className="h-4 bg-[#252542]/50 w-1/4 rounded"></div>
                 <div className="h-6 bg-[#252542]/50 w-3/4 rounded mb-2"></div>
                 <div className="h-4 bg-[#252542]/50 w-full rounded"></div>
                 <div className="h-4 bg-[#252542]/50 w-5/6 rounded"></div>
               </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {filteredNews.map((item) => (
            <a key={item.id} href={item.link} className={`group bg-[#10101d]/80 backdrop-blur-xl rounded-2xl overflow-hidden border border-[#ffffff11] transition-all duration-500 hover:-translate-y-2 flex flex-col h-full relative ${getCategoryGlow(item.category)}`}>
              
              {/* Image Container with stunning hover zoom */}
              <div className="h-52 w-full relative overflow-hidden bg-[#0A0A14]">
                 {item.image ? (
                   <Image 
                     src={item.image} 
                     alt={item.title} 
                     fill 
                     className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 ease-out"
                   />
                 ) : (
                   <div className="absolute inset-0 bg-gradient-to-tr from-[#1a1a2e] to-[#252542]" />
                 )}
                 <div className="absolute inset-0 bg-gradient-to-t from-[#10101d] to-transparent opacity-90"></div>
                 
                 {/* Category Badge Floating over Image */}
                 <div className="absolute top-4 left-4 z-20">
                   <span className="flex flex-row items-center gap-1.5 text-xs font-black uppercase tracking-widest bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-white shadow-lg">
                      {getCategoryIcon(item.category)}
                      {item.category}
                   </span>
                 </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-grow relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="flex items-center gap-1 text-gray-400 text-xs font-bold uppercase tracking-wider">
                    <Clock className="w-3 h-3" />
                    {item.timestamp}
                  </span>
                </div>
                
                <h3 className="text-xl font-black text-white mb-3 leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all duration-300">{item.title}</h3>
                <p className="text-gray-400 text-sm mb-6 flex-grow leading-relaxed">{item.summary}</p>
                
                <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
                  <span className="text-xs text-gray-500 uppercase tracking-widest font-bold">{item.source}</span>
                  <div className="p-2 bg-white/5 rounded-full group-hover:bg-white group-hover:text-black transition-colors duration-300">
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
      
      {!loading && filteredNews.length === 0 && (
        <div className="py-20 text-center text-gray-500 bg-[#10101d]/50 backdrop-blur-sm rounded-3xl border border-white/5 mt-8">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-xl uppercase tracking-widest font-bold">No news found in this category</p>
        </div>
      )}
    </div>
  );
}
