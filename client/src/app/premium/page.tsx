import { Shield, Lock, Sparkles, CheckCircle, Flame, Star, Zap, Check, X } from "lucide-react";
import Link from "next/link";

export default function PremiumPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-h-[calc(100vh-4rem)] flex flex-col items-center">
      
      <div className="text-center mb-16 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border-[#ff007f55] mb-6">
          <Sparkles className="w-4 h-4 text-[#ff007f]" />
          <span className="text-sm uppercase tracking-widest text-[#ff007f] font-bold">Uncover the truth</span>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-black uppercase tracking-tighter mb-6 relative">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">Go </span>
          <span className="text-[#ff007f] drop-shadow-[0_0_20px_#ff007f]">Premium</span>
        </h1>
        
        <p className="text-xl text-gray-400">
          Get ahead of the hype. Unlock exclusive early leak alerts, advanced hype analytics, and access to private community channels.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        
        {/* Free Tier */}
        <div className="glass-panel p-8 rounded-3xl border border-[#ffffff11] flex flex-col relative h-full">
          <h3 className="text-2xl font-black uppercase tracking-widest text-white mb-2">Standard</h3>
          <p className="text-gray-400 text-sm mb-6">For the casual fan.</p>
          <div className="mb-8">
            <span className="text-5xl font-black text-white">$0</span>
            <span className="text-gray-500 font-bold tracking-widest uppercase text-sm"> / forever</span>
          </div>
          
          <ul className="space-y-4 mb-8 flex-grow">
            <li className="flex items-center gap-3 text-gray-300 text-sm">
              <CheckCircle className="w-5 h-5 text-gray-500" /> Standard News Feed
            </li>
            <li className="flex items-center gap-3 text-gray-300 text-sm">
              <CheckCircle className="w-5 h-5 text-gray-500" /> Release Countdown
            </li>
            <li className="flex items-center gap-3 text-gray-300 text-sm">
              <CheckCircle className="w-5 h-5 text-gray-500" /> Public Leak Tracking
            </li>
            <li className="flex items-center gap-3 text-gray-500 text-sm opacity-50">
              <X className="w-5 h-5" /> Ad-free experience
            </li>
            <li className="flex items-center gap-3 text-gray-500 text-sm opacity-50">
              <X className="w-5 h-5" /> Early Leak Alerts
            </li>
            <li className="flex items-center gap-3 text-gray-500 text-sm opacity-50">
              <X className="w-5 h-5" /> Advanced Analytics
            </li>
          </ul>
          
          <button className="w-full py-4 rounded-xl font-black uppercase tracking-widest text-sm transition-colors bg-[#ffffff11] text-gray-300 hover:bg-[#ffffff22] border border-[#ffffff11]">
            Current Plan
          </button>
        </div>

        {/* Premium Tier */}
        <div className="glass-panel p-8 rounded-3xl border-2 border-[#ff007f] flex flex-col relative h-full transform transition-transform hover:scale-105 shadow-[0_0_50px_rgba(255,0,127,0.15)] group relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#ff007f55] to-transparent rounded-full blur-[50px] pointer-events-none group-hover:opacity-75 transition-opacity"></div>

          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#ff007f] to-transparent"></div>
          
          <div className="absolute top-4 right-4 bg-[#ff007f22] border border-[#ff007f] px-3 py-1 rounded-full flex items-center gap-1">
            <Zap className="w-3 h-3 text-[#ff007f] fill-[#ff007f]" />
            <span className="text-[10px] font-black uppercase tracking-widest text-[#ff007f]">Most Popular</span>
          </div>

          <h3 className="text-2xl font-black uppercase tracking-widest neon-text-primary mb-2">Pro Insider</h3>
          <p className="text-[#ff007faa] text-sm mb-6 font-semibold">For the ultimate theorist.</p>
          <div className="mb-8">
            <h3 className="text-2xl font-black uppercase text-white mb-2">Pro Insider</h3>
            <p className="text-[#bf00ff] font-bold text-3xl mb-6">$4.99<span className="text-sm text-gray-400 font-normal"> / month</span></p>
            
            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex gap-3 text-sm text-gray-300">
                <Check className="w-5 h-5 text-[#bf00ff] flex-shrink-0" />
                <span><strong className="text-white">Insider Conspiracy Board</strong> (Interactive deep-lore mapping)</span>
              </li>
              <li className="flex gap-3 text-sm text-gray-300">
                <Check className="w-5 h-5 text-[#bf00ff] flex-shrink-0" />
                <span>Real-time SMS & Email push alerts</span>
              </li>
              <li className="flex gap-3 text-sm text-gray-300">
                <Check className="w-5 h-5 text-[#bf00ff] flex-shrink-0" />
                <span>Zero Ads globally</span>
              </li>
              <li className="flex gap-3 text-sm text-gray-300">
                <Check className="w-5 h-5 text-[#bf00ff] flex-shrink-0" />
                <span>Verified "Insider" badge & neon username</span>
              </li>
              <li className="flex gap-3 text-sm text-gray-300">
                <Check className="w-5 h-5 text-[#bf00ff] flex-shrink-0" />
                <span>Private Discord Lounge access</span>
              </li>
            </ul>
          </div>
          
          <button className="w-full py-4 rounded-xl font-black uppercase tracking-widest text-sm transition-all bg-[#ff007f] text-white hover:bg-[#d00068] hover:shadow-[0_0_25px_#ff007f88] relative z-10">
            Upgrade Now
          </button>
        </div>

      </div>

      {/* Testimonial / Trust Badges */}
      <div className="mt-24 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6">Join thousands of insiders who see the news first.</p>
        <div className="flex justify-center -space-x-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="w-12 h-12 rounded-full border-2 border-[#050510] bg-[#1a1a2e] flex items-center justify-center relative z-10 shadow-lg" style={{ zIndex: 10 - i }}>
              <span className="text-xs font-bold text-gray-400">User{i}</span>
            </div>
          ))}
          <div className="w-12 h-12 rounded-full border-2 border-[#050510] bg-[#ff007f22] flex items-center justify-center z-0 relative">
             <span className="text-[10px] font-black text-[#ff007f]">+5k</span>
          </div>
        </div>
      </div>
    </div>
  );
}
