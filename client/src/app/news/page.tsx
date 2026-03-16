"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Clock, Filter, Sparkles, AlertCircle, Info } from "lucide-react";

type NewsCategory = "All" | "Official" | "Community" | "Leaks" | "Rumors";

interface NewsItem {
  id: string;
  title: string;
  source: string;
  summary: string;
  category: "Official" | "Community" | "Leaks" | "Rumors";
  timestamp: string;
  link: string;
  gradient: string;
}

const mockNews: NewsItem[] = [
  {
    id: "1",
    title: "Rockstar Updates Terms of Service Before Expected Announcement",
    source: "Rockstar Newswire",
    summary: "A sudden update to the EULA points towards a massive influx of new users and outlines specific content creator guidelines.",
    category: "Official",
    timestamp: "2 hours ago",
    link: "#",
    gradient: "from-[#ff007f] to-[#bf00ff]"
  },
  {
    id: "2",
    title: "Map Expansion Theory: Why Cuba Might Be Included",
    source: "Reddit - r/GTA6",
    summary: "Fans analyze flight paths from the first trailer and compare it to real-world coordinates leading straight to the Caribbean.",
    category: "Community",
    timestamp: "5 hours ago",
    link: "#",
    gradient: "from-[#00f0ff] to-[#0055ff]"
  },
  {
    id: "3",
    title: "Massive Character Roster Leaked via Internal Document",
    source: "Unknown Source",
    summary: "An unverified document claims over 50 unique interactable side-characters, including a return of a familiar face from Vice City.",
    category: "Leaks",
    timestamp: "12 hours ago",
    link: "#",
    gradient: "from-[#ff0000] to-[#ff7f00]"
  },
  {
    id: "4",
    title: "Rumor: Pre-orders Going Live Next Month",
    source: "Gaming Intel",
    summary: "Industry insiders are suggesting that Take-Two is planning to open pre-orders simultaneously with Trailer 2.",
    category: "Rumors",
    timestamp: "1 day ago",
    link: "#",
    gradient: "from-[#ffff00] to-[#00ff7f]"
  },
  {
    id: "5",
    title: "Take-Two Q3 Earnings Call Confirms 'Fall Window'",
    source: "Business Weekly",
    summary: "During the recent earnings call, the CEO reaffirmed that their biggest release is still on track.",
    category: "Official",
    timestamp: "2 days ago",
    link: "#",
    gradient: "from-[#ff007f] to-[#bf00ff]"
  },
  {
    id: "6",
    title: "New AI Physics Engine Will Revolutionize Crashes",
    source: "Tech Gaming",
    summary: "Deep dive into the rumored proprietary physics engine upgrade specifically designed for vehicular combat.",
    category: "Rumors",
    timestamp: "3 days ago",
    link: "#",
    gradient: "from-[#ffff00] to-[#00ff7f]"
  }
];

export default function NewsFeed() {
  const [activeTab, setActiveTab] = useState<NewsCategory>("All");

  const filteredNews = mockNews.filter(news => activeTab === "All" || news.category === activeTab);

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case 'Official': return <Info className="w-4 h-4 text-[#bf00ff]" />;
      case 'Leaks': return <AlertCircle className="w-4 h-4 text-[#ff007f]" />;
      case 'Rumors': return <Sparkles className="w-4 h-4 text-[#ffff00]" />;
      default: return <Sparkles className="w-4 h-4 text-[#00f0ff]" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2"><span className="text-[#00f0ff]">News</span> Feed</h1>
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
                  ? 'bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.5)]' 
                  : 'bg-[#10101d] text-gray-400 border border-[#ffffff11] hover:bg-[#1a1a2e] hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNews.map((item) => (
          <a key={item.id} href={item.link} className="group glass-panel rounded-2xl overflow-hidden border transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(0,240,255,0.15)] hover:border-[#ffffff33] flex flex-col h-full relative">
            
            {/* Image Placeholder with Gradient */}
            <div className={`h-48 w-full bg-gradient-to-tr ${item.gradient} opacity-80 group-hover:opacity-100 transition-opacity duration-500 relative flex items-center justify-center overflow-hidden`}>
               <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
               {/* Abstract inner shapes */}
               <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700"></div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-grow relative z-10 bg-gradient-to-b from-[#10101d] to-[#050510]">
              <div className="flex items-center justify-between mb-3">
                <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest bg-[#1a1a2e] px-2.5 py-1 rounded border border-[#ffffff11]">
                  {getCategoryIcon(item.category)}
                  {item.category}
                </span>
                <span className="flex items-center gap-1 text-gray-500 text-xs font-medium">
                  <Clock className="w-3 h-3" />
                  {item.timestamp}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-[#00f0ff] transition-colors">{item.title}</h3>
              <p className="text-gray-400 text-sm mb-4 flex-grow">{item.summary}</p>
              
              <div className="flex items-center justify-between border-t border-[#ffffff11] pt-4 mt-auto">
                <span className="text-xs text-gray-500 uppercase tracking-wider">{item.source}</span>
                <ExternalLink className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors" />
              </div>
            </div>
          </a>
        ))}
      </div>
      
      {filteredNews.length === 0 && (
        <div className="py-20 text-center text-gray-500">
          <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p className="text-xl uppercase tracking-widest font-bold">No news found in this category</p>
        </div>
      )}
    </div>
  );
}
