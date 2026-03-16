"use client";

import { Crosshair } from "lucide-react";

export default function InteractiveMap() {
  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-[#030308] relative overflow-hidden">
      
      {/* Top HUD Overlay */}
      <div className="absolute top-0 left-0 w-full p-6 z-20 flex justify-between items-center pointer-events-none">
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tighter text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            Leonida <span className="text-[#00f0ff]">Cartography</span>
          </h1>
          <p className="text-[#00f0ff] text-xs font-bold tracking-widest uppercase flex items-center mt-1 shadow-black drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            <Crosshair className="w-3 h-3 mr-1" /> Community Mapping Project
          </p>
        </div>
      </div>

      {/* Community Map iframe */}
      <div className="flex-grow w-full h-full relative">
        <iframe 
          src="https://map.stateofleonida.net/?lang=en" 
          className="w-full h-full border-0"
          title="State of Leonida Community Map"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}
