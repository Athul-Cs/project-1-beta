"use client";

import { useState } from "react";
import { User, ShieldAlert, Sparkles, X, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CharacterData {
  id: string;
  name: string;
  role: string;
  description: string;
  actor: string;
  confirmed: boolean;
  speculation: string;
  gradient: string;
  imagePath?: string;
}

const characters: CharacterData[] = [
  {
    id: "lucia",
    name: "Lucia",
    role: "Primary Protagonist",
    description: "The first female protagonist in the 3D/HD era. Central to a Bonnie and Clyde inspired storyline. Seen extensively in Trailer 1 navigating prison, motels, and robbing a diner alongside Jason.",
    actor: "Manni L. Perez (Rumored)",
    confirmed: true,
    speculation: "Fans theorize the game's story will be told from two different timelines, potentially tracking her release from the Leonida corrections system and her reunion with Jason.",
    gradient: "from-[#ff007f] to-[#bf00ff]",
    imagePath: "/lucia_upload.jpg"
  },
  {
    id: "jason",
    name: "Jason",
    role: "Secondary Protagonist",
    description: "Lucia's partner-in-crime. The dynamic between them hints at a Bonnie & Clyde narrative structure. Leaks suggest a more grounded, survivalist background.",
    speculation: "Rumored to have past ties to undercover law enforcement based on datamined badge animations.",
    imagePath: "/jason_upload.jpg",
    actor: "Gregory Connors (Rumored)",
    confirmed: true,
    gradient: "from-[#00f0ff] to-[#0055ff]",
  },
  {
    id: "dre_quan",
    name: "Dre'Quan Priest",
    role: "Secondary Character",
    description: "A small-time recording artist and business partner of Boobie Ike, establishing record deals for Only Raw Records. A former street dealer, his eventual goal is to take on the larger Vice City music scene.",
    actor: "Unknown",
    confirmed: true,
    speculation: "Responsible for signing music duo Real Dimez to Only Raw Records.",
    gradient: "from-[#bf00ff] to-[#4a00e0]",
    imagePath: "https://static.wikia.nocookie.net/gtawiki/images/e/e6/DreQuanPriest-GTAVI-Portrait.png/revision/latest/scale-to-width-down/500?cb=20250506151418"
  },
  {
    id: "cal",
    name: "Cal Hampton",
    role: "Associate to Jason",
    description: "A friend of Jason and associate for Brian Heder. Cal is described as paranoid and conspiratorial; worrying about flying formations of birds.",
    actor: "Bobby Moynihan (Rumored)",
    confirmed: true,
    speculation: "His pastimes include spying on communications from the Coast Guard and believing theories on the Internet.",
    gradient: "from-[#ffff00] to-[#ff7f00]",
    imagePath: "https://static.wikia.nocookie.net/gtawiki/images/2/2a/CalHampton-GTAVI-Portrait.png/revision/latest/scale-to-width-down/500?cb=20250506151414"
  },
  {
    id: "boobie",
    name: "Boobie Ike",
    role: "Secondary Character",
    description: "A real estate mogul, club owner, and music producer who owns and operates the Jack of Hearts strip club.",
    actor: "Unknown",
    confirmed: true,
    speculation: "A former street hustler whose current passion is pushing for a hit recording deal for his recording studio, Only Raw Records.",
    gradient: "from-[#00f0ff] to-[#0055ff]",
    imagePath: "https://static.wikia.nocookie.net/gtawiki/images/1/16/BoobieIke-GTAVI-Portrait.png/revision/latest/scale-to-width-down/500?cb=20250506151417"
  },
  {
    id: "bae_luxe",
    name: "Bae-Luxe",
    role: "Secondary Character",
    description: "One half of the rap duo Real Dimez, alongside Roxy. The two girls have been friends since high school.",
    actor: "Unknown",
    confirmed: true,
    speculation: "Originally performed shakedowns on local drug dealers before breaking into the music scene together using social media.",
    gradient: "from-[#ff0099] to-[#9900ff]",
    imagePath: "https://static.wikia.nocookie.net/gtawiki/images/f/f5/BaeLuxe-GTAVI-Portrait.png/revision/latest/scale-to-width-down/500?cb=20250506151420"
  },
  {
    id: "roxy",
    name: "Roxy",
    role: "Secondary Character",
    description: "The other half of the Real Dimez rap duo. After a hit single with local rapper DWNPLY five years ago, the pair were more popular than ever.",
    actor: "Unknown",
    confirmed: true,
    speculation: "After some trouble befalls them, they've signed on with Only Raw Records thanks to Dre'Quan Priest.",
    gradient: "from-[#cc00ff] to-[#ff00cc]",
    imagePath: "https://static.wikia.nocookie.net/gtawiki/images/7/72/Roxy-GTAVI-Portrait.png/revision/latest/scale-to-width-down/500?cb=20250506151422"
  },
  {
    id: "raul_bautista",
    name: "Raul Bautista",
    role: "Secondary Character",
    description: "A long-time bank robber operating in Vice City. Known for both his charm and his recklessness.",
    actor: "Unknown",
    confirmed: true,
    speculation: "Raul is always on the hunt for the next big score, as well as searching for new talent to help him do so.",
    gradient: "from-[#ff9900] to-[#aa3300]",
    imagePath: "https://static.wikia.nocookie.net/gtawiki/images/3/39/RaulBautista-GTAVI-Portrait.png/revision/latest/scale-to-width-down/500?cb=20250506151424"
  },
  {
    id: "brian_heder",
    name: "Brian Heder",
    role: "Secondary Character",
    description: "A long-time drug runner operating in the Leonida Keys. Doing business out of his boat yard, Brian no longer interacts directly with clients.",
    actor: "Unknown",
    confirmed: true,
    speculation: "Currently on his third wife, Lori.",
    gradient: "from-[#9900ff] to-[#330055]",
    imagePath: "https://static.wikia.nocookie.net/gtawiki/images/b/b8/BrianHeder-GTAVI-Portrait.png/revision/latest/scale-to-width-down/500?cb=20250506151410"
  }
];

export default function CharactersPage() {
  const [selectedChar, setSelectedChar] = useState<CharacterData | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative min-h-[80vh]">
      
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">
          <span className="text-white">Character</span> <span className="neon-text-secondary">Database</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Every confirmed protagonist, leaked antagonist, and theorized side character in the Leonida universe.
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {characters.map((char) => (
          <div 
            key={char.id}
            onClick={() => setSelectedChar(char)}
            className="group cursor-pointer glass-panel rounded-2xl overflow-hidden border transition-all duration-500 hover:-translate-y-2 relative flex flex-col h-[460px]"
            style={{ borderColor: char.confirmed ? '#00f0ff55' : '#ff007f55' }}
          >
            {/* Visual Header */}
            <div className={`h-[40%] w-full bg-gradient-to-br ${char.gradient} opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>
            
            {/* Outline Image Placeholder / Avatar */}
            <div className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-[40%]">
              <div className={`w-40 h-40 md:w-44 md:h-44 rounded-full border-4 flex items-center justify-center bg-[#050510] relative z-10 transition-transform duration-500 group-hover:scale-110 shadow-xl overflow-hidden`}
                   style={{ borderColor: char.confirmed ? '#00f0ff' : '#ff007f', boxShadow: `0 0 20px ${char.confirmed ? '#00f0ff55' : '#ff007f55'}` }}>
                {char.imagePath ? (
                  <img src={char.imagePath} alt={char.name} className="absolute inset-0 w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity" />
                ) : (
                  <User className={`w-12 h-12 ${char.confirmed ? 'text-[#00f0ff]' : 'text-[#ff007f]'}`} />
                )}
              </div>
            </div>
            
            <div className="mt-auto p-6 text-center bg-gradient-to-t from-[#050510] to-transparent pt-12">
              <h3 className="text-2xl font-black uppercase tracking-wider text-white group-hover:text-white transition-colors">
                {char.name}
              </h3>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1 mb-3">{char.role}</p>
              <div className="flex justify-center items-center">
                {char.confirmed ? (
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase font-black tracking-widest bg-[#00f0ff22] text-[#00f0ff] px-2 py-0.5 rounded border border-[#00f0ff55]">
                    <Sparkles className="w-3 h-3" /> Confirmed
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] uppercase font-black tracking-widest bg-[#ff007f22] text-[#ff007f] px-2 py-0.5 rounded border border-[#ff007f55]">
                    <ShieldAlert className="w-3 h-3" /> Rumored
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Overlay */}
      {selectedChar && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedChar(null)}></div>
          
          <div className="relative w-full max-w-3xl glass-panel bg-[#050510] border rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)] animate-fade-in-up"
               style={{ borderColor: selectedChar.confirmed ? '#00f0ff' : '#ff007f' }}>
            
            <button 
              onClick={() => setSelectedChar(null)}
              className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-[#ff007f] rounded-full text-white transition-colors z-20"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex flex-col md:flex-row h-full">
              {/* Left Side: Avatar Panel */}
              <div className={`w-full md:w-2/5 p-8 flex flex-col items-center justify-center relative`}>
                <div className={`absolute inset-0 bg-gradient-to-br ${selectedChar.gradient} opacity-20`}></div>
                
                <div className="relative z-10 w-48 h-48 rounded-full border-4 flex items-center justify-center bg-[#10101d] shadow-2xl mb-6 overflow-hidden"
                     style={{ borderColor: selectedChar.confirmed ? '#00f0ff' : '#ff007f' }}>
                  {selectedChar.imagePath ? (
                    <img src={selectedChar.imagePath} alt={selectedChar.name} className="absolute inset-0 w-full h-full object-cover" />
                  ) : (
                    <User className={`w-20 h-20 ${selectedChar.confirmed ? 'text-[#00f0ff]' : 'text-[#ff007f]'}`} />
                  )}
                </div>
                
                <h2 className="text-4xl font-black uppercase tracking-tighter text-white relative z-10">{selectedChar.name}</h2>
                <p className="text-sm uppercase tracking-widest text-[#00f0ff] font-bold mt-1 relative z-10 text-center">{selectedChar.role}</p>
                
                <div className="mt-4 relative z-10">
                  {selectedChar.confirmed ? (
                    <span className="inline-flex items-center gap-1 text-xs uppercase font-black tracking-widest bg-[#00f0ff22] text-[#00f0ff] px-3 py-1 rounded border border-[#00f0ff55]">
                      <Sparkles className="w-4 h-4" /> Rockstar Confirmed
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs uppercase font-black tracking-widest bg-[#ff007f22] text-[#ff007f] px-3 py-1 rounded border border-[#ff007f55]">
                      <ShieldAlert className="w-4 h-4" /> Unverified Leak
                    </span>
                  )}
                </div>
              </div>

              {/* Right Side: Details Panel */}
              <div className="w-full md:w-3/5 p-8 bg-[#10101d] relative z-10 border-l border-[#ffffff11] flex flex-col justify-center">
                
                <div className="mb-6">
                  <h4 className="text-xs uppercase font-bold tracking-widest text-gray-500 mb-2 flex items-center">
                    <ChevronRight className="w-3 h-3 mr-1 text-[#ff007f]" /> Background Overview
                  </h4>
                  <p className="text-gray-300 leading-relaxed text-sm">{selectedChar.description}</p>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-xs uppercase font-bold tracking-widest text-gray-500 mb-2 flex items-center">
                    <ChevronRight className="w-3 h-3 mr-1 text-[#00f0ff]" /> Voice / Actor
                  </h4>
                  <p className="text-white font-medium text-sm">{selectedChar.actor}</p>
                </div>
                
                <div>
                  <h4 className="text-xs uppercase font-bold tracking-widest text-gray-500 mb-2 flex items-center">
                    <ChevronRight className="w-3 h-3 mr-1 text-[#bf00ff]" /> Community Speculation
                  </h4>
                  <div className="bg-[#050510] border border-[#bf00ff33] rounded-lg p-4">
                    <p className="text-gray-400 italic text-sm">"{selectedChar.speculation}"</p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
