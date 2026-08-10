import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// --- DATA DUMMY (Disesuaikan dengan konteks lokal) ---
const forumPosts = [
  {
    id: 1,
    title: "Tips Cepat Paham 16 Tenses Bahasa Inggris?",
    tag: "Tips Belajar",
    tagColor: "bg-cyan-100 text-cyan-700",
    author: "Elena Putri",
    time: "2 jam yang lalu",
    content: "Halo semuanya! Saya sering tertukar antara Present Perfect dan Past Simple saat berbicara. Apakah ada yang punya jembatan keledai atau trik khusus untuk mengingatnya dengan cepat? Terima kasih! 🙏",
    replies: 32,
    views: "1.2k",
    upvotes: 124
  },
  {
    id: 2,
    title: "Mencari Partner Ngobrol: Indonesia - Inggris",
    tag: "Tukar Bahasa",
    tagColor: "bg-indigo-100 text-indigo-700",
    author: "Kevin S.",
    time: "4 jam yang lalu",
    content: "Hai! Saya sedang mencari native speaker atau teman yang jago bahasa Inggris untuk berlatih speaking via voice note. Saya bisa bantu kalian belajar bahasa Indonesia baku atau bahasa gaul sehari-hari!",
    replies: 15,
    views: 850,
    upvotes: 89
  },
  {
    id: 3,
    title: "Perkenalan Diri! Sambut Mahasiswa RPL Angkatan '24 🚀",
    tag: "Perkenalan",
    tagColor: "bg-orange-100 text-orange-700",
    author: "Admin Sistem",
    time: "1 hari yang lalu",
    content: "Selamat datang di Kampus Global Hennesey! Yuk, balas thread ini dengan asal kota kalian, bahasa apa yang sedang dipelajari, dan apa makanan lokal favorit kalian. Mari bangun koneksi yang solid!",
    replies: 450,
    views: "5.2k",
    upvotes: "📌"
  }
];

const topUsers = [
  { id: 1, name: "Maria S.", sub: "Denpasar • Level 42", xp: "18.5k XP", rank: "1st", rankColor: "text-orange-500 font-black" },
  { id: 2, name: "Budi T.", sub: "Bandung • Level 40", xp: "14.8k XP", rank: "2nd", rankColor: "text-slate-400 font-black" },
  { id: 3, name: "Chloe D.", sub: "Jakarta • Level 38", xp: "12.1k XP", rank: "3rd", rankColor: "text-amber-600 font-black" }
];

const categories = ["Semua Topik", "Tukar Bahasa", "Tips Belajar", "Perkenalan"];

// --- INTERFACE UNTUK TYPESCRIPT (Biar aman dari garis merah) ---
type Post = typeof forumPosts[0];

const CommunityPage: React.FC = () => {
  // --- STATE MANAJEMEN ---
  const [activeFilter, setActiveFilter] = useState("Semua Topik");
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // STATE BARU: Untuk melacak postingan mana yang sedang dibuka
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  // LOGIKA FILTER POSTINGAN
  const filteredPosts = forumPosts.filter(post => 
    activeFilter === "Semua Topik" ? true : post.tag === activeFilter
  );

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-24 md:pb-0 font-sans relative selection:bg-cyan-200 selection:text-cyan-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* --- SIDEBAR KIRI --- */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-6 flex flex-col items-center text-center hover:shadow-md transition-shadow duration-300">
              <div className="relative mb-4">
                <img src="https://i.pravatar.cc/150?img=11" alt="Profil" className="w-20 h-20 rounded-full border-4 border-cyan-50 object-cover" />
                <div className="absolute -bottom-1 -right-1 bg-amber-400 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-white">Lvl 12</div>
              </div>
              <h3 className="font-extrabold text-slate-800 text-lg">Penjelajah Pemula</h3>
              <p className="text-xs text-slate-400 font-medium mb-3">Naik peringkat dalam 250 XP</p>
              
              <div className="w-full bg-slate-100 rounded-full h-2 mb-6 overflow-hidden">
                <div className="bg-[#007074] h-full rounded-full transition-all duration-1000 ease-out" style={{ width: '75%' }}></div>
              </div>
              
              <nav className="w-full flex flex-col gap-2 mb-6 text-left">
                <Link to="/" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 hover:text-cyan-600 rounded-xl transition-all">
                  <span className="text-xl">🏠</span> Beranda
                </Link>
                <Link to="/learning" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 hover:text-cyan-600 rounded-xl transition-all">
                  <span className="text-xl">🎓</span> Ruang Belajar
                </Link>
                <div className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-white bg-cyan-400 rounded-xl shadow-md shadow-cyan-200 transition-all cursor-default transform scale-105">
                  <span className="text-xl">👥</span> Komunitas
                </div>
              </nav>
              
              <Link to="/learning" className="w-full block bg-[#007074] hover:bg-[#005C60] active:scale-95 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-teal-900/20 text-center">
                Mulai Berlatih
              </Link>
            </div>
          </aside>

          {/* --- KOLOM TENGAH (FORUM) --- */}
          <main className="col-span-1 lg:col-span-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-[#003B40]">Ruang Diskusi</h1>
                <p className="text-slate-500 text-sm mt-1">Terkoneksi, berbagi, dan belajar bersama pelajar lainnya.</p>
              </div>
              
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-orange-400 hover:bg-orange-500 hover:-translate-y-0.5 text-white font-bold px-5 py-2.5 rounded-full text-sm shadow-md hover:shadow-lg transition-all self-start sm:self-auto active:scale-95 flex items-center gap-2"
              >
                <span>✍️</span> Buat Topik
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((category) => (
                <button 
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`px-4 py-1.5 rounded-full text-sm font-bold transition-all duration-300 shadow-sm ${
                    activeFilter === category 
                      ? "bg-cyan-400 text-white border-transparent scale-105 shadow-cyan-200" 
                      : "bg-white border border-slate-200 text-slate-500 hover:text-[#007074] hover:border-cyan-200 hover:bg-cyan-50"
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
                    onClick={() => setSelectedPost(post)} // AKSI KLIK POSTINGAN
                    className="bg-white rounded-[1.5rem] p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative group cursor-pointer"
                  >
                    
                    <div className="hidden sm:flex absolute right-6 top-6 flex-col items-center bg-slate-50 group-hover:bg-cyan-50 transition-colors rounded-xl p-2 border border-slate-100 min-w-[50px]">
                      {post.upvotes !== "📌" && <span className="text-slate-400 group-hover:text-cyan-500 text-xs transition-colors">▲</span>}
                      <span className="font-extrabold text-slate-700 group-hover:text-cyan-600 text-sm">{post.upvotes}</span>
                    </div>

                    <div className="pr-0 sm:pr-16">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden shrink-0">
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author.replace(' ', '')}`} alt="avatar" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <h3 className="font-extrabold text-slate-800 text-lg leading-tight group-hover:text-[#007074] transition-colors">{post.title}</h3>
                          <div className="flex flex-wrap items-center gap-2 mt-1.5">
                            <span className={`text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-0.5 rounded-md ${post.tagColor}`}>
                              {post.tag}
                            </span>
                            <span className="text-xs text-slate-400 font-medium">Oleh {post.author} • {post.time}</span>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">
                        {post.content}
                      </p>
                      
                      <div className="flex items-center gap-6 text-slate-400 text-sm font-bold">
                        <div className="flex items-center gap-2 group-hover:text-cyan-600 transition-colors">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
                          {post.replies} Balasan
                        </div>
                        <div className="flex items-center gap-2">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                          {post.views} Dilihat
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="bg-white rounded-[1.5rem] p-12 text-center border border-slate-100 flex flex-col items-center justify-center">
                  <span className="text-4xl mb-4">📭</span>
                  <p className="text-slate-500 font-bold text-lg">Belum ada diskusi di kategori ini.</p>
                  <p className="text-slate-400 text-sm mt-1">Jadilah yang pertama untuk memulai percakapan!</p>
                </div>
              )}
            </div>
          </main>

          {/* --- SIDEBAR KANAN --- */}
          <aside className="col-span-1 lg:col-span-3 flex flex-col gap-6">
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-extrabold text-slate-800 text-lg flex items-center gap-2">
                  <span className="text-amber-500 text-xl">🏆</span> Peringkat Global
                </h3>
                <Link to="/rank" className="text-xs font-bold text-cyan-500 hover:text-cyan-700 transition-colors">Lihat Semua</Link>
              </div>
              
              <div className="flex flex-col gap-3">
                {topUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name.replace(' ', '')}`} alt={user.name} />
                      </div>
                      <div>
                        <h4 className="text-sm font-extrabold text-slate-800 leading-none mb-1">{user.name}</h4>
                        <span className="text-[10px] font-bold text-slate-400">{user.sub}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm ${user.rankColor}`}>{user.rank}</div>
                      <div className="text-[10px] font-bold text-slate-400 mt-0.5">{user.xp}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-400 via-[#007074] to-[#005C60] rounded-3xl p-6 shadow-lg shadow-cyan-900/20 text-white text-center relative overflow-hidden group cursor-pointer">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-10 -mt-10 transform group-hover:scale-110 transition-transform duration-500"></div>
              
              <div className="relative z-10">
                <h3 className="font-extrabold text-xl mb-2">Tantangan Akhir Pekan!</h3>
                <p className="text-xs text-cyan-50 font-medium mb-6 leading-relaxed">
                  Selesaikan 5 sesi percakapan akhir pekan ini untuk mendapatkan lencana profil eksklusif.
                </p>
                <button className="w-full bg-white text-[#007074] font-extrabold py-3 rounded-xl shadow-md hover:bg-cyan-50 active:scale-95 transition-all">
                  Ikuti Tantangan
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
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4 transition-all opacity-100">
          <div className="bg-white w-full max-w-lg rounded-[2rem] p-8 shadow-2xl transform transition-all scale-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-extrabold text-slate-800">Buat Topik Baru</h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-500 transition-colors"
              >
                ✕
              </button>
            </div>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-slate-600 mb-2">Judul Diskusi</label>
                <input type="text" placeholder="Apa yang ingin Anda tanyakan atau bagikan?" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all placeholder:text-slate-300 font-medium text-slate-700" />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-slate-600 mb-2">Kategori</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100 outline-none transition-all bg-white font-medium text-slate-600 cursor-pointer">
                  <option>Tukar Bahasa</option>
                  <option>Tips Belajar</option>
                  <option>Perkenalan</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-600 mb-2">Pesan Anda</label>
                <textarea rows={4} placeholder="Ketik rincian pesan Anda di sini..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all resize-none placeholder:text-slate-300 font-medium text-slate-700"></textarea>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-3 font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-700 rounded-xl transition-colors active:scale-95"
              >
                Batal
              </button>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-3 font-bold text-white bg-[#007074] hover:bg-[#005C60] rounded-xl transition-all shadow-md shadow-teal-900/20 active:scale-95 flex items-center gap-2"
              >
                Kirim Topik
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================
          MODAL DETAIL POSTINGAN (TERPILIH)
          ========================================= */}
      {selectedPost && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[110] flex items-center justify-center p-4 transition-all opacity-100">
          <div className="bg-[#F8FAFC] w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2rem] shadow-2xl relative custom-scrollbar">
            
            {/* Header Modal Detail */}
            <div className="sticky top-0 bg-white/90 backdrop-blur-lg border-b border-slate-100 p-6 z-10 flex justify-between items-start">
              <div className="pr-8">
                <span className={`text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-md mb-3 inline-block ${selectedPost.tagColor}`}>
                  {selectedPost.tag}
                </span>
                <h2 className="text-2xl font-extrabold text-slate-800 leading-snug">{selectedPost.title}</h2>
              </div>
              <button 
                onClick={() => setSelectedPost(null)}
                className="w-10 h-10 flex shrink-0 items-center justify-center rounded-full bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-500 transition-colors"
              >
                ✕
              </button>
            </div>
            
            {/* Konten Postingan Asli */}
            <div className="p-6 bg-white">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden border-2 border-white shadow-sm shrink-0">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedPost.author.replace(' ', '')}`} alt="avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800">{selectedPost.author}</h4>
                  <span className="text-xs font-bold text-slate-400">{selectedPost.time}</span>
                </div>
              </div>
              <p className="text-slate-600 text-base leading-relaxed whitespace-pre-wrap">
                {selectedPost.content}
              </p>
              
              <div className="mt-6 flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 hover:bg-cyan-50 hover:text-cyan-600 text-slate-500 font-bold text-sm transition-colors border border-slate-100">
                  <span className="text-lg">👍</span> Dukung ({selectedPost.upvotes})
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-50 hover:bg-cyan-50 hover:text-cyan-600 text-slate-500 font-bold text-sm transition-colors border border-slate-100">
                  <span className="text-lg">💬</span> {selectedPost.replies} Balasan
                </button>
              </div>
            </div>

            {/* Area Balasan Dummy */}
            <div className="p-6">
              <h3 className="font-extrabold text-slate-800 mb-6 flex items-center gap-2">
                Diskusi Terbaru <span className="text-sm font-bold text-slate-400 bg-slate-200 px-2 py-0.5 rounded-full">3</span>
              </h3>
              
              <div className="flex flex-col gap-5">
                {/* Balasan 1 */}
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 mt-1">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ayu" alt="User" />
                  </div>
                  <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <h5 className="font-extrabold text-sm text-slate-800">Ayu Pratiwi</h5>
                      <span className="text-[10px] font-bold text-slate-400">1 jam lalu</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Coba biasakan menggunakan present perfect untuk pengalaman hidup (I have eaten) dan past simple untuk kejadian yang waktunya spesifik (I ate yesterday). Pasti lebih mudah!
                    </p>
                  </div>
                </div>

                {/* Balasan 2 */}
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 mt-1">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rama" alt="User" />
                  </div>
                  <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 flex-1">
                    <div className="flex justify-between items-center mb-2">
                      <h5 className="font-extrabold text-sm text-slate-800">Rama W.</h5>
                      <span className="text-[10px] font-bold text-slate-400">45 menit lalu</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Sama banget! Dulu aku juga bingung. Saran dari aku, mending latihan ngomong langsung sama Tutor AI Hennesey, lama-lama telinga kita jadi terbiasa dengan grammar yang benar kok. Semangat! 🔥
                    </p>
                  </div>
                </div>
              </div>

              {/* Kotak Input Balasan Cepat */}
              <div className="mt-8 relative">
                <input type="text" placeholder="Tulis balasan Anda..." className="w-full pl-5 pr-14 py-4 rounded-full border border-slate-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition-all shadow-sm text-sm font-medium text-slate-700" />
                <button className="absolute right-2 top-2 bottom-2 w-10 bg-cyan-400 hover:bg-cyan-500 rounded-full flex items-center justify-center text-white transition-colors shadow-sm">
                  ➤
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