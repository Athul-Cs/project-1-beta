"use client";

import { useState } from "react";
import { MessageSquare, ThumbsUp, ThumbsDown, User, Users, Send, TrendingUp, HelpCircle } from "lucide-react";

interface Poll {
  id: string;
  question: string;
  options: { id: string; text: string; votes: number }[];
  totalVotes: number;
}

const activePolls: Poll[] = [
  {
    id: "p1",
    question: "Will the map be larger than GTA V's San Andreas?",
    options: [
      { id: "o1", text: "Yes, significantly larger (2x+)", votes: 6500 },
      { id: "o2", text: "Yes, slightly larger", votes: 2100 },
      { id: "o3", text: "Roughly the same size, but denser", votes: 1200 },
      { id: "o4", text: "Smaller but far more detailed", votes: 450 }
    ],
    totalVotes: 10250
  },
  {
    id: "p2",
    question: "Which feature are you most excited for?",
    options: [
      { id: "o1", text: "Advanced AI / Police Systems", votes: 4200 },
      { id: "o2", text: "Enterable Buildings", votes: 5300 },
      { id: "o3", text: "Weapon Customization", votes: 1800 },
      { id: "o4", text: "Two Protagonists Story", votes: 3100 }
    ],
    totalVotes: 14400
  }
];

const mockDiscussions = [
  {
    id: "d1",
    user: "ViceSniper99",
    avatarColor: "bg-[#ff007f]",
    content: "Has anyone analyzed the flight path of that plane from the first shot of the trailer? It perfectly matches a route from real-world Miami to the keys.",
    time: "2h ago",
    likes: 342,
    replies: 45
  },
  {
    id: "d2",
    user: "LeonidaNative",
    avatarColor: "bg-[#00f0ff]",
    content: "I genuinely think Jason is an undercover cop or federal agent. Notice how he holds his weapon in the robbery compared to Lucia?",
    time: "4h ago",
    likes: 890,
    replies: 122
  },
  {
    id: "d3",
    user: "HypeTrain2025",
    avatarColor: "bg-[#bf00ff]",
    content: "Rockstar just updated their 'Coming Soon' tab on the Newswire. It's happening guys. Trailer 2 before May.",
    time: "5h ago",
    likes: 1200,
    replies: 310
  }
];

export default function CommunityPage() {
  const [votedPolls, setVotedPolls] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"polls" | "discussions">("polls");

  const handleVote = (pollId: string, optionId: string) => {
    if (!votedPolls.includes(pollId)) {
      setVotedPolls([...votedPolls, pollId]);
      // In a real app, send vote to API
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-2">
            <span className="text-[#ffff00]">Community</span> Hub
          </h1>
          <p className="text-gray-400">
            Vote on rumors, discuss theories, and shape the hype.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex bg-[#10101d] rounded-lg p-1 border border-[#ffffff11]">
          <button
            onClick={() => setActiveTab("polls")}
            className={`flex items-center gap-2 px-6 py-2 rounded-md font-bold uppercase tracking-wider text-sm transition-all ${
              activeTab === "polls" ? "bg-white text-black shadow-md" : "text-gray-400 hover:text-white"
            }`}
          >
            <HelpCircle className="w-4 h-4" /> Voting & Polls
          </button>
          <button
            onClick={() => setActiveTab("discussions")}
            className={`flex items-center gap-2 px-6 py-2 rounded-md font-bold uppercase tracking-wider text-sm transition-all ${
              activeTab === "discussions" ? "bg-white text-black shadow-md" : "text-gray-400 hover:text-white"
            }`}
          >
            <MessageSquare className="w-4 h-4" /> Discussions
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-8">
          
          {activeTab === "polls" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold uppercase tracking-wider text-white mb-6 flex items-center gap-2">
                <TrendingUp className="text-[#00f0ff] w-6 h-6" /> Trending Polls
              </h2>
              
              {activePolls.map(poll => {
                const isVoted = votedPolls.includes(poll.id);
                
                return (
                  <div key={poll.id} className="glass-panel p-6 rounded-2xl border border-[#ffffff11] relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-[#00f0ff] opacity-50 group-hover:opacity-100 transition-opacity"></div>
                    <h3 className="text-xl font-bold text-white mb-4">{poll.question}</h3>
                    
                    <div className="space-y-3">
                      {poll.options.map(option => {
                        const percentage = ((option.votes / poll.totalVotes) * 100).toFixed(1);
                        
                        return (
                          <button 
                            key={option.id}
                            onClick={() => handleVote(poll.id, option.id)}
                            disabled={isVoted}
                            className={`w-full relative text-left p-3 rounded-lg border transition-all overflow-hidden ${
                              isVoted 
                                ? "border-[#ffffff11] bg-[#10101d] cursor-default" 
                                : "border-[#ffffff22] hover:border-[#00f0ff] hover:bg-[#1a1a2e]"
                            }`}
                          >
                            {/* Vote Progress Bar */}
                            {isVoted && (
                              <div 
                                className="absolute top-0 left-0 h-full bg-[#00f0ff22] border-r border-[#00f0ff55] transition-all duration-1000 ease-out"
                                style={{ width: `${percentage}%` }}
                              ></div>
                            )}
                            
                            <div className="relative z-10 flex justify-between items-center text-sm font-semibold">
                              <span className={isVoted ? "text-white" : "text-gray-300"}>{option.text}</span>
                              {isVoted && <span className="text-[#00f0ff]">{percentage}%</span>}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mt-4 font-bold flex items-center gap-1">
                      <Users className="w-3 h-3" /> {poll.totalVotes.toLocaleString()} votes
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === "discussions" && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold uppercase tracking-wider text-white mb-6 flex items-center gap-2">
                <MessageSquare className="text-[#ff007f] w-6 h-6" /> Recent Theories
              </h2>
              
              {/* Post Input */}
              <div className="glass-panel p-4 rounded-xl border border-[#ffffff22] flex gap-4 focus-within:border-[#ff007f] transition-colors">
                <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center shrink-0 border border-gray-600">
                  <User className="w-5 h-5 text-gray-400" />
                </div>
                <div className="flex-grow">
                  <textarea 
                    placeholder="Share your GTA 6 theory or prediction..." 
                    className="w-full bg-transparent resize-none h-12 pt-2 text-white outline-none focus:h-24 transition-all"
                  ></textarea>
                  <div className="flex justify-end mt-2">
                    <button className="bg-[#ff007f] hover:bg-[#d00068] text-white px-4 py-2 rounded-md text-sm font-bold uppercase flex items-center gap-2">
                      <Send className="w-4 h-4" /> Post
                    </button>
                  </div>
                </div>
              </div>

              {/* Discussion Feed */}
              <div className="space-y-4">
                {mockDiscussions.map(post => (
                  <div key={post.id} className="glass-panel p-5 rounded-xl border border-[#ffffff11] hover:border-[#ffffff22] transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-8 h-8 rounded-full ${post.avatarColor} flex items-center justify-center shrink-0`}>
                        <User className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <span className="font-bold text-white text-sm">{post.user}</span>
                        <span className="text-gray-500 text-xs ml-2">{post.time}</span>
                      </div>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed mb-4">{post.content}</p>
                    <div className="flex items-center gap-6 text-gray-500 text-sm font-bold">
                      <button className="flex items-center gap-1.5 hover:text-[#00f0ff] transition-colors">
                        <ThumbsUp className="w-4 h-4" /> {post.likes}
                      </button>
                      <button className="flex items-center gap-1.5 hover:text-[#ff007f] transition-colors">
                        <ThumbsDown className="w-4 h-4" />
                      </button>
                      <button className="flex items-center gap-1.5 hover:text-white transition-colors">
                        <MessageSquare className="w-4 h-4" /> {post.replies} Replies
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
            </div>
          )}

        </div>

        {/* Sidebar */}
        <div className="space-y-6">
           <div className="glass-panel p-6 rounded-2xl border border-[#ff007f33] bg-gradient-to-b from-[#ff007f11] to-transparent text-center relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff007f] blur-[50px] opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
             <h3 className="text-xl font-bold uppercase tracking-wider text-white mb-2 relative z-10">Premium Member</h3>
             <p className="text-sm text-gray-400 mb-6 relative z-10">Unlock ad-free browsing, custom comment badges, and early leak alerts.</p>
             <button className="w-full bg-white text-black font-black uppercase tracking-widest py-3 rounded-lg hover:scale-105 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.3)] relative z-10">
               Upgrade
             </button>
           </div>
           
           <div className="glass-panel p-6 rounded-2xl border border-[#ffffff11]">
             <h3 className="text-sm font-bold uppercase tracking-widest text-[#00f0ff] mb-4">Top Contributors</h3>
             <ul className="space-y-4">
               {[1,2,3,4].map((i) => (
                 <li key={i} className="flex items-center gap-3">
                   <div className="w-8 h-8 rounded-full bg-gray-800 border-2 border-[#00f0ff33] flex justify-center items-center text-xs font-bold">{i}</div>
                   <div>
                     <p className="text-sm font-bold text-white">LeakHunter{i}0{i}</p>
                     <p className="text-xs text-gray-500">{(5000 / i).toFixed(0)} Rep</p>
                   </div>
                 </li>
               ))}
             </ul>
           </div>
        </div>

      </div>
    </div>
  );
}
