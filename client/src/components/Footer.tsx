import Link from 'next/link';
import { Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full glass-panel border-t border-[#ffffff11] py-8 text-center mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-left">
            <h3 className="text-2xl font-black italic uppercase tracking-tighter drop-shadow-[0_0_15px_rgba(255,0,127,0.5)] mb-2 flex items-center gap-1 justify-center md:justify-start whitespace-nowrap">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff007f] to-[#bf00ff] pr-1">GTA 6 </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#ffffff] pr-1 pb-1">HYPE</span>
            </h3>
            <p className="text-sm text-gray-400">
              The ultimate hub for GTA 6 leaks, news, and hype coverage. Not affiliated with Rockstar Games.
            </p>
          </div>
          
          <div className="flex gap-4">
            <a href="https://instagram.com/the_vice_verse" target="_blank" rel="noopener noreferrer" className="p-2 bg-[#10101d] rounded-full hover:bg-[#1a1a2e] border border-[#ffffff11] transition-colors relative group">
              <Instagram className="w-5 h-5 text-[#bf00ff]" />
              <div className="absolute inset-0 rounded-full group-hover:shadow-[0_0_15px_#bf00ff55] transition-shadow"></div>
            </a>
            <a href="#" className="p-2 bg-[#10101d] rounded-full hover:bg-[#1a1a2e] border border-[#ffffff11] transition-colors relative group">
              <Youtube className="w-5 h-5 text-[#ff0000]" />
              <div className="absolute inset-0 rounded-full group-hover:shadow-[0_0_15px_#ff000055] transition-shadow"></div>
            </a>
            {/* Using text for Discord icon because Lucide doesn't have an exact discord one grouped easily sometimes, but wait, Lucide has it now? Wait we'll use a generic MessageCircle or skip */}
          </div>
        </div>
        
        <div className="border-t border-[#ffffff11] mt-8 pt-8 flex flex-col md:flex-row justify-between text-xs text-gray-500 gap-4">
          <p>&copy; {new Date().getFullYear()} GTA 6 Hype Tracker. All rights reserved.</p>
          <div className="flex gap-4">
             <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
             <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
