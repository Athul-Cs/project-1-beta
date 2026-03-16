"use client";

import { Lock, Eye, GitMerge, AlertTriangle, ShieldCheck, Link2 } from "lucide-react";
import Link from "next/link";

export default function ConspiracyBoard() {
  const isPremium = true; // Temporarily unlocked for preview

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[80vh] relative">
      
      {/* Header */}
      <div className="text-center mb-12 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-[#ff007f55] mb-4 shadow-xl">
          <Eye className="w-4 h-4 text-[#ff007f] animate-pulse" />
          <span className="text-xs uppercase tracking-widest text-[#ff007f] font-bold">Classified Intelligence</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-white drop-shadow-md">
          Insider <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff007f] to-[#bf00ff]">Conspiracy Board</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Connect the dots. An interactive string-board mapping relationships between characters, leaked organizations, and unverified map locations.
        </p>
      </div>

      {/* The Board UI */}
      <div className="relative w-full h-[800px] glass-panel border border-[#ffffff11] rounded-2xl overflow-hidden bg-[#050510] background-grid-pattern shadow-[0_0_30px_rgba(255,0,127,0.1)]">
        
        {/* Board Background Graphics */}
        <div className="absolute inset-0 opacity-20 pointer-events-none"
             style={{
               backgroundImage: `radial-gradient(circle at 50% 50%, #ff007f22 0%, transparent 60%), linear-gradient(rgba(255, 0, 127, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 0, 127, 0.05) 1px, transparent 1px)`,
               backgroundSize: '100% 100%, 40px 40px, 40px 40px'
             }}>
        </div>

        <div className={`absolute inset-0 p-8`}>
          
          {/* Node 1: Lucia */}
          <div className="absolute top-[20%] left-[10%] flex flex-col items-center group cursor-pointer z-30">
            <div className="w-20 h-20 rounded-full border-[3px] border-[#ff007f] bg-[#10101d] flex items-center justify-center shadow-[0_0_20px_#ff007f55] group-hover:scale-110 group-hover:shadow-[0_0_40px_#ff007f] transition-all duration-300 overflow-hidden transform -rotate-3">
               <img src="/lucia_upload.jpg" alt="Lucia" className="w-full h-full object-cover opacity-90 group-hover:opacity-100" />
            </div>
            <span className="mt-3 bg-red-900/80 px-3 py-1 text-xs uppercase font-black text-white border border-red-500 rounded shadow-md transform rotate-2">LUCIA</span>
            
            <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 w-64 p-4 glass-panel border border-[#ff007f55] rounded-xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-50 pointer-events-none shadow-2xl">
               <h4 className="text-[#ff007f] font-black uppercase text-xs mb-1">Target: Lucia</h4>
               <p className="text-gray-300 text-xs">Primary operative. Suspected ties to Leonida prison escape and recent diner robberies.</p>
            </div>
          </div>

          {/* Node 2: Jason */}
          <div className="absolute top-[18%] left-[45%] flex flex-col items-center group cursor-pointer z-30">
            <div className="w-20 h-20 rounded-full border-[3px] border-[#00f0ff] bg-[#10101d] flex items-center justify-center shadow-[0_0_20px_#00f0ff55] group-hover:scale-110 group-hover:shadow-[0_0_40px_#00f0ff] transition-all duration-300 overflow-hidden transform rotate-3">
               <img src="/jason_upload.jpg" alt="Jason" className="w-full h-full object-cover opacity-90 group-hover:opacity-100" />
            </div>
            <span className="mt-3 bg-blue-900/80 px-3 py-1 text-xs uppercase font-black text-white border border-blue-500 rounded shadow-md transform -rotate-2">JASON</span>

            <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 w-64 p-4 glass-panel border border-[#00f0ff55] rounded-xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-50 pointer-events-none shadow-2xl">
               <h4 className="text-[#00f0ff] font-black uppercase text-xs mb-1">Target: Jason</h4>
               <p className="text-gray-300 text-xs">Accomplice to Lucia. Rumored connections to undercover law enforcement operations.</p>
            </div>
          </div>

          {/* Node 3: Cal Hampton */}
          <div className="absolute top-[40%] right-[20%] flex flex-col items-center group cursor-pointer z-30">
            <div className="w-16 h-16 rounded-sm border-2 border-[#ffff00] bg-[#10101d] flex items-center justify-center shadow-[0_0_15px_#ffff0055] group-hover:scale-110 group-hover:shadow-[0_0_30px_#ffff00] transition-all duration-300 overflow-hidden transform rotate-6 p-1">
               <img src="https://static.wikia.nocookie.net/gtawiki/images/2/2a/CalHampton-GTAVI-Portrait.png/revision/latest/scale-to-width-down/500?cb=20250506151414" alt="Cal" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
            </div>
            <span className="mt-2 bg-[#050510] px-2 py-1 text-[10px] uppercase font-bold text-[#ffff00] border border-[#ffff0055] rounded shadow-md type-sm">Contact: Cal</span>

            <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 w-64 p-4 glass-panel border border-[#ffff0055] rounded-xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-50 pointer-events-none shadow-2xl">
               <h4 className="text-[#ffff00] font-black uppercase text-xs mb-1">Associate: Cal Hampton</h4>
               <p className="text-gray-300 text-xs">Conspiratorial associate. Intercepts Coast Guard communications for smuggling rings.</p>
            </div>
          </div>

          {/* Node 4: Brian Heder */}
          <div className="absolute top-[10%] right-[10%] flex flex-col items-center group cursor-pointer z-30">
            <div className="w-16 h-16 rounded-sm border-2 border-[#9900ff] bg-[#10101d] flex items-center justify-center shadow-[0_0_15px_#9900ff55] group-hover:scale-110 group-hover:shadow-[0_0_30px_#9900ff] transition-all duration-300 overflow-hidden transform -rotate-6 p-1">
               <img src="https://static.wikia.nocookie.net/gtawiki/images/b/b8/BrianHeder-GTAVI-Portrait.png/revision/latest/scale-to-width-down/500?cb=20250506151410" alt="Brian" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" />
            </div>
            <span className="mt-2 bg-[#050510] px-2 py-1 text-[10px] uppercase font-bold text-[#9900ff] border border-[#9900ff55] rounded shadow-md type-sm">Supplier: Brian H.</span>

            <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 w-64 p-4 glass-panel border border-[#9900ff55] rounded-xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-50 pointer-events-none shadow-2xl">
               <h4 className="text-[#9900ff] font-black uppercase text-xs mb-1">Smuggler: Brian Heder</h4>
               <p className="text-gray-300 text-xs">Long-time drug runner in the Leonida keys. Operates out of Brian's Boat Works & Marina.</p>
            </div>
          </div>

          {/* Node 5: Raul Bautista */}
          <div className="absolute bottom-[25%] right-[15%] flex flex-col items-center group cursor-pointer z-30">
            <div className="w-16 h-16 rounded-full border-2 border-[#ff9900] bg-[#10101d] flex items-center justify-center shadow-[0_0_15px_#ff990055] group-hover:scale-110 group-hover:shadow-[0_0_30px_#ff9900] transition-all duration-300 overflow-hidden">
               <img src="https://static.wikia.nocookie.net/gtawiki/images/3/39/RaulBautista-GTAVI-Portrait.png/revision/latest/scale-to-width-down/500?cb=20250506151424" alt="Raul" className="w-full h-full object-cover opacity-80 group-hover:opacity-100" />
            </div>
            <span className="mt-2 bg-orange-900/80 px-2 py-1 text-[10px] uppercase font-bold text-white border border-orange-500 rounded shadow-md">Bank Robber: Raul</span>

            <div className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 w-64 p-4 glass-panel border border-[#ff990055] rounded-xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-50 pointer-events-none shadow-2xl">
               <h4 className="text-[#ff9900] font-black uppercase text-xs mb-1">Subject: Raul Bautista</h4>
               <p className="text-gray-300 text-xs">Charming but reckless bank robber. Always hunting for the next big score in Vice City.</p>
            </div>
          </div>

          {/* Node 6: Boobie Ike & Dre'Quan */}
          <div className="absolute bottom-[20%] left-[25%] flex flex-col items-center group cursor-pointer z-30">
            <div className="flex -space-x-4">
              <div className="w-16 h-16 rounded-full border-2 border-[#00f0ff] bg-[#10101d] flex items-center justify-center z-20 shadow-xl overflow-hidden hover:scale-110 transition-transform">
                 <img src="https://static.wikia.nocookie.net/gtawiki/images/1/16/BoobieIke-GTAVI-Portrait.png/revision/latest/scale-to-width-down/500?cb=20250506151417" alt="Boobie" className="w-full h-full object-cover" />
              </div>
              <div className="w-16 h-16 rounded-full border-2 border-[#bf00ff] bg-[#10101d] flex items-center justify-center z-10 shadow-xl overflow-hidden hover:scale-110 transition-transform">
                 <img src="https://static.wikia.nocookie.net/gtawiki/images/e/e6/DreQuanPriest-GTAVI-Portrait.png/revision/latest/scale-to-width-down/500?cb=20250506151418" alt="DreQuan" className="w-full h-full object-cover" />
              </div>
            </div>
            <span className="mt-2 bg-[#050510] px-2 py-1 text-[10px] uppercase font-bold text-[#00f0ff] border border-[#00f0ff55] rounded shadow-md">Only Raw Records</span>

            <div className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 w-64 p-4 glass-panel border border-[#00f0ff55] rounded-xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-50 pointer-events-none shadow-2xl">
               <h4 className="text-[#00f0ff] font-black uppercase text-xs mb-1">Entity: Only Raw Records</h4>
               <p className="text-gray-300 text-xs">Nightclub owner Boobie Ike and street artist Dre'Quan Priest's joint recording label venture.</p>
            </div>
          </div>

          {/* Node 7: Real Dimez (Bae & Roxy) */}
          <div className="absolute bottom-[45%] left-[10%] flex flex-col items-center group cursor-pointer z-30">
            <div className="flex -space-x-3">
              <div className="w-14 h-14 rounded-full border-2 border-[#ff0099] bg-[#10101d] flex items-center justify-center z-20 overflow-hidden transform -rotate-6">
                 <img src="https://static.wikia.nocookie.net/gtawiki/images/f/f5/BaeLuxe-GTAVI-Portrait.png/revision/latest/scale-to-width-down/500?cb=20250506151420" alt="Bae" className="w-full h-full object-cover" />
              </div>
              <div className="w-14 h-14 rounded-full border-2 border-[#cc00ff] bg-[#10101d] flex items-center justify-center z-10 overflow-hidden transform rotate-6">
                 <img src="https://static.wikia.nocookie.net/gtawiki/images/7/72/Roxy-GTAVI-Portrait.png/revision/latest/scale-to-width-down/500?cb=20250506151422" alt="Roxy" className="w-full h-full object-cover" />
              </div>
            </div>
            <span className="mt-2 bg-[#050510] px-2 py-1 text-[8px] uppercase font-bold text-gray-300 border border-[#ffffff11] rounded shadow-md">Duo: Real Dimez</span>

            <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 w-64 p-4 glass-panel border border-[#ff009955] rounded-xl opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300 z-50 pointer-events-none shadow-2xl">
               <h4 className="text-[#ff0099] font-black uppercase text-xs mb-1">Artists: Real Dimez</h4>
               <p className="text-gray-300 text-xs">Bae-Luxe and Roxy. Former street hustlers turned social media rap stars, newly signed to Dre'Quan.</p>
            </div>
          </div>

          {/* SVG Connection Lines (Strings) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
             {/* Lucia to Jason */}
             <path d="M 12%,23% Q 30%,10% 45%,21%" fill="none" stroke="#ff007f" strokeWidth="3" className="drop-shadow-[0_0_8px_#ff007f]" />
             
             {/* Jason to Cal Hampton */}
             <path d="M 48%,23% Q 65%,25% 78%,43%" fill="none" stroke="#00f0ff" strokeWidth="2" strokeDasharray="5,5" className="drop-shadow-[0_0_5px_#00f0ff]" opacity="0.7" />
             
             {/* Cal Hampton to Brian Heder */}
             <path d="M 80%,40% Q 85%,25% 88%,14%" fill="none" stroke="#ffff00" strokeWidth="3" className="drop-shadow-[0_0_8px_#ffff00]" />
             
             {/* Lucia to Only Raw Records */}
             <path d="M 12%,25% Q 25%,50% 27%,75%" fill="none" stroke="#bf00ff" strokeWidth="2" opacity="0.6" className="drop-shadow-[0_0_5px_#bf00ff]" />
             
             {/* Real Dimez to Only Raw Records */}
             <path d="M 12%,55% Q 18%,65% 26%,78%" fill="none" stroke="#ff0099" strokeWidth="3" className="drop-shadow-[0_0_8px_#ff0099]" />
             
             {/* Jason to Raul Bautista */}
             <path d="M 47%,25% Q 65%,60% 83%,70%" fill="none" stroke="#ff9900" strokeWidth="2" opacity="0.8" className="drop-shadow-[0_0_8px_#ff9900]" />
             
             {/* Cal to Raul Bautista */}
             <path d="M 80%,45% Q 83%,60% 84%,70%" fill="none" stroke="#ffff00" strokeWidth="1" strokeDasharray="10,5" opacity="0.5" />
          </svg>

          {/* Pins at exact coordinate centers */}
          <div className="absolute top-[23%] left-[12%] w-2 h-2 rounded-full bg-red-500 z-40 shadow-[0_0_10px_red] transform -translate-x-1 -translate-y-1"></div>
          <div className="absolute top-[21%] left-[47%] w-2 h-2 rounded-full bg-cyan-500 z-40 shadow-[0_0_10px_cyan] transform -translate-x-1 -translate-y-1"></div>
          <div className="absolute top-[43%] right-[22%] w-2 h-2 rounded-full bg-yellow-500 z-40 shadow-[0_0_10px_yellow] transform -translate-x-1 -translate-y-1"></div>
          <div className="absolute top-[14%] right-[12%] w-2 h-2 rounded-full bg-purple-500 z-40 shadow-[0_0_10px_purple] transform -translate-x-1 -translate-y-1"></div>
          <div className="absolute bottom-[28%] right-[17%] w-2 h-2 rounded-full bg-orange-500 z-40 shadow-[0_0_10px_orange] transform -translate-x-1 -translate-y-1"></div>
          <div className="absolute bottom-[23%] left-[27%] w-2 h-2 rounded-full bg-blue-500 z-40 shadow-[0_0_10px_blue] transform -translate-x-1 -translate-y-1"></div>
          <div className="absolute bottom-[48%] left-[12%] w-2 h-2 rounded-full bg-pink-500 z-40 shadow-[0_0_10px_pink] transform -translate-x-1 -translate-y-1"></div>

        </div>
      </div>
    </div>
  );
}
