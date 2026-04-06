"use client";

import { useState, useEffect } from "react";
import { AlertTriangle, CheckCircle, HelpCircle, XCircle, Search } from "lucide-react";

interface LeakItem {
  id: string;
  title: string;
  date: string;
  source: string;
  description: string;
  confidenceLevel: string;
}

const mockLeaks: LeakItem[] = [
  {
    id: "1",
    title: "Massive Footage Leak (90 Videos)",
    date: "September 2022",
    source: "GTAForums - 'teapotuberhacker'",
    description: "An unprecedented leak displaying early alpha footage, confirming protagonist names (Jason and Lucia) and the Vice City setting.",
    confidence: "Confirmed"
  },
  {
    id: "2",
    title: "Trailer 1 Reveal",
    date: "December 2023",
    source: "Rockstar Official",
    description: "Official trailer dropping early due to a Twitter leak, confirming Leonida state, social media mechanics, and modern Vice City.",
    confidence: "Confirmed"
  },
  {
    id: "3",
    title: "Project Americas Document",
    date: "July 2021",
    source: "Anonymous Pastebin",
    description: "Early rumors claiming the game would span North and South America with a shifting timeline. Elements were true, but scale was exaggerated.",
    confidence: "Fake"
  },
  {
    id: "4",
    title: "Lucia's Voice Actor Revealed",
    date: "February 2024",
    source: "IMDb / Portfolio Discovery",
    description: "Fans cross-referenced the voice from Trailer 1 with various actresses, pointing strongly toward a specific rising talent.",
    confidence: "Likely"
  },
  {
    id: "5",
    title: "Crypto Integration Rumor",
    date: "May 2023",
    source: "CryptoGaming News",
    description: "Rumors surfaced that GTA 6 would feature a play-to-earn cryptocurrency. Strongly denied by industry insiders.",
    confidence: "Fake"
  },
  {
    id: "6",
    title: "Spring 2025 Internal Delay",
    date: "March 2024",
    source: "Kotaku",
    description: "Report stating production is falling behind, potentially pushing the release window into late 2025 or even 2026.",
    confidence: "Likely"
  }
];

export default function LeaksTracker() {
  const [leaks, setLeaks] = useState<LeakItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/api/leaks")
      .then((res) => res.json())
      .then((data) => setLeaks(data))
      .catch(console.error);

    const eventSource = new EventSource("http://localhost:3001/api/leaks/stream");
    
    eventSource.onmessage = (event) => {
      const newLeak = JSON.parse(event.data);
      setLeaks((prev) => [newLeak, ...prev]);
    };

    return () => eventSource.close();
  }, []);

  const filteredLeaks = leaks.filter((leak) =>
    leak.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    leak.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    leak.source.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getConfidenceStyle = (confidence: string) => {
    switch(confidence) {
      case "Confirmed":
        return "bg-[#00ff7f22] text-[#00ff7f] border-[#00ff7f55] shadow-[0_0_10px_#00ff7f33]";
      case "Likely":
        return "bg-[#00f0ff22] text-[#00f0ff] border-[#00f0ff55] shadow-[0_0_10px_#00f0ff33]";
      case "Unverified":
        return "bg-[#ffff0022] text-[#ffff00] border-[#ffff0055] shadow-[0_0_10px_#ffff0033]";
      case "Fake":
        return "bg-[#ff000022] text-[#ff0000] border-[#ff000055] shadow-[0_0_10px_#ff000033]";
      default:
        return "bg-gray-800 text-white";
    }
  };

  const getConfidenceIcon = (confidence: string) => {
    switch(confidence) {
      case "Confirmed": return <CheckCircle className="w-4 h-4" />;
      case "Likely": return <CheckCircle className="w-4 h-4 opacity-75" />;
      case "Unverified": return <HelpCircle className="w-4 h-4" />;
      case "Fake": return <XCircle className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4"><span className="text-[#ff007f]">Leak</span> Tracker</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">Explore the history of rumors, massive leaks, and official confirmations. From 'Project Americas' to the latest rumblings.</p>
        
        <div className="mt-8 relative max-w-md mx-auto">
          <input 
            type="text" 
            placeholder="Search leak history..." 
            className="w-full bg-[#10101d] border border-[#ffffff22] focus:border-[#ff007f] rounded-full px-6 py-3 text-white outline-none transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
        </div>
      </div>

      <div className="relative border-l border-[#ffffff22] ml-4 md:mx-auto md:w-full md:max-w-4xl pt-4">
        {filteredLeaks.map((leak, index) => (
          <div key={leak.id} className="mb-12 relative flex items-center w-full justify-between">
            {/* Timeline dot */}
            <div className="absolute -left-[5px] md:left-1/2 md:-translate-x-1/2 md:top-1/2 md:-translate-y-1/2 w-2.5 h-2.5 bg-[#ff007f] shadow-[0_0_10px_#ff007f] rounded-full z-10"></div>
            
            {/* Content Container (Alternating left/right on desktop) */}
            <div className={`w-full pl-8 md:pl-0 md:w-5/12 flex flex-col ${index % 2 === 0 ? 'md:items-end md:text-right' : 'md:items-start md:text-left md:ml-auto'}`}>
              
              <div className="glass-panel p-6 rounded-xl border border-[#ffffff11] relative group hover:border-[#ff007f55] transition-colors w-full">
                 <div className="absolute -inset-0.5 bg-gradient-to-r from-[#ff007f] to-[#bf00ff] rounded-xl opacity-0 group-hover:opacity-20 blur transition-opacity duration-500"></div>
                 
                 <div className="relative">
                   <div className={`flex flex-col ${index % 2 === 0 ? 'md:items-end' : 'md:items-start'} mb-2`}>
                     <span className="text-[#bf00ff] text-xs font-bold uppercase tracking-wider mb-1">{leak.date}</span>
                     <h3 className="text-xl font-bold text-white mb-2">{leak.title}</h3>
                     
                     <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-bold uppercase tracking-widest border ${getConfidenceStyle(leak.confidenceLevel)} mb-4`}>
                       {getConfidenceIcon(leak.confidenceLevel)}
                       {leak.confidenceLevel}
                     </div>
                   </div>
                   
                   <p className="text-gray-400 text-sm mb-4">{leak.description}</p>
                   
                   <p className="text-xs text-gray-500 flex items-center gap-1 mt-auto font-medium">
                     <span className="uppercase uppercase tracking-wider font-semibold">Source:</span> {leak.source}
                   </p>
                 </div>
              </div>
              
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
