import React from 'react';

// --- DUMMY DATA ---
const forumPosts = [
  {
    id: 1,
    title: "Tips for Spanish Conjugations?",
    tag: "Study Tips",
    tagColor: "bg-cyan-100 text-cyan-700",
    author: "Elena M.",
    time: "2h ago",
    content: "I've been struggling to remember the irregular preterite verbs in Spanish. Does anyone have a good mnemonic device or a specific drill...",
    replies: 32,
    views: "1.2k",
    upvotes: 124
  },
  {
    id: 2,
    title: "Cultural Exchange: Tokyo to London",
    tag: "Language Exchange",
    tagColor: "bg-indigo-100 text-indigo-700",
    author: "Kenji S.",
    time: "4h ago",
    content: "Looking for a native English speaker in London who wants to practice Japanese. I'm hoping to move there next year for university and want...",
    replies: 15,
    views: 850,
    upvotes: 89
  },
  {
    id: 3,
    title: "Introduce Yourself! New Class of '24",
    tag: "Introductions",
    tagColor: "bg-orange-100 text-orange-700",
    author: "System Admin",
    time: "1d ago",
    content: "Welcome to the Global Campus! Drop a reply below with where you are from, what language you are learning, and your favorite local food...",
    replies: 450,
    views: "5.2k",
    upvotes: "📌" // Pinned icon placeholder
  }
];

const topUsers = [
  { id: 1, name: "Maria S.", sub: "Brazil • Level 42", xp: "18.5k XP", rank: "1st", rankColor: "text-orange-500" },
  { id: 2, name: "Hiroshi T.", sub: "Japan • Level 40", xp: "14.8k XP", rank: "2nd", rankColor: "text-slate-400" },
  { id: 3, name: "Chloe D.", sub: "France • Level 38", xp: "12.1k XP", rank: "3rd", rankColor: "text-amber-600" }
];

const CommunityPage: React.FC = () => {
  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-24 md:pb-0 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* =========================================
              LEFT SIDEBAR (DESKTOP ONLY)
              ========================================= */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-6 flex flex-col items-center text-center">
              <img src="https://i.pravatar.cc/150?img=47" alt="Profile" className="w-20 h-20 rounded-full border-4 border-cyan-50 mb-4" />
              <h3 className="font-extrabold text-slate-800 text-lg">Level 12 Explorer</h3>
              <p className="text-xs text-slate-400 font-medium mb-3">Next rank in 250 XP</p>
              <div className="w-full bg-slate-100 rounded-full h-2 mb-6">
                <div className="bg-[#007074] h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
              
              <nav className="w-full flex flex-col gap-2 mb-6 text-left">
                <button className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">
                  <span className="text-lg">🏠</span> Home
                </button>
                <button className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">
                  <span className="text-lg">🎓</span> Lessons
                </button>
                <button className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">
                  <span className="text-lg">💬</span> Chat
                </button>
                <button className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-white bg-cyan-400 rounded-xl shadow-sm shadow-cyan-200 transition-colors">
                  <span className="text-lg">👥</span> Community
                </button>
                <button className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">
                  <span className="text-lg">⚙️</span> Settings
                </button>
              </nav>
              
              <button className="w-full bg-[#007074] hover:bg-[#005C60] text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-teal-900/20">
                Practice Now
              </button>
            </div>
          </aside>

          {/* =========================================
              CENTER COLUMN (FORUM FEED)
              ========================================= */}
          <main className="col-span-1 lg:col-span-6">
            {/* Header Area */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-[#003B40]">Global Forums</h1>
                <p className="text-slate-500 text-sm mt-1">Connect, share, and learn with students worldwide.</p>
              </div>
              <button className="bg-orange-400 hover:bg-orange-500 text-white font-bold px-5 py-2.5 rounded-full text-sm shadow-md transition-all self-start sm:self-auto">
                + New Topic
              </button>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2 mb-8">
              <button className="bg-cyan-400 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-sm">All Topics</button>
              <button className="bg-white border border-slate-200 text-slate-500 hover:text-[#007074] px-4 py-1.5 rounded-full text-sm font-bold transition-colors">Language Exchange</button>
              <button className="bg-white border border-slate-200 text-slate-500 hover:text-[#007074] px-4 py-1.5 rounded-full text-sm font-bold transition-colors">Study Tips</button>
              <button className="bg-white border border-slate-200 text-slate-500 hover:text-[#007074] px-4 py-1.5 rounded-full text-sm font-bold transition-colors">Introductions</button>
            </div>

            {/* Forum Post Cards */}
            <div className="flex flex-col gap-5">
              {forumPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-[1.5rem] p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative">
                  
                  {/* Upvote Box */}
                  <div className="hidden sm:flex absolute right-6 top-6 flex-col items-center bg-slate-50 rounded-xl p-2 border border-slate-100 min-w-[50px]">
                    {post.upvotes !== "📌" && <span className="text-slate-400 text-xs">▲</span>}
                    <span className="font-extrabold text-slate-700 text-sm">{post.upvotes}</span>
                  </div>

                  <div className="pr-0 sm:pr-16">
                    {/* Meta */}
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author}`} alt="avatar" />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-slate-800 text-lg leading-tight">{post.title}</h3>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-md ${post.tagColor}`}>
                            {post.tag}
                          </span>
                          <span className="text-xs text-slate-400 font-medium">By {post.author} • {post.time}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Content Snippet */}
                    <p className="text-slate-500 text-sm leading-relaxed mb-4">
                      {post.content}
                    </p>
                    
                    {/* Bottom Actions */}
                    <div className="flex items-center gap-6 text-slate-400 text-sm font-semibold">
                      <button className="flex items-center gap-2 hover:text-[#007074] transition-colors">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
                        {post.replies} Replies
                      </button>
                      <span className="flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                        {post.views} Views
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>

          {/* =========================================
              RIGHT SIDEBAR (LEADERBOARD & PROMO)
              ========================================= */}
          <aside className="col-span-1 lg:col-span-3 flex flex-col gap-6">
            
            {/* Leaderboard Card */}
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-extrabold text-slate-800 text-lg flex items-center gap-2">
                  <span className="text-orange-500">🏆</span> Global Top
                </h3>
                <button className="text-xs font-bold text-cyan-500 hover:text-cyan-600">View All</button>
              </div>
              
              <div className="flex flex-col gap-4">
                {topUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt={user.name} />
                      </div>
                      <div>
                        <h4 className="text-sm font-extrabold text-slate-800 leading-none">{user.name}</h4>
                        <span className="text-[10px] font-bold text-slate-400">{user.sub}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm font-extrabold ${user.rankColor}`}>{user.rank}</div>
                      <div className="text-[10px] font-bold text-slate-400">{user.xp}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekend Challenge Card */}
            <div className="bg-gradient-to-br from-indigo-300 to-indigo-400 rounded-3xl p-6 shadow-md text-white text-center">
              <h3 className="font-extrabold text-xl mb-2">Join the Weekend Challenge!</h3>
              <p className="text-xs text-indigo-50 font-medium mb-6 leading-relaxed">
                Complete 5 conversational lessons this weekend to earn an exclusive profile badge.
              </p>
              <button className="w-full bg-white text-indigo-500 font-bold py-3 rounded-xl shadow-sm hover:bg-indigo-50 transition-colors">
                Opt-In Now
              </button>
            </div>
          </aside>

        </div>
      </div>

      {/* =========================================
          FOOTER (DESKTOP)
          ========================================= */}
      <footer className="hidden lg:block bg-[#E2E8F0] mt-12 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
          <div className="max-w-sm text-center md:text-left">
            <h4 className="text-lg font-extrabold text-[#003B40] mb-2">Global Community</h4>
            <p className="text-sm text-slate-500 font-medium">Empowering learners worldwide through immersive, community-driven language education.</p>
            <p className="text-xs text-slate-400 mt-6">&copy; 2026 Global Community Language Learning. All rights reserved.</p>
          </div>
          <div className="flex flex-col text-sm font-bold text-slate-600 gap-3 text-center md:text-right">
            <a href="#" className="hover:text-[#007074] transition-colors">About Us</a>
            <a href="#" className="hover:text-[#007074] transition-colors">Support</a>
            <a href="#" className="hover:text-[#007074] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#007074] transition-colors">Careers</a>
            <a href="#" className="hover:text-[#007074] transition-colors">Global Campus</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CommunityPage;