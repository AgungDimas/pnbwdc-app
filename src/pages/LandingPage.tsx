import { Link } from 'react-router-dom';

const LandingPage = () => {
  // Data untuk Infinite Carousel (didobel agar animasinya tidak terputus)
  const carouselItems = [
    "🚀 Tutor AI Generasi Baru", "🌍 40+ Pilihan Bahasa", "⚡ Umpan Balik Instan", "🧠 Pembelajaran Adaptif", "💬 Komunitas Global",
    "🚀 Tutor AI Generasi Baru", "🌍 40+ Pilihan Bahasa", "⚡ Umpan Balik Instan", "🧠 Pembelajaran Adaptif", "💬 Komunitas Global"
  ];

  return (
    <div className="bg-[#FAFAFB] min-h-screen pb-20 font-sans overflow-hidden">
      
      {/* 
        INJEKSI CSS KHUSUS UNTUK ANIMASI KORSEL 
        (Tanpa perlu mengubah tailwind.config.js)
      */}
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-infinite-scroll {
            animation: scroll 20s linear infinite;
          }
          .animate-infinite-scroll:hover {
            animation-play-state: paused;
          }
        `}
      </style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-20">
        
        {/* HERO SECTION */} 
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          
          {/* Efek Cahaya Latar Belakang (Futuristic Glow) */}
          <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-300 rounded-full blur-[100px] opacity-30 -z-10"></div>
          
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-100 text-[#007074] font-extrabold text-xs uppercase tracking-wider mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping"></span>
              <span className="w-2 h-2 rounded-full bg-cyan-500 absolute"></span>
              <span className="ml-2">Baru: Partner Bahasa AI</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold text-[#003B40] leading-[1.1] mb-6 tracking-tight">
              Kuasai Berbagai <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007074] to-cyan-400">Bahasa</span>, Terhubung <br /> dengan Dunia.
            </h1>
            
            <p className="text-lg text-slate-500 mb-8 max-w-lg leading-relaxed font-medium">
              Belajar bahasa asing kini jauh lebih mudah. Platform kami memadukan latihan percakapan berbasis AI dengan komunitas global yang aktif untuk mempercepat kefasihan Anda.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Link to="/learning" className="bg-gradient-to-r from-[#007074] to-cyan-700 hover:from-[#005C60] hover:to-[#007074] text-white px-8 py-4 rounded-full font-bold transition-all w-full sm:w-auto text-center flex items-center justify-center gap-2 shadow-[0_10px_40px_-10px_rgba(0,112,116,0.6)] hover:scale-105 hover:shadow-[0_15px_50px_-15px_rgba(0,112,116,0.8)]">
                Mulai Belajar Gratis <span className="text-xl">→</span>
              </Link>
              <Link to="/courses" className="text-[#007074] font-bold hover:text-[#005C60] transition-colors flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-700">▶</span>
                Lihat Silabus
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-4 shadow-2xl border border-white/40 relative transform transition-transform duration-700 hover:-translate-y-2">
              
              {/* Badge Streak (Glassmorphism) */}
              <div className="absolute -top-6 left-6 bg-white/90 backdrop-blur-md border border-orange-100 text-orange-600 px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 shadow-xl z-20">
                <span className="text-xl animate-pulse">🔥</span> Bonus Streak!
              </div>
              
              {/* Gambar Hero Hennesey (BARU) */}
              <div className="bg-[#002b2f] rounded-[2rem] h-[350px] md:h-[450px] w-full flex items-center justify-center overflow-hidden relative shadow-inner">
                
                {/* Gambar AI Anda (Diubah ke object-cover agar memenuhi container) */}
                <img 
                  src="./src/assets/images/HeroGlobe.png" 
                  alt="Hennesey AI Globe" 
                  className="absolute inset-0 w-full h-full object-cover hover:scale-110 transition-transform duration-700" 
                />
                
                {/* Efek Overlay Tipis (Opsional: Agar nyambung dengan tema UI) */}
                <div className="absolute inset-0 bg-cyan-900/10 mix-blend-overlay pointer-events-none"></div>
              </div>

              {/* Badge Bawah Kanan (Glassmorphism) */}
              <div className="absolute -bottom-6 right-6 bg-white/90 backdrop-blur-md border border-slate-100 shadow-2xl rounded-2xl p-4 flex items-center gap-4 z-20">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-2xl text-white shadow-inner">🤖</div>
                <div>
                  <p className="text-xs text-slate-400 font-extrabold uppercase tracking-wider">Tutor AI</p>
                  <p className="text-sm font-extrabold text-slate-800">"Konnichiwa! Mari mengobrol."</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================
            INFINITE SCROLL CAROUSEL (FUTURISTIC)
            ========================================= */}
        <div className="mt-32 relative flex overflow-x-hidden bg-gradient-to-r from-[#003B40] to-cyan-900 py-6 transform -skew-y-2 shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20"></div>
          <div className="flex w-max animate-infinite-scroll space-x-12 px-6 items-center transform skew-y-2">
            {carouselItems.map((item, index) => (
              <span key={index} className="text-teal-100 font-extrabold text-lg tracking-widest uppercase whitespace-nowrap flex items-center gap-4">
                {item}
                <span className="text-cyan-400 text-2xl">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* FEATURES SECTION */}
        <div className="mt-32">
          <div className="text-center mb-16 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-cyan-300 rounded-full blur-[80px] opacity-20 -z-10"></div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#003B40] mb-4">Mengapa memilih Global Community?</h2>
            <p className="text-slate-500 max-w-2xl mx-auto font-medium text-lg">Pendekatan unik kami memadukan kecerdasan buatan mutakhir dengan interaksi manusia sesungguhnya untuk mempercepat proses belajar Anda.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Feature Card 1 */}
            <div className="bg-white rounded-[2rem] p-10 shadow-lg hover:shadow-2xl border border-slate-100 relative overflow-hidden group transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500 blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-100 to-blue-50 text-cyan-600 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm group-hover:scale-110 transition-transform">🤖</div>
              <h3 className="text-2xl font-extrabold text-slate-800 mb-3">AI Percakapan Pintar</h3>
              <p className="text-slate-500 mb-8 max-w-sm leading-relaxed">Latih kemampuan bicara Anda kapan saja dengan tutor AI kami. Dapatkan umpan balik instan untuk pengucapan dan tata bahasa tanpa merasa tertekan.</p>
              <Link to="/learning" className="text-[#007074] font-extrabold flex items-center gap-2 group-hover:gap-4 transition-all">
                Coba Fitur AI <span>→</span>
              </Link>
            </div>

            {/* Feature Card 2 */}
            <div className="bg-white rounded-[2rem] p-10 shadow-lg hover:shadow-2xl border border-slate-100 relative overflow-hidden group transition-all duration-300">
               <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500 blur-[80px] opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>
              <div className="w-16 h-16 bg-gradient-to-br from-orange-100 to-red-50 text-orange-600 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm group-hover:scale-110 transition-transform">👥</div>
              <h3 className="text-2xl font-extrabold text-slate-800 mb-3">Komunitas Seluruh Dunia</h3>
              <p className="text-slate-500 mb-8 max-w-sm leading-relaxed">Terhubung langsung dengan penutur asli dan sesama pelajar lainnya di ruang belajar interaktif yang termoderasi dengan baik.</p>
              <div className="flex -space-x-4 mt-auto pt-4">
                <div className="w-12 h-12 rounded-full bg-slate-200 border-4 border-white flex items-center justify-center text-xl shadow-md z-30">👨‍</div>
                <div className="w-12 h-12 rounded-full bg-slate-300 border-4 border-white flex items-center justify-center text-xl shadow-md z-20">👩‍</div>
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#007074] to-cyan-600 border-4 border-white flex items-center justify-center text-sm font-bold text-white shadow-md z-10">+5M</div>
              </div>
            </div>
          </div>
        </div>

        {/* BANNER SECTION */}
        <div className="mt-24 bg-gradient-to-br from-[#003B40] via-[#007074] to-cyan-800 rounded-[2.5rem] p-8 md:p-14 flex flex-col md:flex-row justify-between items-center relative overflow-hidden shadow-2xl">
          {/* Abstract Glow Elements */}
          <div className="absolute top-0 left-0 w-full h-full opacity-30" style={{ backgroundImage: 'radial-gradient(circle at center, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
          <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-cyan-400 rounded-full blur-[100px] opacity-40"></div>

          <div className="relative z-10 max-w-lg mb-8 md:mb-0">
            <div className="inline-block px-4 py-1.5 bg-white/10 border border-white/20 text-cyan-100 rounded-full text-xs font-extrabold uppercase tracking-widest mb-6 backdrop-blur-md shadow-inner">
              🎓 Sertifikasi Resmi
            </div>
            <h2 className="text-4xl font-extrabold text-white mb-6">Kursus Bersertifikat</h2>
            <p className="text-teal-100 text-lg leading-relaxed">Ikuti kurikulum terstruktur yang dirancang oleh para ahli linguistik. Dapatkan sertifikat yang diakui secara global setelah menyelesaikan kursus.</p>
          </div>
          <div className="relative z-10 bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl w-full md:w-80 shadow-[0_20px_50px_rgba(0,0,0,0.3)] transform hover:scale-105 transition-transform duration-500">
             <div className="w-full h-5 bg-white/20 rounded-full mb-4 overflow-hidden">
               <div className="w-3/4 h-full bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full animate-pulse"></div>
             </div>
             <div className="w-2/3 h-4 bg-white/10 rounded-full mb-8"></div>
             <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full absolute -bottom-4 -right-4 flex items-center justify-center text-white font-extrabold text-xl border-4 border-[#005C60] shadow-xl hover:rotate-12 transition-transform">✓</div>
          </div>
        </div>

        {/* STATS SECTION */}
        <div className="mt-24 bg-white rounded-[2rem] shadow-sm border border-slate-100 p-12 relative overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
            <div>
              <div className="text-5xl md:text-6xl font-extrabold text-[#003B40] mb-3">40<span className="text-cyan-500">+</span></div>
              <div className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Pilihan Bahasa</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-extrabold text-[#003B40] mb-3">2M<span className="text-orange-500">+</span></div>
              <div className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Pelajar Aktif</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-extrabold text-[#003B40] mb-3">4.9<span className="text-yellow-400">★</span></div>
              <div className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Rating App Store</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-extrabold text-[#003B40] mb-3">1B<span className="text-cyan-500">+</span></div>
              <div className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Pelajaran Selesai</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LandingPage;