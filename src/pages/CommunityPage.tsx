import React, { useState } from 'react';
import { Link } from 'react-router-dom';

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
    upvotes: "📌"
  }
];

const topUsers = [
  { id: 1, name: "Maria S.", sub: "Brazil • Level 42", xp: "18.5k XP", rank: "1st", rankColor: "text-orange-500" },
  { id: 2, name: "Hiroshi T.", sub: "Japan • Level 40", xp: "14.8k XP", rank: "2nd", rankColor: "text-slate-400" },
  { id: 3, name: "Chloe D.", sub: "France • Level 38", xp: "12.1k XP", rank: "3rd", rankColor: "text-amber-600" }
];

const categories = ["All Topics", "Language Exchange", "Study Tips", "Introductions"];

const CommunityPage: React.FC = () => {
  // STATE UNTUK LOGIKA INTERAKTIF
  const [activeFilter, setActiveFilter] = useState("All Topics");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // LOGIKA FILTER POSTINGAN
  const filteredPosts = forumPosts.filter(post => 
    activeFilter === "All Topics" ? true : post.tag === activeFilter
  );

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-24 md:pb-0 font-sans relative">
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
                <Link to="/" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">
                  <span className="text-lg">🏠</span> Home
                </Link>
                <Link to="/learning" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">
                  <span className="text-lg">🎓</span> Lessons
                </Link>
                <button className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors text-left">
                  <span className="text-lg">💬</span> Chat
                </button>
                <div className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-white bg-cyan-400 rounded-xl shadow-sm shadow-cyan-200 transition-colors">
                  <span className="text-lg">👥</span> Community
                </div>
                <button className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors text-left">
                  <span className="text-lg">⚙️</span> Settings
                </button>
              </nav>
              
              <Link to="/learning" className="w-full block bg-[#007074] hover:bg-[#005C60] text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-teal-900/20 text-center">
                Practice Now
              </Link>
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
              
              {/* TOMBOL NEW TOPIC - Memicu Modal */}
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-orange-400 hover:bg-orange-500 text-white font-bold px-5 py-2.5 rounded-full text-sm shadow-md transition-all self-start sm:self-auto active:scale-95"
              >
                + New Topic
              </button>
            </div>

            {/* Filter Pills Dinamis */}
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((category) => (
                <button 
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`px-4 py-1.5 rounded-full text-sm font-bold transition-colors shadow-sm ${
                    activeFilter === category 
                      ? "bg-cyan-400 text-white border-transparent" 
                      : "bg-white border border-slate-200 text-slate-500 hover:text-[#007074]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Forum Post Cards (Sudah terfilter) */}
            <div className="flex flex-col gap-5">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <div key={post.id} className="bg-white rounded-[1.5rem] p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative">
                    
                    {/* Upvote Box */}
                    <div className="hidden sm:flex absolute right-6 top-6 flex-col items-center bg-slate-50 rounded-xl p-2 border border-slate-100 min-w-[50px]">
                      {post.upvotes !== "📌" && <span className="text-slate-400 text-xs">▲</span>}
                      <span className="font-extrabold text-slate-700 text-sm">{post.upvotes}</span>
                    </div>

                    <div className="pr-0 sm:pr-16">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author.replace(' ', '')}`} alt="avatar" />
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
                      
                      <p className="text-slate-500 text-sm leading-relaxed mb-4">
                        {post.content}
                      </p>
                      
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
                ))
              ) : (
                <div className="bg-white rounded-[1.5rem] p-10 text-center border border-slate-100">
                  <p className="text-slate-500 font-medium">Belum ada topik diskusi untuk kategori ini.</p>
                </div>
              )}
            </div>
          </main>

          {/* =========================================
              RIGHT SIDEBAR (LEADERBOARD & PROMO)
              ========================================= */}
          <aside className="col-span-1 lg:col-span-3 flex flex-col gap-6">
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
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name.replace(' ', '')}`} alt={user.name} />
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
          MODAL NEW TOPIC (Muncul jika isModalOpen = true)
          ========================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 transition-opacity">
          <div className="bg-white w-full max-w-lg rounded-[2rem] p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-extrabold text-slate-800">Create New Topic</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-600 mb-1.5">Topic Title</label>
                <input type="text" placeholder="What do you want to ask or share?" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all" />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-600 mb-1.5">Category</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all bg-white">
                  <option>Language Exchange</option>
                  <option>Study Tips</option>
                  <option>Introductions</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-600 mb-1.5">Message</label>
                <textarea rows={4} placeholder="Write your message here..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all resize-none"></textarea>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-3 font-bold text-slate-500 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-3 font-bold text-white bg-[#007074] hover:bg-[#005C60] rounded-xl transition-colors shadow-md shadow-teal-900/20"
              >
                Post Topic
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunityPage;