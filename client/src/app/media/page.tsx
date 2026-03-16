"use client";

import { useState } from "react";
import { Play, PlayCircle, Film, Filter, Music, Headphones } from "lucide-react";

type MediaType = "All" | "Official" | "Fan Content" | "Analysis" | "Gameplay";

interface MediaItem {
  id: string;
  title: string;
  type: "Official" | "Fan Content" | "Analysis" | "Gameplay";
  duration: string;
  views: string;
  thumbnailGradient: string;
}

const mediaItems: MediaItem[] = [
  {
    id: "1",
    title: "Grand Theft Auto VI Trailer 1",
    type: "Official",
    duration: "1:30",
    views: "210M views",
    thumbnailGradient: "from-[#ff007f] to-[#bf00ff]"
  },
  {
    id: "2",
    title: "Trailer 1 Full Breakdown & Hidden Secrets",
    type: "Analysis",
    duration: "24:15",
    views: "3.2M views",
    thumbnailGradient: "from-[#00f0ff] to-[#0055ff]"
  },
  {
    id: "3",
    title: "Vice City 1986 vs 2025 Map Comparison",
    type: "Fan Content",
    duration: "12:05",
    views: "1.5M views",
    thumbnailGradient: "from-[#ffff00] to-[#ff7f00]"
  },
  {
    id: "4",
    title: "Why Lucia's Ankle Monitor Changes Everything",
    type: "Analysis",
    duration: "18:40",
    views: "890K views",
    thumbnailGradient: "from-[#4a00e0] to-[#8e2de2]"
  },
  {
    id: "5",
    title: "Leaked Diner Robbery Footage Enhanced (4x AI)",
    type: "Gameplay",
    duration: "4:20",
    views: "5.1M views",
    thumbnailGradient: "from-[#ff0000] to-[#800000]"
  },
  {
    id: "6",
    title: "Rockstar Editor 2.0 Speculation Features",
    type: "Fan Content",
    duration: "9:50",
    views: "450K views",
    thumbnailGradient: "from-[#00ff87] to-[#60efff]"
  }
];

export default function MediaHub() {
  const [activeTab, setActiveTab] = useState<MediaType>("All");

  const filteredMedia = mediaItems.filter(
    (item) => activeTab === "All" || item.type === activeTab
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2">
            <span className="text-[#bf00ff]">Media</span> Hub
          </h1>
          <p className="text-gray-400">
            Official trailers, deep-dive analysis, and community creations.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 custom-scrollbar">
          <Filter className="w-5 h-5 text-gray-400 mr-2 shrink-0" />
          {["All", "Official", "Fan Content", "Analysis", "Gameplay"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat as MediaType)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeTab === cat
                  ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                  : "bg-[#10101d] text-gray-400 border border-[#ffffff11] hover:bg-[#1a1a2e] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Official Soundtrack Section */}
      <div className="mb-16">
        <h2 className="text-2xl font-black uppercase tracking-widest text-white mb-6 flex items-center gap-3">
          <Headphones className="w-6 h-6 text-[#ff007f]" /> 
          Official <span className="text-[#ff007f]">Soundtrack</span>
        </h2>
        
        <div className="glass-panel p-6 rounded-2xl border border-[#ffffff11] bg-[#050510] flex flex-col md:flex-row items-center gap-6 shadow-xl">
          {/* Album Art Mockup */}
          <div className="w-24 h-24 shrink-0 rounded-xl bg-gradient-to-br from-[#ff007f] to-[#bf00ff] flex items-center justify-center border border-[#ffffff22] shadow-[0_0_20px_#ff007f55]">
            <Music className="w-10 h-10 text-white opacity-80" />
          </div>

          <div className="flex-grow text-center md:text-left">
            <h3 className="text-xl font-bold text-white uppercase tracking-wider">Love Is A Long Road</h3>
            <p className="text-[#00f0ff] font-semibold text-sm mb-2">Tom Petty</p>
            <p className="text-gray-400 text-xs max-w-lg mb-4">
              Featured in Trailer 1. No audio data is hosted to comply with DMCA. Listen on official streaming platforms.
            </p>
            
            <div className="flex justify-center md:justify-start gap-4">
               <a href="https://open.spotify.com/track/4172f5rY3e6T0L03hXqHqB" target="_blank" rel="noreferrer" className="bg-[#1DB954] hover:bg-[#1ed760] text-black px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2">
                 Spotify
               </a>
               <a href="https://music.apple.com/us/album/love-is-a-long-road/1469578438?i=1469578631" target="_blank" rel="noreferrer" className="bg-[#fc3c44] hover:bg-[#ff4e56] text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2">
                 Apple Music
               </a>
            </div>
          </div>

          {/* Mini Eq visualization */}
          <div className="hidden md:flex items-end gap-1 h-12 px-6 shrink-0 opacity-50">
            <div className="w-2 bg-[#ff007f] h-full animate-pulse blur-[1px]"></div>
            <div className="w-2 bg-[#bf00ff] h-4/5 animate-pulse blur-[1px]" style={{animationDelay: '100ms'}}></div>
            <div className="w-2 bg-[#00f0ff] h-3/5 animate-pulse blur-[1px]" style={{animationDelay: '200ms'}}></div>
            <div className="w-2 bg-[#ff007f] h-full animate-pulse blur-[1px]" style={{animationDelay: '150ms'}}></div>
            <div className="w-2 bg-[#00f0ff] h-2/5 animate-pulse blur-[1px]" style={{animationDelay: '50ms'}}></div>
          </div>
        </div>
      </div>

      {/* Video Grid Header */}
      <h2 className="text-2xl font-black uppercase tracking-widest text-white mb-6 flex items-center gap-3">
        <Film className="w-6 h-6 text-[#00f0ff]" /> 
        Video <span className="text-[#00f0ff]">Archive</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredMedia.map((media) => (
          <div
            key={media.id}
            className="group cursor-pointer flex flex-col gap-3 rounded-xl overflow-hidden"
          >
            {/* Thumbnail Wrapper */}
            <div
              className={`relative w-full aspect-video rounded-xl bg-gradient-to-br ${media.thumbnailGradient} overflow-hidden shadow-lg border border-[#ffffff11] group-hover:border-[#00f0ff] transition-all duration-500`}
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors duration-500"></div>

              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-50 group-hover:scale-100">
                <div className="p-4 rounded-full bg-black/60 backdrop-blur-md shadow-[0_0_30px_#00f0ff] border border-[#00f0ff55]">
                  <Play className="w-8 h-8 text-[#00f0ff] ml-1" />
                </div>
              </div>

              {/* Badges */}
              <div className="absolute top-3 left-3 flex gap-2">
                <span className="bg-black/70 backdrop-blur text-xs font-bold px-2 py-1 rounded text-white border border-[#ffffff22] uppercase tracking-widest">
                  {media.type}
                </span>
              </div>
              
              <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs font-bold px-2 py-1 rounded tabular-nums border border-[#ffffff22]">
                {media.duration}
              </div>
            </div>

            {/* Title & Meta */}
            <div>
              <h3 className="text-lg font-bold text-white group-hover:text-[#00f0ff] transition-colors leading-snug line-clamp-2">
                {media.title}
              </h3>
              <div className="flex items-center text-sm text-gray-400 mt-2 gap-2 font-medium">
                <Film className="w-4 h-4" />
                <span>{media.views}</span>
                <span className="w-1 h-1 bg-gray-600 rounded-full mx-1"></span>
                <span>Rockstar Games</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
