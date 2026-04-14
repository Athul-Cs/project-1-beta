"use client";

import { Flame, TrendingUp, Search, MessagesSquare, Users } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend, Cell } from 'recharts';

const hypeData = [
  { name: 'Jan', search: 4000, mentions: 2400, hype: 2400 },
  { name: 'Feb', search: 3000, mentions: 1398, hype: 2210 },
  { name: 'Mar', search: 2000, mentions: 9800, hype: 2290 },
  { name: 'Apr', search: 2780, mentions: 3908, hype: 2000 },
  { name: 'May', search: 1890, mentions: 4800, hype: 2181 },
  { name: 'Jun', search: 2390, mentions: 3800, hype: 2500 },
  { name: 'Jul', search: 3490, mentions: 4300, hype: 3100 },
  { name: 'Aug', search: 4000, mentions: 2400, hype: 3400 },
  { name: 'Sep', search: 5000, mentions: 4300, hype: 4200 },
  { name: 'Oct', search: 6000, mentions: 5400, hype: 5000 },
  { name: 'Nov', search: 9000, mentions: 9800, hype: 8000 },
  { name: 'Dec', search: 12000, mentions: 11000, hype: 10000 },
];

const platformData = [
  { name: 'Reddit', volume: 8500 },
  { name: 'Twitter / X', volume: 12400 },
  { name: 'YouTube', volume: 15300 },
  { name: 'TikTok', volume: 9200 },
  { name: 'Forums', volume: 3100 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-panel p-4 rounded-xl border border-[#ffffff22] shadow-[0_0_20px_rgba(0,0,0,0.5)]">
        <p className="font-bold text-white mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm flex items-center gap-2" style={{ color: entry.color }}>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></span>
            {entry.name}: <span className="font-mono font-bold">{entry.value.toLocaleString()}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-[#bf00ff55] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#bf00ff] animate-pulse"></span>
            <span className="text-xs uppercase tracking-widest text-[#bf00ff] font-semibold">Live Metrics</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2">
             <span className="text-[#bf00ff]">Hype</span> Analytics
          </h1>
          <p className="text-gray-400">
            Real-time tracking of search volume, social mentions, and overall hype score.
          </p>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        
        <div className="glass-panel p-6 rounded-2xl border border-[#ffffff11] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Flame className="w-16 h-16 text-[#ff007f]" />
          </div>
          <h3 className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
            <Flame className="w-4 h-4 text-[#ff007f]" /> Global Hype Score
          </h3>
          <p className="text-4xl text-white font-black tabular-nums tracking-tighter">94.2<span className="text-lg text-gray-500 font-bold">/100</span></p>
          <div className="mt-4 flex items-center gap-1 text-[#00ff7f] text-sm font-bold">
            <TrendingUp className="w-4 h-4" /> +2.4% this week
          </div>
        </div>
        
        <div className="glass-panel p-6 rounded-2xl border border-[#ffffff11] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Search className="w-16 h-16 text-[#00f0ff]" />
          </div>
          <h3 className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
            <Search className="w-4 h-4 text-[#00f0ff]" /> Search Volume
          </h3>
          <p className="text-4xl text-white font-black tabular-nums tracking-tighter">12.5<span className="text-lg text-gray-500 font-bold">M</span></p>
          <div className="mt-4 flex items-center gap-1 text-[#00ff7f] text-sm font-bold">
            <TrendingUp className="w-4 h-4" /> +15% this month
          </div>
        </div>
        
        <div className="glass-panel p-6 rounded-2xl border border-[#ffffff11] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <MessagesSquare className="w-16 h-16 text-[#bf00ff]" />
          </div>
          <h3 className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
            <MessagesSquare className="w-4 h-4 text-[#bf00ff]" /> Social Mentions
          </h3>
          <p className="text-4xl text-white font-black tabular-nums tracking-tighter">4.2<span className="text-lg text-gray-500 font-bold">M</span></p>
          <div className="mt-4 flex items-center gap-1 text-[#00ff7f] text-sm font-bold">
            <TrendingUp className="w-4 h-4" /> +5.2% this week
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-[#ffffff11] relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Users className="w-16 h-16 text-[#ffff00]" />
          </div>
          <h3 className="text-gray-400 text-sm font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
            <Users className="w-4 h-4 text-[#ffff00]" /> Community Growth
          </h3>
          <p className="text-4xl text-white font-black tabular-nums tracking-tighter">89<span className="text-lg text-gray-500 font-bold">K</span></p>
          <div className="mt-4 flex items-center gap-1 text-[#00ff7f] text-sm font-bold">
            <TrendingUp className="w-4 h-4" /> +12% this month
          </div>
        </div>

      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Hype Trend Area Chart */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-[#ffffff11]">
          <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-6 flex items-center gap-2">
            <TrendingUp className="text-[#00f0ff] w-5 h-5" /> 12-Month Hype Trend
          </h3>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={hypeData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorHype" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff007f" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ff007f" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSearch" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff11" vertical={false} />
                <XAxis dataKey="name" stroke="#666" tick={{ fill: '#888', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis stroke="#666" tick={{ fill: '#888', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Area type="monotone" dataKey="hype" name="Overall Hype" stroke="#ff007f" strokeWidth={3} fillOpacity={1} fill="url(#colorHype)" />
                <Area type="monotone" dataKey="search" name="Search Volume" stroke="#00f0ff" strokeWidth={2} fillOpacity={1} fill="url(#colorSearch)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Platform Breakdown Bar Chart */}
        <div className="glass-panel p-6 rounded-2xl border border-[#ffffff11]">
          <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-6 flex items-center gap-2">
            <MessagesSquare className="text-[#bf00ff] w-5 h-5" /> Platform Volume
          </h3>
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={platformData} layout="vertical" margin={{ top: 0, right: 0, left: 30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff11" horizontal={true} vertical={false} />
                <XAxis type="number" stroke="#666" tick={{ fill: '#888', fontSize: 12 }} axisLine={false} tickLine={false} hide />
                <YAxis dataKey="name" type="category" stroke="#fff" tick={{ fill: '#bbb', fontSize: 12, fontWeight: 'bold' }} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#ffffff0a' }}
                  content={<CustomTooltip />}
                />
                <Bar dataKey="volume" name="Discussions (K)" fill="#bf00ff" radius={[0, 4, 4, 0]}>
                  {
                    platformData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 2 ? '#ff0000' : index === 1 ? '#00f0ff' : index === 0 ? '#ff4500' : '#bf00ff'} />
                    ))
                  }
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
