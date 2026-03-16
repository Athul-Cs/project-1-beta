"use client";

import { useState } from "react";
import { Grid, Sparkles, Target, Users, Key, AlertCircle, Award } from "lucide-react";
import Link from "next/link";

interface BingoTile {
  id: number;
  text: string;
  isMarked: boolean;
  category: 'feature' | 'rumor' | 'lore' | 'free';
}

const initialTiles: BingoTile[] = [
  { id: 1, text: "Dual Wielding Weapons", isMarked: false, category: 'feature' },
  { id: 2, text: "Cryptocurrency Mini-game", isMarked: false, category: 'feature' },
  { id: 3, text: "Lucia Prison Escape Intro", isMarked: false, category: 'lore' },
  { id: 4, text: "Multiple Vice City Islands", isMarked: false, category: 'rumor' },
  { id: 5, text: "Gator Encounters", isMarked: false, category: 'feature' },

  { id: 6, text: "Dynamic Vehicle Degradation", isMarked: false, category: 'feature' },
  { id: 7, text: "Tommy Vercetti Reference", isMarked: false, category: 'lore' },
  { id: 8, text: "Social Media Timeline UI", isMarked: false, category: 'feature' },
  { id: 9, text: "Working Gyms / Weight System", isMarked: false, category: 'rumor' },
  { id: 10, text: "SpaceX / Elon Musk Parody", isMarked: false, category: 'rumor' },

  { id: 11, text: "Undercover Cop Twist", isMarked: false, category: 'lore' },
  { id: 12, text: "Skateboarding Enabled", isMarked: false, category: 'feature' },
  { id: 13, text: "FREE SPACE (Trailer 2 Drop)", isMarked: true, category: 'free' },
  { id: 14, text: "Cuba Map Expansion", isMarked: false, category: 'rumor' },
  { id: 15, text: "Interactive Motels", isMarked: false, category: 'feature' },

  { id: 16, text: "Surfing Mini-game", isMarked: false, category: 'feature' },
  { id: 17, text: "Gasoline / Fuel System", isMarked: false, category: 'rumor' },
  { id: 18, text: "Heist Planning App", isMarked: false, category: 'feature' },
  { id: 19, text: "Car Trunks as Inventories", isMarked: false, category: 'rumor' },
  { id: 20, text: "Hurricanes / Extreme Weather", isMarked: false, category: 'feature' },

  { id: 21, text: "Functional AI Police Dogs", isMarked: false, category: 'rumor' },
  { id: 22, text: "Disney World Parody Park", isMarked: false, category: 'feature' },
  { id: 23, text: "Crouching & Prone Stances", isMarked: false, category: 'feature' },
  { id: 24, text: "Jason Dies in Story", isMarked: false, category: 'lore' },
  { id: 25, text: "Cartel Submarine Missions", isMarked: false, category: 'rumor' },
];

export default function ViceBingo() {
  const [tiles, setTiles] = useState<BingoTile[]>(initialTiles);
  
  const toggleTile = (id: number) => {
    setTiles(tiles.map(tile => {
      // Free space is permanently marked
      if (tile.category === 'free') return tile;
      return tile.id === id ? { ...tile, isMarked: !tile.isMarked } : tile;
    }));
  };

  const checkBingo = () => {
    // A real implementation would check winning rows here
    return false; // MVP
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 min-h-[80vh] relative">
      
      {/* Header */}
      <div className="text-center mb-12 relative z-10 flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-[#00f0ff55] mb-4 shadow-xl">
          <Grid className="w-4 h-4 text-[#00f0ff]" />
          <span className="text-xs uppercase tracking-widest text-[#00f0ff] font-bold">Community Game</span>
        </div>
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 text-white drop-shadow-md">
          Vice <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#ffff00]">Bingo</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-6">
          Build your ultimate GTA 6 prediction card. Cross off features and rumors as we get closer to release based on trailers, leaks, and official announcements. 
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Bingo Board */}
        <div className="w-full lg:w-2/3">
          <div className="glass-panel p-4 md:p-8 rounded-3xl border border-[#ffffff11] relative shadow-[0_10px_40px_rgba(0,0,0,0.5)] bg-[#050510]">
             
             {/* Gradient glow behind board */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#00f0ff0] rounded-full blur-[100px] pointer-events-none"></div>

             <div className="relative z-10 grid grid-cols-5 gap-2 md:gap-4 aspect-square">
               {tiles.map((tile) => (
                 <button
                   key={tile.id}
                   onClick={() => toggleTile(tile.id)}
                   className={`
                     relative flex items-center justify-center p-2 rounded-xl text-center transition-all duration-300 overflow-hidden group
                     ${tile.isMarked 
                       ? 'bg-gradient-to-br from-[#00f0ff] to-[#0099ff] border-[#ffffff] shadow-[0_0_15px_#00f0ff55] scale-95' 
                       : 'bg-[#10101d] border border-[#ffffff11] hover:border-[#00f0ff55] hover:bg-[#1a1a2e]'
                     }
                   `}
                 >
                   {/* Marked cross animation overlay */}
                   {tile.isMarked && tile.category !== 'free' && (
                     <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                       <div className="w-full h-1 bg-black rotate-45 absolute rounded-full"></div>
                       <div className="w-full h-1 bg-black -rotate-45 absolute rounded-full"></div>
                     </div>
                   )}

                   {tile.category === 'free' && (
                     <div className="absolute inset-0 bg-gradient-to-r from-[#ff007f] to-[#bf00ff] animate-pulse opacity-50"></div>
                   )}
                   
                   <span className={`
                     text-[8px] md:text-[11px] lg:text-xs font-bold uppercase tracking-wider relative z-10 leading-snug
                     ${tile.isMarked ? 'text-black' : 'text-gray-300 group-hover:text-white'}
                   `}>
                     {tile.text}
                   </span>
                 </button>
               ))}
             </div>

          </div>
        </div>

        {/* Info & Rewards */}
        <div className="w-full lg:w-1/3 space-y-6">
           <div className="glass-panel p-6 rounded-2xl border border-[#ffffff11] bg-[#10101d]">
             <h3 className="text-lg font-black uppercase tracking-widest text-white mb-4 flex items-center gap-2">
               <Award className="w-5 h-5 text-[#ffff00]" /> How to Play
             </h3>
             <ul className="space-y-4 text-sm text-gray-400">
               <li className="flex gap-3">
                 <span className="text-[#00f0ff] font-bold">1.</span>
                 Select the features you genuinely believe will make the final game.
               </li>
               <li className="flex gap-3">
                 <span className="text-[#00f0ff] font-bold">2.</span>
                 When Rockstar drops a new trailer or Tweet, "X" off the confirmed items.
               </li>
               <li className="flex gap-3">
                 <span className="text-[#00f0ff] font-bold">3.</span>
                 Get 5 in a row horizontally, vertically, or diagonally.
               </li>
             </ul>
           </div>

           <div className="glass-panel p-6 rounded-2xl border border-[#ffffff11] bg-gradient-to-br from-[#00f0ff22] to-transparent border-[#00f0ff55]">
             <h3 className="text-xl font-black uppercase tracking-widest text-white mb-2">Compete & Win</h3>
             <p className="text-gray-400 text-sm mb-4">Lock in your Bingo Card and share it with the community. Pro Insiders are eligible for real-world merch if their locked card gets a Bingo.</p>
             <Link href="/premium" className="block text-center w-full px-4 py-3 bg-[#00f0ff] hover:bg-[#00c0cc] text-black uppercase tracking-widest font-black text-xs rounded-xl shadow-[0_0_15px_#00f0ff55] transition-colors">
               Lock Official Card
             </Link>
           </div>
        </div>

      </div>
    </div>
  );
}
