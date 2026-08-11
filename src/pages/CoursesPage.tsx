import React, { useState } from 'react';

// --- DATA DUMMY (Disesuaikan dengan konteks lokal) ---
const categories = ["Populer", "Rilis Baru", "Bisnis & Karir", "Travel & Budaya", "Fokus Tata Bahasa"];

const courses = [
  {
    id: 1,
    title: "Percakapan Bahasa Inggris Sehari-hari (Pemula)",
    instructor: "Budi Santoso, M.Pd.",
    rating: 4.8,
    reviews: "10.4k siswa",
    price: "Rp 149.000",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=500&q=80",
    badge: "Terlaris",
    badgeColor: "bg-cyan-100 text-cyan-800",
    description: "Kuasai dasar-dasar percakapan bahasa Inggris untuk situasi sehari-hari. Mulai dari perkenalan, berbelanja, hingga menanyakan arah jalan. Cocok untuk Anda yang ingin mulai berani berbicara tanpa takut salah grammar."
  },
  {
    id: 2,
    title: "Bahasa Jepang Bisnis Lanjutan (N2/N3)",
    instructor: "Kenji Tanaka",
    rating: 5.0,
    reviews: "3.1k siswa",
    price: "Rp 299.000",
    image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=500&q=80",
    badge: null,
    description: "Tingkatkan profesionalisme Anda dalam lingkungan kerja Jepang. Pelajari keigo (bahasa sopan), etika email bisnis, dan presentasi efektif dalam bahasa Jepang. Direkomendasikan bagi yang sudah lulus JLPT N3."
  },
  {
    id: 3,
    title: "Persiapan Liburan ke Korea Selatan",
    instructor: "Nadia Kim",
    rating: 4.2,
    reviews: "18k siswa",
    price: "Gratis",
    image: "https://images.unsplash.com/photo-1539037116277-4db20202d03e?auto=format&fit=crop&w=500&q=80",
    badge: "Gratis",
    badgeColor: "bg-orange-100 text-orange-800",
    description: "Modul kilat untuk Anda yang berencana liburan ke Korea! Pelajari cara memesan makanan, menawar barang di Myeongdong, dan bertanya arah ke stasiun subway terdekat. Praktis dan langsung bisa diterapkan."
  },
  {
    id: 4,
    title: "Masterclass IELTS (Target Skor 7.0+)",
    instructor: "Dr. Sarah Jenkins",
    rating: 4.6,
    reviews: "6.2k siswa",
    price: "Rp 350.000",
    image: "https://images.unsplash.com/photo-1527866959252-deab85ef7d1b?auto=format&fit=crop&w=500&q=80",
    badge: null,
    description: "Persiapkan diri Anda untuk menembus universitas luar negeri! Kursus intensif ini membedah strategi rahasia untuk bagian Writing dan Speaking IELTS agar Anda bisa mencapai band score 7.0 ke atas."
  },
  {
    id: 5,
    title: "Bahasa Mandarin Dasar untuk Perdagangan",
    instructor: "Li Wei",
    rating: 4.9,
    reviews: "16.7k siswa",
    price: "Rp 199.000",
    image: "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=500&q=80",
    badge: "Tren",
    badgeColor: "bg-rose-100 text-rose-800",
    description: "Fokus pada kosakata dan frasa esensial untuk berbisnis dan bernegosiasi dengan pemasok (supplier) di Tiongkok. Sangat berguna bagi para importir pemula atau pengusaha dropship."
  }
];

// --- INTERFACE UNTUK TYPESCRIPT ---
type Course = typeof courses[0];

const CoursesPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("Populer");
  // State untuk mengontrol Modal Detail Kursus
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  return (
    <div className="bg-[#F8FAFC] min-h-screen pt-20 pb-20 md:pb-0 font-sans selection:bg-cyan-200 selection:text-cyan-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        
        {/* =========================================
            BAGIAN HERO BANNER
            ========================================= */}
        <div className="bg-gradient-to-r from-[#007074] to-[#005C60] rounded-[2rem] p-8 md:p-12 mb-10 text-white relative overflow-hidden shadow-xl shadow-teal-900/10">
          {/* Ornamen Latar Belakang */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/4"></div>
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-orange-400 rounded-full blur-3xl opacity-20 translate-y-1/2"></div>
          
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-md">Kuasai Bahasa Baru Hari Ini</h1>
            <p className="text-cyan-50 mb-8 font-medium text-sm md:text-base opacity-90 leading-relaxed">
              Bergabunglah dengan jutaan pelajar lainnya. Temukan kursus interaktif yang dirancang langsung oleh para ahli bahasa untuk membantu Anda fasih lebih cepat.
            </p>
            
            {/* Kotak Pencarian */}
            <div className="flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2.5 w-full max-w-xl shadow-lg transition-all focus-within:bg-white/20">
              <div className="pl-3 pr-2 text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              </div>
              <input 
                type="text" 
                placeholder="Apa yang ingin Anda pelajari?" 
                className="w-full bg-transparent border-none text-white placeholder-white/80 outline-none px-2 text-sm font-medium"
              />
              <button className="bg-orange-400 hover:bg-orange-500 text-white font-extrabold py-3 px-6 rounded-xl text-sm transition-transform active:scale-95 shadow-md ml-2 whitespace-nowrap">
                Cari Kursus
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* =========================================
              SIDEBAR KIRI (FILTER)
              ========================================= */}
          <aside className="w-full lg:w-64 flex-shrink-0 flex flex-col gap-8">
            
            {/* Filter Tingkat Kesulitan */}
            <div className="bg-white p-6 rounded-[1.5rem] shadow-sm border border-slate-100">
              <h3 className="font-extrabold text-slate-800 text-lg mb-4 flex items-center gap-2">
                <span className="text-cyan-500">📊</span> Tingkat Kesulitan
              </h3>
              <div className="flex flex-col gap-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500" />
                  <span className="text-sm font-bold text-slate-600 group-hover:text-[#007074] transition-colors">Pemula (A1-A2)</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500" />
                  <span className="text-sm font-bold text-slate-600 group-hover:text-[#007074] transition-colors">Menengah (B1-B2)</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500" />
                  <span className="text-sm font-bold text-slate-600 group-hover:text-[#007074] transition-colors">Mahir (C1-C2)</span>
                </label>
              </div>
            </div>

            {/* Filter Pilihan Bahasa */}
            <div className="bg-white p-6 rounded-[1.5rem] shadow-sm border border-slate-100">
              <h3 className="font-extrabold text-slate-800 text-lg mb-4 flex items-center gap-2">
                <span className="text-orange-400">🌍</span> Pilih Bahasa
              </h3>
              <div className="flex flex-col gap-3">
                {['Bahasa Inggris', 'Bahasa Jepang', 'Bahasa Korea', 'Bahasa Mandarin', 'Bahasa Prancis'].map((lang, idx) => (
                  <label key={lang} className="flex items-center gap-3 cursor-pointer group">
                    <input type="radio" name="language" defaultChecked={idx === 0} className="w-4 h-4 border-slate-300 text-cyan-600 focus:ring-cyan-500" />
                    <span className="text-sm font-bold text-slate-600 group-hover:text-[#007074] transition-colors">{lang}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Kotak Promo Sidebar */}
            <div className="bg-gradient-to-b from-slate-50 to-slate-100 rounded-[1.5rem] p-6 border border-slate-200 mt-2 text-center shadow-inner relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-200 rounded-full blur-xl opacity-20 -mr-10 -mt-10 group-hover:opacity-50 transition-opacity"></div>
              <h4 className="font-extrabold text-slate-800 text-sm mb-2 relative z-10">Bingung Mulai Dari Mana?</h4>
              <p className="text-xs text-slate-500 mb-5 font-medium leading-relaxed relative z-10">Ikuti tes penempatan singkat kami untuk mengetahui level Anda secara akurat.</p>
              <button onClick={() => window.location.href = '/learning'} className="w-full bg-white text-[#007074] border border-slate-200 font-extrabold py-3 rounded-xl text-xs hover:bg-cyan-50 hover:border-cyan-200 transition-all shadow-sm active:scale-95 relative z-10">
                Mulai Tes Gratis
              </button>
            </div>
          </aside>

          {/* =========================================
              KONTEN UTAMA (DAFTAR KURSUS)
              ========================================= */}
          <main className="flex-1">
            
            {/* Tombol Kategori Dinamis */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              {categories.map((cat) => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs font-extrabold transition-all duration-300 shadow-sm ${
                    activeCategory === cat 
                      ? "bg-[#007074] text-white border-transparent scale-105 shadow-md shadow-teal-900/20" 
                      : "bg-white border border-slate-200 text-slate-500 hover:text-[#007074] hover:bg-cyan-50 hover:border-cyan-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid Kartu Kursus */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {courses.map((course) => (
                <div 
                  key={course.id} 
                  onClick={() => setSelectedCourse(course)} // KLIK MEMBUKA POPUP
                  className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col cursor-pointer"
                >
                  {/* Thumbnail Gambar */}
                  <div className="relative h-44 overflow-hidden bg-slate-200">
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    
                    {course.badge && (
                      <span className={`absolute top-4 left-4 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider shadow-sm z-10 ${course.badgeColor}`}>
                        {course.badge}
                      </span>
                    )}
                  </div>
                  
                  {/* Konten Kartu */}
                  <div className="p-5 flex flex-col flex-1 relative bg-white">
                    <h3 className="font-extrabold text-slate-800 text-sm leading-relaxed mb-2 line-clamp-2 group-hover:text-[#007074] transition-colors">{course.title}</h3>
                    <p className="text-xs font-bold text-slate-400 mb-3 flex items-center gap-1.5">
                      <span className="text-slate-300">👤</span> {course.instructor}
                    </p>
                    
                    {/* Bintang & Rating */}
                    <div className="flex items-center gap-1 mb-5">
                      <div className="flex text-amber-400 text-[10px]">
                        ★★★★★
                      </div>
                      <span className="text-xs font-black text-slate-700 ml-1">{course.rating}</span>
                      <span className="text-[10px] text-slate-400 font-bold">({course.reviews})</span>
                    </div>
                    
                    {/* Harga & Tombol Keranjang */}
                    <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100 border-dashed">
                      <span className={`font-black text-lg tracking-tight ${course.price === 'Gratis' ? 'text-amber-500' : 'text-[#007074]'}`}>
                        {course.price}
                      </span>
                      <button className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 group-hover:bg-orange-400 group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Kartu Khusus Permintaan Kursus (CTA) */}
              <div className="bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-3xl p-6 shadow-md flex flex-col items-center justify-center text-center relative overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-indigo-400/30">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="relative z-10 w-full">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-5 mx-auto text-white shadow-inner">
                    <span className="text-2xl drop-shadow-md">💡</span>
                  </div>
                  <h3 className="font-extrabold text-white text-lg mb-2">Tidak menemukan yang dicari?</h3>
                  <p className="text-indigo-100 text-xs font-medium leading-relaxed mb-6 px-2">
                    Ajukan bahasa atau topik spesifik yang Anda butuhkan kepada instruktur global kami.
                  </p>
                  <button className="w-full bg-white text-indigo-700 font-extrabold py-3.5 rounded-xl text-sm hover:bg-indigo-50 transition-colors shadow-lg active:scale-95">
                    Ajukan Kursus Baru
                  </button>
                </div>
              </div>

            </div>

            {/* =========================================
                NAVIGASI HALAMAN (PAGINATION)
                ========================================= */}
            <div className="flex justify-center items-center gap-2 mt-12">
              <button className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 bg-white hover:bg-slate-50 hover:text-slate-600 transition-colors font-bold shadow-sm border border-slate-200">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>
              <button className="w-10 h-10 rounded-xl flex items-center justify-center text-white bg-[#007074] shadow-md font-extrabold">1</button>
              <button className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 bg-white hover:bg-slate-50 transition-colors font-bold shadow-sm border border-slate-200">2</button>
              <button className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 bg-white hover:bg-slate-50 transition-colors font-bold shadow-sm border border-slate-200">3</button>
              <span className="text-slate-400 mx-1 font-bold">...</span>
              <button className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 bg-white hover:bg-slate-50 transition-colors font-bold shadow-sm border border-slate-200">12</button>
              <button className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 bg-white hover:bg-slate-50 hover:text-slate-600 transition-colors font-bold shadow-sm border border-slate-200">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
            </div>

          </main>
        </div>
      </div>

      {/* =========================================
          MODAL POPUP DETAIL KURSUS
          ========================================= */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4 transition-all opacity-100">
          <div className="bg-white w-full max-w-2xl rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row transform transition-all scale-100 max-h-[90vh]">
            
            {/* Bagian Kiri: Gambar Cover (Khusus Desktop Lebar) */}
            <div className="w-full md:w-2/5 h-48 md:h-auto relative">
              <img src={selectedCourse.image} alt={selectedCourse.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-900/80 to-transparent"></div>
              
              {/* Tombol Tutup (Di atas gambar) */}
              <button 
                onClick={() => setSelectedCourse(null)}
                className="absolute top-4 left-4 w-8 h-8 flex items-center justify-center rounded-full bg-black/30 backdrop-blur-md hover:bg-white/20 text-white transition-colors border border-white/20"
              >
                ✕
              </button>
            </div>

            {/* Bagian Kanan: Konten Detail */}
            <div className="w-full md:w-3/5 p-8 overflow-y-auto flex flex-col">
              {selectedCourse.badge && (
                <span className={`inline-block px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider mb-4 w-max ${selectedCourse.badgeColor}`}>
                  {selectedCourse.badge}
                </span>
              )}
              
              <h2 className="text-2xl font-extrabold text-slate-800 leading-snug mb-2">{selectedCourse.title}</h2>
              <p className="text-sm font-bold text-[#007074] mb-6 border-b border-slate-100 pb-4">
                👨‍🏫 Instruktur: <span className="text-slate-600">{selectedCourse.instructor}</span>
              </p>

              <h4 className="font-extrabold text-slate-800 text-sm mb-2">Tentang Kursus Ini</h4>
              <p className="text-slate-500 text-sm leading-relaxed mb-8">
                {selectedCourse.description}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                  <div className="text-amber-500 text-lg mb-1">⭐ {selectedCourse.rating}</div>
                  <div className="text-xs font-bold text-slate-500">Rating Siswa</div>
                </div>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                  <div className="text-cyan-500 text-lg mb-1">🎓 {selectedCourse.reviews.split(' ')[0]}</div>
                  <div className="text-xs font-bold text-slate-500">Total Siswa</div>
                </div>
              </div>

              <div className="mt-auto flex items-center justify-between pt-4">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Biaya</p>
                  <span className={`font-black text-2xl ${selectedCourse.price === 'Gratis' ? 'text-amber-500' : 'text-slate-800'}`}>
                    {selectedCourse.price}
                  </span>
                </div>
                
                <button className="bg-[#007074] hover:bg-teal-700 text-white font-extrabold py-3.5 px-6 rounded-xl transition-all shadow-lg shadow-teal-900/20 active:scale-95">
                  Mulai Belajar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoursesPage;