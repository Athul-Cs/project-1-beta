"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ExternalLink, Clock, Filter, Sparkles, AlertCircle, Info, X, Share2, Check, BookOpen, User, Navigation } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
  content?: string;
}

export default function NewsFeed() {
  const [activeTab, setActiveTab] = useState<NewsCategory>("All");
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState<NewsItem | null>(null);
  const [copied, setCopied] = useState(false);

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
    const interval = setInterval(() => fetchNews(), 15000);
    return () => clearInterval(interval);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedItem]);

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
  
  const getSimulatedDetails = (item: NewsItem) => {
    const wordCount = item.summary.split(' ').length;
    const readingTime = Math.max(1, Math.ceil(wordCount / 200)) + " min read";
    
    let confidence = "N/A";
    let confidenceColor = "text-gray-400";
    if (item.category === "Leaks") { confidence = "High (82%)"; confidenceColor = "text-[#ff007f]"; }
    if (item.category === "Rumors") { confidence = "Unverified (30%)"; confidenceColor = "text-[#ffff00]"; }
    if (item.category === "Official") { confidence = "Confirmed (100%)"; confidenceColor = "text-[#bf00ff]"; }

    return { readingTime, confidence, confidenceColor };
  };

  const handleShare = async (item: NewsItem) => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: item.title,
          text: `Check out this GTA 6 news: ${item.title}`,
          url: url,
        });
        return;
      } catch (err) {
        console.error("Error sharing:", err);
      }
    }
    await navigator.clipboard.writeText(`${item.title} - ${url}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative min-h-screen">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 relative z-10">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold uppercase tracking-tight mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#bf00ff]">News</span> Feed
          </h1>
          <p className="text-gray-400">The latest official announcements, theories, and unverified leaks.</p>
        </div>
        
        {/* Filters */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 pt-2 custom-scrollbar">
          <Filter className="w-5 h-5 text-gray-500 mr-1 shrink-0" />
          <div className="flex items-center bg-black/40 p-1.5 rounded-full border border-white/5 backdrop-blur-xl shadow-inner relative gap-1">
            {["All", "Official", "Community", "Leaks", "Rumors"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat as NewsCategory)}
                className={`relative px-6 py-2 rounded-full whitespace-nowrap text-[12px] font-black uppercase tracking-widest transition-colors z-20 ${
                  activeTab === cat 
                    ? 'text-black' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {activeTab === cat && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-white rounded-full -z-10 shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1,2,3,4].map((n) => (
            <div key={n} className="rounded-2xl h-full min-h-[420px] bg-[#1a1a2e]/50 animate-pulse border border-[#ffffff11] flex flex-col overflow-hidden">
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
            <motion.div 
              layoutId={`card-${item.id}`}
              key={item.id} 
              onClick={() => setSelectedItem(item)}
              className={`group bg-[#10101d] backdrop-blur-xl rounded-2xl overflow-hidden border border-[#ffffff11] transition-shadow duration-500 hover:-translate-y-2 flex flex-col h-full min-h-[420px] relative cursor-pointer ${getCategoryGlow(item.category)}`}
            >
              
              {/* Image Container */}
              <motion.div layoutId={`image-container-${item.id}`} className="h-48 w-full relative overflow-hidden bg-[#0A0A14] shrink-0">
                 {item.image ? (
                   <img 
                     src={item.image} 
                     alt={item.title} 
                     className="object-cover w-full h-full opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform duration-700 ease-out"
                   />
                 ) : (
                   <div className="absolute inset-0 bg-gradient-to-tr from-[#1a1a2e] to-[#252542]" />
                 )}
                 <div className="absolute inset-0 bg-gradient-to-t from-[#10101d] to-transparent opacity-90"></div>
                 
                 <div className="absolute top-4 left-4 z-20">
                   <motion.span layoutId={`badge-${item.id}`} className="flex flex-row items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-white shadow-lg">
                      {getCategoryIcon(item.category)}
                      {item.category}
                   </motion.span>
                 </div>
              </motion.div>

              {/* Content */}
              <motion.div layoutId={`content-${item.id}`} className="p-5 flex flex-col flex-grow relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <span className="flex items-center gap-1.5 text-gray-400 text-[11px] font-semibold uppercase tracking-wide">
                    <Clock className="w-3.5 h-3.5 opacity-70" />
                    {item.timestamp}
                  </span>
                </div>
                
                <motion.h3 layoutId={`title-${item.id}`} className="text-[1.15rem] font-bold text-gray-100 mb-2.5 leading-snug group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#00f0ff] group-hover:to-[#bf00ff] transition-all duration-300 line-clamp-2">{item.title}</motion.h3>
                <div className="text-gray-400 text-sm mb-4 flex-grow leading-relaxed overflow-hidden relative">
                   <p className="line-clamp-3">{item.summary}</p>
                </div>
                
                <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
                  <span className="text-[11px] text-gray-500 uppercase tracking-wide font-semibold truncate pr-2 max-w-[140px]">{item.source}</span>
                  <div className="px-3 py-1.5 bg-white/5 rounded-full group-hover:bg-white group-hover:text-black transition-colors duration-300 text-[11px] font-bold uppercase tracking-wide whitespace-nowrap">
                    Read More
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      )}
      
      {!loading && filteredNews.length === 0 && (
        <div className="py-20 text-center text-gray-500 bg-[#10101d]/50 backdrop-blur-sm rounded-3xl border border-white/5 mt-8 relative z-10">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-xl uppercase tracking-widest font-bold">No news found in this category</p>
        </div>
      )}

      {/* Expanded Modal Overlay with AnimatePresence */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 mb-safe">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
              onClick={() => setSelectedItem(null)}
            />
            
            {/* Modal Content - The expanded card */}
            <motion.div 
              layoutId={`card-${selectedItem.id}`}
              className="relative w-full max-w-5xl max-h-[90vh] overflow-hidden bg-[#0a0a10] border border-[#ffffff22] rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)] flex flex-col md:flex-row relative z-10"
            >
              <button 
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-50 p-2 bg-black/60 text-white rounded-full hover:bg-white hover:text-black transition-colors border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>
              
              {/* Image Side */}
              <motion.div layoutId={`image-container-${selectedItem.id}`} className="w-full md:w-5/12 h-64 md:h-auto relative bg-[#0A0A14] shrink-0 border-r border-white/5">
                {selectedItem.image ? (
                  <img 
                    src={selectedItem.image} 
                    alt={selectedItem.title} 
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#1a1a2e] to-[#252542]" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0a0a10] to-transparent" />
              </motion.div>
              
              {/* Text Side */}
              <motion.div layoutId={`content-${selectedItem.id}`} className="w-full md:w-7/12 p-6 md:p-10 flex flex-col relative z-20 overflow-y-auto custom-scrollbar">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pr-12 md:pr-8">
                   <motion.span layoutId={`badge-${selectedItem.id}`} className="flex flex-row items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-[#1a1a2e] px-4 py-2 rounded-full border border-white/10 text-white shadow-lg">
                      {getCategoryIcon(selectedItem.category)}
                      {selectedItem.category}
                   </motion.span>
                   <div className="flex gap-4">
                     <span className="flex items-center gap-1.5 text-gray-400 text-[11px] font-semibold uppercase tracking-wide bg-white/5 px-3 py-1.5 rounded-full hover:bg-white/10 transition-colors">
                       <Clock className="w-3.5 h-3.5 opacity-70" />
                       {selectedItem.timestamp}
                     </span>
                     <button onClick={() => handleShare(selectedItem)} className="flex items-center gap-1.5 text-gray-400 text-[11px] font-bold uppercase tracking-wide bg-white/5 px-3 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition-colors">
                       {copied ? <Check className="w-3.5 h-3.5 text-[#00f0ff]" /> : <Share2 className="w-3.5 h-3.5" />} 
                       {copied ? "Copied" : "Share"}
                     </button>
                   </div>
                </div>
                
                <motion.h2 layoutId={`title-${selectedItem.id}`} className="text-3xl md:text-4xl font-extrabold text-[#f5f5f5] mb-6 leading-snug tracking-tight max-w-full overflow-hidden break-words">{selectedItem.title}</motion.h2>
                
                {/* Advanced Sim Details Row */}
                <div className="flex flex-wrap items-center gap-4 mb-8 bg-[#10101d] p-4 rounded-xl border border-white/5">
                   <div className="flex flex-col">
                     <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">Author / Source</span>
                     <span className="flex items-center gap-1.5 text-sm font-bold text-gray-200">
                       <User className="w-4 h-4 text-[#00f0ff]" /> {selectedItem.source}
                     </span>
                   </div>
                   <div className="w-px h-8 bg-white/10 mx-2 hidden sm:block"></div>
                   <div className="flex flex-col">
                     <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">Reading Time</span>
                     <span className="flex items-center gap-1.5 text-sm font-bold text-gray-200">
                       <BookOpen className="w-4 h-4 text-[#bf00ff]" /> {getSimulatedDetails(selectedItem).readingTime}
                     </span>
                   </div>
                   <div className="w-px h-8 bg-white/10 mx-2 hidden sm:block"></div>
                   <div className="flex flex-col">
                     <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider mb-1">Confidence</span>
                     <span className={`flex items-center gap-1.5 text-sm font-bold ${getSimulatedDetails(selectedItem).confidenceColor}`}>
                       <Navigation className="w-4 h-4" /> {getSimulatedDetails(selectedItem).confidence}
                     </span>
                   </div>
                </div>

                <div className="text-gray-300 text-base md:text-lg mb-10 leading-relaxed whitespace-pre-wrap max-w-full break-words">
                  {selectedItem.content || selectedItem.summary}
                </div>
                
                <div className="mt-auto pt-6 flex flex-col items-center justify-center border-t border-white/10 w-full text-center">
                   <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-2">Credits to Original Reporting</p>
                   <a 
                     href={selectedItem.link !== "#" ? selectedItem.link : "#"}
                     target={selectedItem.link !== "#" ? "_blank" : "_self"}
                     rel="noopener noreferrer"
                     className={`text-[#00f0ff] hover:text-[#bf00ff] text-sm font-semibold transition-colors ${selectedItem.link === "#" ? "opacity-50 pointer-events-none" : ""}`}
                   >
                     {selectedItem.source}
                   </a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
