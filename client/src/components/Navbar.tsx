"use client";

import Link from 'next/link';
import { Menu, X, Flame, Bell } from 'lucide-react';
import { useState } from 'react';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'News', path: '/news' },
  { name: 'Leaks', path: '/leaks' },
  { name: 'Characters', path: '/characters' },
  { name: 'Media', path: '/media' },
  { name: 'Map', path: '/map' },
  { name: 'Analytics', path: '/analytics' },
  { name: 'Community', path: '/community' },
  { name: 'Trending', path: '/trending' },
  { name: 'Bingo', path: '/bingo' },
  { name: 'Conspiracy', path: '/conspiracy' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 glass-panel border-b border-[#ffffff11]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <Flame className="text-[#ff007f] h-8 w-8 animate-pulse" />
              <span className="text-2xl font-black italic uppercase tracking-tighter drop-shadow-[0_0_15px_rgba(255,0,127,0.5)] flex items-center whitespace-nowrap">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff007f] to-[#bf00ff] pr-1">GTA 6 </span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#ffffff] pr-1 pb-1">HYPE</span>
              </span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  className="text-gray-300 hover:text-white transition-colors duration-300 px-3 py-2 rounded-md text-sm font-medium uppercase tracking-wider relative group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#00f0ff] opacity-0 group-hover:opacity-100 transition-opacity duration-300 neon-bg-glow-secondary"></span>
                </Link>
              ))}
              
              {/* Notification Dropdown Stub */}
              <div className="relative group inline-block pt-1">
                <button className="text-gray-300 hover:text-white transition-colors relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff007f] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#ff007f]"></span>
                  </span>
                </button>
                <div className="absolute right-0 mt-2 w-64 bg-[#0a0a0a] border border-[#ffffff11] rounded-lg shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-right z-50">
                  <div className="p-3 border-b border-[#ffffff11]">
                    <h4 className="text-white text-sm font-bold uppercase tracking-wider">Notifications</h4>
                  </div>
                  <div className="p-1 max-h-64 overflow-y-auto">
                    <a href="#" className="block p-3 hover:bg-[#1a1a2e] rounded transition-colors text-sm">
                      <span className="text-[#00f0ff] font-semibold">New Leak:</span> 2025 Release Window confirmed?
                      <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                    </a>
                    <a href="#" className="block p-3 hover:bg-[#1a1a2e] rounded transition-colors text-sm">
                      <span className="text-[#bf00ff] font-semibold">Community:</span> Your poll is trending!
                      <p className="text-xs text-gray-500 mt-1">5 hours ago</p>
                    </a>
                  </div>
                </div>
              </div>

              <Link href="/premium" className="bg-[#ff007f] hover:bg-[#d00068] text-white px-4 py-2 rounded-md text-sm font-bold uppercase tracking-wide transition-colors neon-border-primary border shadow-lg ml-4">
                Premium
              </Link>
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-[#1a1a2e] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6 text-[#ff007f]" /> : <Menu className="block h-6 w-6 text-[#00f0ff]" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden glass-panel border-b border-[#ffffff11]">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className="text-gray-300 hover:text-white hover:bg-[#1a1a2e] block px-3 py-2 rounded-md text-base font-medium uppercase tracking-wide"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/premium"
              className="w-full text-center mt-4 block bg-[#ff007f] hover:bg-[#d00068] text-white px-4 py-2 rounded-md text-base font-bold uppercase tracking-wide transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Go Premium
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
