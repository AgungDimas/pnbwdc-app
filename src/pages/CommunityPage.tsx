import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next'; // LOGIKA BARU: Import Hook

// --- KOMPONEN IKON SVG ---
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>;
const BookIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>;
const UsersIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>;
const UpvoteIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>;
const MessageIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>;
const EyeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>;
const PinIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="17" x2="12" y2="22"></line><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.6V6a3 3 0 0 0-3-3h-0a3 3 0 0 0-3 3v4.6a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"></path></svg>;
const VoiceIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>;
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const TrophyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>;

const CommunityPage: React.FC = () => {
  const { t, i18n } = useTranslation(); // LOGIKA BARU
  const isEn = i18n.language === 'en'; // Cek jika bahasa saat ini adalah Inggris
  
  // Gunakan Index (Angka) untuk filter, bukan teks, agar terjemahan tidak merusak tab aktif
  const [activeFilterIndex, setActiveFilterIndex] = useState(0); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const categories = [
    isEn ? "All Topics" : "Semua Topik",
    isEn ? "Language Exchange" : "Tukar Bahasa",
    isEn ? "Study Tips" : "Tips Belajar",
    isEn ? "Introductions" : "Perkenalan"
  ];

  // Data Dummy Dinamis
  const forumPosts = [
    {
      id: 1,
      title: isEn ? "Quick Tips to Understand 16 English Tenses?" : "Tips Cepat Paham 16 Tenses Bahasa Inggris?",
      categoryIndex: 2, // 2 = Tips Belajar
      tagColor: "bg-cyan-100 text-[#007074]",
      author: "Elena Putri",
      time: isEn ? "2 hours ago" : "2 jam yang lalu",
      content: isEn 
        ? "Hello everyone! I often mix up Present Perfect and Past Simple when speaking. Does anyone have a mnemonic or a special trick to remember them quickly? Thank you!" 
        : "Halo semuanya! Saya sering tertukar antara Present Perfect dan Past Simple saat berbicara. Apakah ada yang punya jembatan keledai atau trik khusus untuk mengingatnya dengan cepat? Terima kasih!",
      replies: 32,
      views: "1.2k",
      upvotes: 124,
      isPinned: false
    },
    {
      id: 2,
      title: isEn ? "Introductions! Welcome Class of '24" : "Perkenalan Diri! Sambut Mahasiswa RPL Angkatan '24",
      categoryIndex: 3, // 3 = Perkenalan
      tagColor: "bg-amber-100 text-amber-700",
      author: "Admin Sistem",
      time: isEn ? "1 day ago" : "1 hari yang lalu",
      content: isEn 
        ? "Welcome to the Hennesey Global Campus! Let's reply to this thread with your hometown, the language you are learning, and your favorite local food. Let's build solid connections!" 
        : "Selamat datang di Kampus Global Hennesey! Yuk, balas thread ini dengan asal kota kalian, bahasa apa yang sedang dipelajari, dan apa makanan lokal favorit kalian. Mari bangun koneksi yang solid!",
      replies: 450,
      views: "5.2k",
      upvotes: 890,
      isPinned: true
    },
    {
      id: 3,
      title: isEn ? "Looking for a Speaking Partner: ID - EN" : "Mencari Partner Ngobrol: Indonesia - Inggris",
      categoryIndex: 1, // 1 = Tukar Bahasa
      tagColor: "bg-indigo-100 text-indigo-700",
      author: "Kevin S.",
      time: isEn ? "4 hours ago" : "4 jam yang lalu",
      content: isEn 
        ? "Hi! I am looking for a native speaker or someone good at English to practice speaking via voice notes. I can help you learn formal or slang Indonesian in return!" 
        : "Hai! Saya sedang mencari native speaker atau teman yang jago bahasa Inggris untuk berlatih speaking via voice note. Saya bisa bantu kalian belajar bahasa Indonesia baku atau bahasa gaul sehari-hari!",
      replies: 15,
      views: 850,
      upvotes: 89,
      isPinned: false
    }
  ];

  type Post = typeof forumPosts[0];
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  const topUsers = [
    { id: 1, name: "Agung Dimas", sub: "Denpasar • Level 42", xp: "18.5k XP", rank: "1", rankColor: "text-amber-500 font-black" },
    { id: 2, name: "Hiroshi Sato", sub: "Tokyo • Level 40", xp: "14.8k XP", rank: "2", rankColor: "text-slate-400 font-black" },
    { id: 3, name: "Chloe Dupont", sub: "Paris • Level 38", xp: "12.1k XP", rank: "3", rankColor: "text-orange-600 font-black" }
  ];

  // LOGIKA SORTING & FILTER Dinamis
  const filteredPosts = forumPosts
    .filter(post => activeFilterIndex === 0 ? true : post.categoryIndex === activeFilterIndex)
    .sort((a, b) => Number(b.isPinned) - Number(a.isPinned));

  return (
    <div className="bg-[#F8FAFC] min-h-screen pt-24 pb-20 md:pb-12 font-sans relative selection:bg-cyan-200 selection:text-cyan-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* =========================================
              SIDEBAR KIRI
              ========================================= */}
          <aside className="hidden lg:flex lg:col-span-3 flex-col gap-6">
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center gap-4 mb-8">
                <div className="relative shrink-0">
                  <img src="https://i.pravatar.cc/150?img=11" alt="Profil" className="w-14 h-14 rounded-full border-2 border-cyan-100 object-cover" />
                  <div className="absolute -bottom-1 -right-1 bg-amber-400 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-md border border-white">Lvl 12</div>
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-800 text-sm leading-tight">Agung Dimas</h3>
                  <p className="text-[11px] text-slate-400 font-bold mt-0.5">{isEn ? 'Beginner Explorer' : 'Penjelajah Pemula'}</p>
                </div>
              </div>
              
              <nav className="w-full flex flex-col gap-2 mb-2">
                <Link to="/" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 hover:text-[#007074] rounded-xl transition-all">
                  <HomeIcon /> {t('nav_home')}
                </Link>
                <Link to="/learning" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 hover:text-[#007074] rounded-xl transition-all">
                  <BookIcon /> {t('nav_learning')}
                </Link>
                <div className="flex items-center gap-3 px-4 py-3 text-sm font-extrabold text-[#007074] bg-cyan-50 border border-cyan-100/50 rounded-xl transition-all shadow-sm">
                  <UsersIcon /> {t('nav_community')}
                </div>
              </nav>
            </div>

            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-teal-500"></div>
              <div className="flex items-center justify-between mb-5 mt-1">
                <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
                  <VoiceIcon /> {t('voice_room')}
                </h3>
                <span className="flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
              </div>
              
              <div className="flex flex-col gap-3">
                <div className="group cursor-pointer p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all">
                  <h4 className="text-xs font-bold text-[#007074] mb-2 group-hover:text-teal-600 transition-colors">🇬🇧 English Practice Lounge</h4>
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <img className="w-6 h-6 rounded-full border-2 border-white" src="https://api.dicebear.com/7.x/avataaars/svg?seed=A" alt="user" />
                      <img className="w-6 h-6 rounded-full border-2 border-white" src="https://api.dicebear.com/7.x/avataaars/svg?seed=B" alt="user" />
                      <div className="w-6 h-6 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[8px] font-bold text-slate-500">+4</div>
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 ml-auto group-hover:text-[#007074]">{t('btn_join')}</span>
                  </div>
                </div>
                
                <div className="group cursor-pointer p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all">
                  <h4 className="text-xs font-bold text-slate-700 mb-2 group-hover:text-[#007074] transition-colors">🇯🇵 Klub Anime & Manga (JP)</h4>
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      <img className="w-6 h-6 rounded-full border-2 border-white" src="https://api.dicebear.com/7.x/avataaars/svg?seed=C" alt="user" />
                      <img className="w-6 h-6 rounded-full border-2 border-white" src="https://api.dicebear.com/7.x/avataaars/svg?seed=D" alt="user" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 ml-auto group-hover:text-[#007074]">{t('btn_join')}</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* =========================================
              KOLOM TENGAH (BERANDA FORUM)
              ========================================= */}
          <main className="col-span-1 lg:col-span-6 flex flex-col">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4 bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
              <div>
                <h1 className="text-2xl font-extrabold text-[#003B40] tracking-tight">{t('comm_title')}</h1>
                <p className="text-slate-500 text-xs mt-1.5 font-medium">{t('comm_subtitle')}</p>
              </div>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-[#007074] hover:bg-[#005C60] text-white font-extrabold px-5 py-3 rounded-xl text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all self-start sm:self-auto active:scale-95 flex items-center gap-2"
              >
                <PlusIcon /> {t('btn_new_topic')}
              </button>
            </div>

            <div className="flex flex-wrap gap-2.5 mb-8">
              {categories.map((category, index) => (
                <button 
                  key={index}
                  onClick={() => setActiveFilterIndex(index)}
                  className={`px-5 py-2 rounded-xl text-xs font-extrabold transition-all duration-300 shadow-sm ${
                    activeFilterIndex === index 
                      ? "bg-[#003B40] text-white border-transparent" 
                      : "bg-white border border-slate-200 text-slate-500 hover:text-[#007074] hover:border-[#007074] hover:bg-cyan-50/30"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-5">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
                  <div 
                    key={post.id} 
                    onClick={() => setSelectedPost(post)}
                    className="bg-white rounded-[1.5rem] p-6 shadow-sm border border-slate-100 hover:border-cyan-200 hover:shadow-lg transition-all duration-300 relative group cursor-pointer"
                  >
                    {post.isPinned && (
                      <div className="absolute top-0 right-6 bg-amber-400 text-white text-[9px] font-black px-2 py-1 rounded-b-md flex items-center gap-1 shadow-sm">
                        <PinIcon /> {t('pinned')}
                      </div>
                    )}

                    <div className="flex items-start gap-4">
                      <div className="hidden sm:flex flex-col items-center bg-slate-50 group-hover:bg-cyan-50/50 rounded-xl p-2 border border-slate-100 min-w-[48px] shrink-0 transition-colors">
                        <span className="text-slate-400 group-hover:text-[#007074] transition-colors mb-1"><UpvoteIcon /></span>
                        <span className="font-extrabold text-slate-700 text-xs">{post.upvotes}</span>
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span className={`text-[9px] uppercase tracking-widest font-extrabold px-2.5 py-1 rounded-md ${post.tagColor}`}>
                            {categories[post.categoryIndex]}
                          </span>
                          <span className="text-[11px] text-slate-400 font-bold">{t('by')} <span className="text-slate-600">{post.author}</span> • {post.time}</span>
                        </div>
                        
                        <h3 className="font-extrabold text-slate-800 text-lg leading-snug mb-3 group-hover:text-[#007074] transition-colors pr-8">
                          {post.title}
                        </h3>
                        
                        <p className="text-slate-500 text-sm leading-relaxed mb-5 line-clamp-2">
                          {post.content}
                        </p>
                        
                        <div className="flex items-center gap-6 text-slate-400 text-xs font-extrabold">
                          <div className="flex items-center gap-1.5 group-hover:text-[#007074] transition-colors">
                            <MessageIcon /> {post.replies} {t('replies')}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <EyeIcon /> {post.views} {t('views')}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white rounded-[2rem] p-12 text-center border border-slate-100 flex flex-col items-center justify-center shadow-sm">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                    <MessageIcon />
                  </div>
                  <p className="text-slate-700 font-extrabold text-lg">{t('no_discussion')}</p>
                  <p className="text-slate-400 text-sm mt-1 font-medium">{t('be_the_first')}</p>
                </div>
              )}
            </div>
          </main>

          {/* =========================================
              SIDEBAR KANAN (LEADERBOARD)
              ========================================= */}
          <aside className="col-span-1 lg:col-span-3 flex flex-col gap-6">
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
                  <span className="text-amber-500"><TrophyIcon /></span> {t('top_contributors')}
                </h3>
              </div>
              
              <div className="flex flex-col gap-4">
                {topUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between group cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-100 group-hover:border-cyan-200 transition-colors shrink-0">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name.replace(' ', '')}`} alt={user.name} />
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold text-slate-800 leading-none mb-1 group-hover:text-[#007074] transition-colors">{user.name}</h4>
                        <span className="text-[10px] font-bold text-slate-400">{isEn ? user.sub.replace('Level', 'Lvl') : user.sub}</span>
                      </div>
                    </div>
                    <div className="text-right flex flex-col items-end">
                      <div className={`text-xs ${user.rankColor}`}>#{user.rank}</div>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/rank" className="block text-center mt-6 text-xs font-extrabold text-[#007074] hover:text-[#005C60] hover:underline transition-colors">{t('view_leaderboard')}</Link>
            </div>

            <div className="bg-gradient-to-br from-[#003B40] via-[#005C60] to-[#007074] rounded-[2rem] p-6 shadow-xl shadow-teal-900/20 text-white text-left relative overflow-hidden group cursor-pointer border border-cyan-800">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400 opacity-20 blur-2xl rounded-full -mr-10 -mt-10 group-hover:scale-125 transition-transform duration-700"></div>
              
              <div className="relative z-10">
                <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center mb-4 text-cyan-300">
                  <VoiceIcon />
                </div>
                <h3 className="font-extrabold text-base mb-2 leading-snug">{t('promo_title')}</h3>
                <p className="text-xs text-cyan-50/80 font-medium mb-6 leading-relaxed">
                  {t('promo_desc')}
                </p>
                <button className="w-full bg-white text-[#003B40] font-extrabold py-3 rounded-xl shadow-md hover:bg-cyan-50 active:scale-95 transition-all text-xs">
                  {t('btn_remind')}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* =========================================
          MODAL BUAT TOPIK BARU
          ========================================= */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 transition-all opacity-100">
          <div className="bg-white w-full max-w-lg rounded-[2rem] p-8 shadow-2xl transform transition-all scale-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-extrabold text-slate-800">{t('modal_new_topic')}</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-500 transition-colors"
              >
                <span className="text-xl font-bold transform">✕</span>
              </button>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-2 uppercase tracking-wide">{t('label_title')}</label>
                <input type="text" placeholder={t('placeholder_title')} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007074] focus:ring-2 focus:ring-cyan-100 outline-none transition-all placeholder:text-slate-300 font-medium text-slate-700 text-sm" />
              </div>
              
              <div className="group relative">
                <label className="block text-xs font-extrabold text-slate-500 mb-2 uppercase tracking-wide transition-colors duration-300 group-focus-within:text-[#007074]">
                  {t('label_category')}
                </label>
                <div className="relative">
                  <select 
                    defaultValue=""
                    className="w-full px-5 py-4 rounded-2xl border border-slate-200 hover:border-cyan-300 focus:border-[#007074] focus:ring-4 focus:ring-cyan-900/10 outline-none transition-all bg-slate-50 focus:bg-white font-medium text-slate-700 cursor-pointer text-sm appearance-none pr-12 shadow-sm"
                  >
                    <option value="" disabled hidden>{t('placeholder_category')}</option>
                    <option value="1">{categories[1]}</option>
                    <option value="2">{categories[2]}</option>
                    <option value="3">{categories[3]}</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-focus-within:text-[#007074] group-hover:text-cyan-500 transition-colors duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-2 uppercase tracking-wide">{t('label_message')}</label>
                <textarea rows={4} placeholder={t('placeholder_message')} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007074] focus:ring-2 focus:ring-cyan-100 outline-none transition-all resize-none placeholder:text-slate-300 font-medium text-slate-700 text-sm"></textarea>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-3 font-extrabold text-slate-500 hover:bg-slate-100 hover:text-slate-700 rounded-xl transition-colors active:scale-95 text-sm">{t('btn_cancel')}</button>
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-3 font-extrabold text-white bg-[#007074] hover:bg-[#005C60] rounded-xl transition-all shadow-md shadow-teal-900/20 active:scale-95 text-sm">{t('btn_submit')}</button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================
          MODAL DETAIL POSTINGAN (BACA)
          ========================================= */}
      {selectedPost && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[110] flex items-center justify-center p-4 transition-all opacity-100">
          <div className="bg-[#F8FAFC] w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2rem] shadow-2xl relative custom-scrollbar flex flex-col">
            
            <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-100 p-6 z-10 flex justify-between items-start shrink-0">
              <div className="pr-8">
                <span className={`text-[9px] uppercase tracking-widest font-extrabold px-2.5 py-1 rounded-md mb-3 inline-block ${selectedPost.tagColor}`}>
                  {categories[selectedPost.categoryIndex]}
                </span>
                <h2 className="text-xl font-extrabold text-slate-800 leading-snug">{selectedPost.title}</h2>
              </div>
              <button onClick={() => setSelectedPost(null)} className="w-10 h-10 flex shrink-0 items-center justify-center rounded-full bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-500 transition-colors">✕</button>
            </div>
            
            <div className="p-6 bg-white shrink-0">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-full bg-slate-100 overflow-hidden border border-slate-200 shrink-0">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedPost.author.replace(' ', '')}`} alt="avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-sm">{selectedPost.author}</h4>
                  <span className="text-xs font-bold text-slate-400">{selectedPost.time}</span>
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">{selectedPost.content}</p>
              
              <div className="mt-8 flex gap-3 pt-6 border-t border-slate-50">
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-cyan-50 hover:text-[#007074] hover:border-cyan-100 text-slate-500 font-extrabold text-xs transition-all border border-slate-100">
                  <UpvoteIcon /> {t('btn_upvote')} ({selectedPost.upvotes})
                </button>
              </div>
            </div>

            <div className="p-6 shrink-0">
              <h3 className="font-extrabold text-slate-800 text-sm mb-6 flex items-center gap-2">
                <MessageIcon /> {t('latest_replies')} 
                <span className="text-[10px] font-bold text-[#007074] bg-cyan-100 px-2 py-0.5 rounded-full ml-1">2</span>
              </h3>
              
              <div className="flex flex-col gap-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 mt-1 border border-slate-200">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ayu" alt="User" />
                  </div>
                  <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <h5 className="font-extrabold text-xs text-slate-800">Ayu Pratiwi</h5>
                      <span className="text-[10px] font-bold text-slate-400">{isEn ? '1 hour ago' : '1 jam lalu'}</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">
                      {isEn ? "Try to use the present perfect for life experiences (I have eaten) and the past simple for specific times (I ate yesterday). It's much easier!" : "Coba biasakan menggunakan present perfect untuk pengalaman hidup (I have eaten) dan past simple untuk kejadian yang waktunya spesifik (I ate yesterday). Pasti lebih mudah!"}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 mt-1 border border-slate-200">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rama" alt="User" />
                  </div>
                  <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <h5 className="font-extrabold text-xs text-slate-800">Rama W.</h5>
                      <span className="text-[10px] font-bold text-slate-400">{isEn ? '45 minutes ago' : '45 menit lalu'}</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">
                      {isEn ? "Totally agree! I used to be confused too. I recommend practicing directly with the Hennesey AI Tutor." : "Sama banget! Dulu aku juga bingung. Saran dari aku, mending latihan ngomong langsung sama Tutor AI Hennesey."}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 relative">
                <input type="text" placeholder={t('placeholder_reply')} className="w-full pl-5 pr-14 py-4 rounded-xl border border-slate-200 focus:border-[#007074] focus:ring-2 focus:ring-cyan-100 outline-none transition-all shadow-sm text-sm font-medium text-slate-700 bg-white" />
                <button className="absolute right-2 top-2 bottom-2 w-10 bg-[#007074] hover:bg-[#005C60] rounded-lg flex items-center justify-center text-white transition-colors shadow-sm">
                  <UpvoteIcon /> 
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default CommunityPage;