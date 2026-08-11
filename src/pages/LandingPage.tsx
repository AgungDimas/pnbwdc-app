import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="bg-[#EBF4F6] min-h-screen font-sans overflow-hidden selection:bg-cyan-200 selection:text-cyan-900">
      
      {/* =========================================
          1. HERO SECTION (DARK THEME SESUAI FOTO)
          ========================================= */}
      <div className="bg-[#003B40] pt-32 pb-48 px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Ornamen Latar Belakang Hero */}
        <div className="absolute top-10 left-10 w-96 h-96 bg-[#007074] rounded-full blur-[120px] opacity-60 pointer-events-none"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-teal-500 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          
          {/* --- HERO TEXT (KIRI) --- */}
          <div data-aos="fade-right" data-aos-duration="1000">
            <h1 className="text-5xl lg:text-[4rem] font-extrabold text-white leading-[1.1] mb-6 tracking-tight drop-shadow-md">
              Kuasai Berbagai <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-teal-100">
                Bahasa
              </span>, Terhubung <br /> dengan Dunia.
            </h1>
            
            <p className="text-lg text-teal-50/80 mb-10 max-w-lg leading-relaxed font-medium">
              Mulai perjalanan belajar bahasa Anda bersama Platform Hennesey, yang terpercaya dirancang untuk melatih percakapan, tata bahasa, dan pelafalan menjadi jauh lebih mudah.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Link to="/learning" className="bg-white text-[#003B40] hover:bg-cyan-50 px-8 py-4 rounded-xl font-extrabold transition-all w-full sm:w-auto text-center shadow-lg hover:shadow-cyan-500/20 active:scale-95">
                Mulai Belajar Gratis
              </Link>
              <Link to="/courses" className="text-white border border-white/30 hover:bg-white/10 hover:border-white px-8 py-4 rounded-xl font-extrabold transition-all w-full sm:w-auto text-center active:scale-95">
                Jelajahi Kursus
              </Link>
            </div>
          </div>

          {/* --- HERO IMAGE & GLASS CARDS (KANAN) --- */}
          <div className="relative" data-aos="fade-up" data-aos-duration="1200" data-aos-delay="200">
            
            {/* Gambar Utama */}
            <div className="relative rounded-[2.5rem] h-[400px] md:h-[500px] w-full flex items-center justify-center overflow-hidden shadow-2xl border-4 border-white/10">
              <img 
                src="./images/globenew.jpg" 
                alt="Hennesey AI" 
                className="absolute inset-0 w-full h-full object-cover hover:scale-110 transition-transform duration-1000" 
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#003B40]/60 to-transparent mix-blend-multiply pointer-events-none"></div>
            </div>

            {/* Kartu Floating 1: Rating (Seperti di Referensi) */}
            <div className="absolute top-10 -right-4 md:-right-10 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-xl z-20 animate-bounce-slow" style={{ animationDuration: '3s' }}>
              <div className="text-3xl font-black text-white mb-1">5.0</div>
              <div className="flex text-amber-400 text-sm mb-2">
                {/* SVG Bintang Solid */}
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              </div>
              <p className="text-[10px] text-teal-50 font-medium leading-tight max-w-[100px]">Dipercaya oleh pengguna global.</p>
            </div>

            {/* Kartu Floating 2: Info AI (Menggunakan SVG Robot) */}
            <div className="absolute bottom-10 -left-4 md:-left-12 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl shadow-xl z-20 flex items-center gap-4 hover:bg-white/20 transition-colors cursor-default">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-300 to-teal-400 rounded-xl flex items-center justify-center text-teal-900 shadow-inner">
                {/* SVG Robot Icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 8V4H8"/>
                  <rect width="16" height="12" x="4" y="8" rx="2"/>
                  <path d="M2 14h2"/>
                  <path d="M20 14h2"/>
                  <path d="M15 13v2"/>
                  <path d="M9 13v2"/>
                </svg>
              </div>
              <div>
                <p className="text-sm font-extrabold text-white leading-tight mb-0.5">Edukasi AI Pintar</p>
                <p className="text-[10px] text-teal-50 max-w-[140px] leading-tight">Membantu Anda terhubung lancar layaknya penutur asli.</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* =========================================
          2. STATS & TRUSTED BY SECTION (Lengkung Overlap)
          ========================================= */}
      <div className="bg-[#EBF4F6] rounded-t-[3rem] -mt-12 relative z-20 pt-16 pb-20 px-4 sm:px-6 lg:px-8 border-t border-white/50">
        <div className="max-w-7xl mx-auto">
          
          {/* --- ROW STATISTIK --- */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 mb-16" data-aos="fade-up">
            <div className="lg:w-1/3 text-center lg:text-left">
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#003B40] leading-tight mb-4">
                Platform terpercaya Anda untuk belajar bahasa.
              </h2>
              <p className="text-slate-600 font-medium">
                Dari pemula hingga mahir, belajarlah membaca, merangkai kalimat, dan memahami budaya dengan panduan AI.
              </p>
            </div>
            
            <div className="lg:w-2/3 flex flex-wrap justify-center lg:justify-end gap-10 md:gap-16">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-black text-[#007074] mb-2">3K+</div>
                <div className="text-xs md:text-sm font-bold text-slate-500 uppercase tracking-widest">Pelajar<br/>Seluruh Dunia</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-black text-[#007074] mb-2">400+</div>
                <div className="text-xs md:text-sm font-bold text-slate-500 uppercase tracking-widest">Sesi Aktif<br/>Setiap Hari</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-black text-[#007074] mb-2">50+</div>
                <div className="text-xs md:text-sm font-bold text-slate-500 uppercase tracking-widest">Pilihan<br/>Bahasa</div>
              </div>
            </div>
          </div>
          

          {/* --- CAROUSEL LOGO TRUSTED --- */}
          <style>
            {`
              @keyframes scroll-logos {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .animate-logo-scroll {
                display: flex;
                width: 200%;
                animation: scroll-logos 25s linear infinite;
              }
              .animate-logo-scroll:hover {
                animation-play-state: play;
              }
            `}
          </style>

          <div className="relative w-full overflow-hidden py-8 border-y border-cyan-900/10" data-aos="fade-in">
            {/* Efek Gradien Pudar Kiri & Kanan */}
            <div className="absolute top-0 left-0 w-16 md:w-32 h-full bg-gradient-to-r from-[#EBF4F6] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-16 md:w-32 h-full bg-gradient-to-l from-[#EBF4F6] to-transparent z-10 pointer-events-none"></div>

            <div className="animate-logo-scroll items-center">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex items-center gap-14 md:gap-24 px-7 md:px-12 shrink-0">
                  
                  {/* Duolingo */}
                  <div className="flex items-center justify-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                    <img src="./images/brand/duolingo-logo-brand-2.png" alt="Duolingo" className="h-12 md:h-14 w-auto max-w-none object-contain" />
                  </div>
                  
                  {/* Busuu */}
                  <div className="flex items-center justify-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                    <img src="./images/brand/busuu-brand-logo-removebg-preview2.png" alt="Busuu" className="h-8 md:h-10 w-auto max-w-none object-contain transform scale-125" />
                  </div>
                  
                  {/* Loecsen */}
                  <div className="flex items-center justify-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                    <img src="./images/brand/loecsen-brand-logo-removebg-preview.png" alt="Loecsen" className="h-8 md:h-10 w-auto max-w-none object-contain transform scale-125" />
                  </div>
                  
                  {/* British Council */}
                  <div className="flex items-center justify-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                    <img src="./images/brand/britishcouncillogo.png" alt="British Council" className="h-8 md:h-10 w-auto max-w-none object-contain transform scale-125" />
                  </div>
                  
                  {/* Open Culture */}
                  <div className="flex items-center justify-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                    <img src="./images/brand/open-culture.png" alt="Open Culture" className="h-8 md:h-10 w-auto max-w-none object-contain transform scale-125" />
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =========================================
          3. LAYANAN UNGGULAN (DENGAN Ikon SVG PROFESIONAL)
          ========================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center mb-16 relative" data-aos="fade-up">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-cyan-300 rounded-full blur-[100px] opacity-20 -z-10"></div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#003B40] mb-4">Layanan Unggulan Kami</h2>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium text-lg">
            Ekosistem pembelajaran terintegrasi yang dirancang khusus untuk mempercepat penguasaan bahasa Anda melalui teknologi dan interaksi sosial.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* --- KARTU 1: TUTOR AI --- */}
          <div className="bg-white rounded-[2rem] p-8 shadow-md hover:shadow-2xl border border-slate-100 hover:border-cyan-200 relative overflow-hidden group transition-all duration-500 transform hover:-translate-y-2 flex flex-col" data-aos="fade-up" data-aos-delay="100">
            <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-400 blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
            <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-cyan-400 to-[#007074] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-50 to-cyan-100 border border-cyan-100 text-cyan-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 relative z-10">
              {/* SVG Robot Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 8V4H8"/>
                <rect width="16" height="12" x="4" y="8" rx="2"/>
                <path d="M2 14h2"/>
                <path d="M20 14h2"/>
                <path d="M15 13v2"/>
                <path d="M9 13v2"/>
              </svg>
            </div>
            
            <h3 className="text-2xl font-extrabold text-slate-800 mb-3 group-hover:text-[#007074] transition-colors duration-300 relative z-10">Tutor AI Cerdas</h3>
            <p className="text-slate-500 mb-8 leading-relaxed flex-1 relative z-10">Simulasi percakapan dunia nyata dengan umpan balik instan untuk tata bahasa dan pelafalan tanpa rasa canggung.</p>
            
            <Link to="/learning" className="text-[#007074] font-extrabold flex items-center gap-2 group-hover:gap-4 transition-all mt-auto w-max bg-cyan-50 hover:bg-cyan-100 px-5 py-2.5 rounded-xl relative z-10">
              Coba Sekarang <span>→</span>
            </Link>
          </div>

          {/* --- KARTU 2: KOMUNITAS --- */}
          <div className="bg-white rounded-[2rem] p-8 shadow-md hover:shadow-2xl border border-slate-100 hover:border-cyan-200 relative overflow-hidden group transition-all duration-500 transform hover:-translate-y-2 flex flex-col" data-aos="fade-up" data-aos-delay="200">
            <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-400 blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
            <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-cyan-400 to-[#007074] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-50 to-cyan-100 border border-cyan-100 text-cyan-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 relative z-10">
              {/* SVG Globe Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="2" x2="22" y1="12" y2="12"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
            </div>
            
            <h3 className="text-2xl font-extrabold text-slate-800 mb-3 group-hover:text-[#007074] transition-colors duration-300 relative z-10">Komunitas Global</h3>
            <p className="text-slate-500 mb-8 leading-relaxed flex-1 relative z-10">Bergabung dengan forum diskusi interaktif dan praktik langsung bersama partner belajar dari berbagai negara.</p>
            
            <Link to="/community" className="text-[#007074] font-extrabold flex items-center gap-2 group-hover:gap-4 transition-all mt-auto w-max bg-cyan-50 hover:bg-cyan-100 px-5 py-2.5 rounded-xl relative z-10">
              Jelajahi Komunitas <span>→</span>
            </Link>
          </div>

          {/* --- KARTU 3: PERINGKAT --- */}
          <div className="bg-white rounded-[2rem] p-8 shadow-md hover:shadow-2xl border border-slate-100 hover:border-cyan-200 relative overflow-hidden group transition-all duration-500 transform hover:-translate-y-2 flex flex-col" data-aos="fade-up" data-aos-delay="300">
            <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-400 blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
            <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-cyan-400 to-[#007074] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-50 to-cyan-100 border border-cyan-100 text-cyan-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 relative z-10">
              {/* SVG Trophy/Medal Icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
                <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
                <path d="M4 22h16"/>
                <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/>
                <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/>
                <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
              </svg>
            </div>
            
            <h3 className="text-2xl font-extrabold text-slate-800 mb-3 group-hover:text-[#007074] transition-colors duration-300 relative z-10">Sistem Peringkat</h3>
            <p className="text-slate-500 mb-8 leading-relaxed flex-1 relative z-10">Pertahankan <b>Streak</b> harian, kumpulkan Poin Energi, dan bersaing di papan peringkat global untuk memacu motivasi.</p>
            
            <Link to="/rank" className="text-[#007074] font-extrabold flex items-center gap-2 group-hover:gap-4 transition-all mt-auto w-max bg-cyan-50 hover:bg-cyan-100 px-5 py-2.5 rounded-xl relative z-10">
              Lihat Peringkat <span>→</span>
            </Link>
          </div>

        </div>
      </div>

      {/* =========================================
          4. TENTANG KAMI (ABOUT US)
          ========================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-32 mb-10" data-aos="fade-up">
        <div className="bg-gradient-to-br from-[#003B40] via-[#004d52] to-[#007074] rounded-[2.5rem] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden shadow-2xl border border-cyan-800/50">
          
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-cyan-400 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>
          <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-teal-400 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>
          
          <div className="w-full md:w-1/2 relative z-10" data-aos="fade-right" data-aos-delay="200">
            <div className="aspect-square max-w-md mx-auto relative">
              <img 
                src="./images/HLE_Logos-removebg-preview.png" 
                alt="Tentang Hennesey" 
                className="w-full h-full object-contain brightness-0 invert opacity-90 drop-shadow-[0_0_30px_rgba(6,182,212,0.5)]" 
              />
            </div>
          </div>

          <div className="w-full md:w-1/2 relative z-10 text-center md:text-left" data-aos="fade-left" data-aos-delay="300">
            <div className="inline-block px-4 py-1.5 bg-white/10 border border-white/20 text-cyan-50 rounded-full text-xs font-extrabold uppercase tracking-widest mb-6 backdrop-blur-md">
              Tentang Hennesey
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Membentuk Masa Depan <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-teal-100">Pendidikan Bahasa</span>
            </h2>
            <p className="text-teal-50/80 text-lg leading-relaxed mb-8">
              Hennesey Learning Education (HLE) dibangun untuk kenyamanan pengguna dengan sebuah visi besar: Menghancurkan batasan bahasa melalui perpaduan teknologi <b>Artificial Intelligence</b> dan interaksi manusia. Kami merancang sebuah kampus digital di mana proses belajar tidak lagi membosankan.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Link to="/community" className="bg-white text-[#003B40] hover:bg-cyan-50 px-8 py-3.5 rounded-xl font-extrabold transition-all shadow-lg hover:shadow-white/20 active:scale-95 text-center">
                Bergabung Sekarang
              </Link>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default LandingPage;