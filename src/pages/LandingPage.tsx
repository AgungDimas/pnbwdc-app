import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="bg-[#FAFAFB] min-h-screen pb-20 font-sans overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-20">
        
        {/* =========================================
            1. HERO SECTION
            ========================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          
          <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-300 rounded-full blur-[100px] opacity-30 -z-10"></div>
          
          <div data-aos="fade-right" data-aos-duration="1000">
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

          <div className="relative" data-aos="fade-left" data-aos-duration="1200" data-aos-delay="200">
            <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-4 shadow-2xl border border-white/40 relative transform transition-transform duration-700 hover:-translate-y-2">
              
              <div className="absolute -top-6 left-6 bg-white/90 backdrop-blur-md border border-orange-100 text-orange-600 px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 shadow-xl z-20" data-aos="zoom-in" data-aos-delay="600">
                <span className="text-xl animate-pulse">🔥</span> Bonus Streak!
              </div>
              
              <div className="bg-[#002b2f] rounded-[2rem] h-[350px] md:h-[450px] w-full flex items-center justify-center overflow-hidden relative shadow-inner">
                {/* Gambar Hero menggunakan path absolute */}
                <img 
                  src="./images/globenew.jpg" 
                  alt="Hennesey AI Globe" 
                  className="absolute inset-0 w-full h-full object-cover hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-cyan-900/10 mix-blend-overlay pointer-events-none"></div>
              </div>

              <div className="absolute -bottom-6 right-6 bg-white/90 backdrop-blur-md border border-slate-100 shadow-2xl rounded-2xl p-4 flex items-center gap-4 z-20" data-aos="zoom-in" data-aos-delay="800">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-2xl text-white shadow-inner">🤖</div>
                <div>
                  <p className="text-xs text-slate-400 font-extrabold uppercase tracking-wider">Tutor AI</p>
                  <p className="text-sm font-extrabold text-slate-800">"Hallo, Let's learn your language!"</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================
            2. TRUSTED BY SECTION (Carousel)
            ========================================= */}
        <div className="mt-24 bg-white rounded-[2rem] shadow-sm border border-slate-100 p-6 md:p-8 md:py-10 relative overflow-hidden" data-aos="fade-up">
          
          <style>
            {`
              @keyframes scroll-logos {
                0% { transform: translateX(0); }
                100% { transform: translateX(-100%); }
              }
              .animate-logo-scroll {
                display: flex;
                width: max-content;
                animation: scroll-logos 25s linear infinite;
              }
            `}
          </style>

          <div className="text-center mb-8 md:mb-10 relative z-10">
            <p className="text-xs md:text-sm font-extrabold text-slate-400 uppercase tracking-widest">
              Dipercayai Oleh <span className="text-cyan-500">Platform Pembelajaran</span> Terbaik di Dunia
            </p>
          </div>

          <div className="relative w-full flex items-center overflow-hidden py-6 md:py-8">
            
            {/* Efek pudar kiri-kanan */}
            <div className="absolute top-0 left-0 w-8 md:w-24 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 w-8 md:w-24 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>

            <div className="animate-logo-scroll items-center gap-16 md:gap-32 pr-16 md:pr-32">
              
              {/* === SET PERTAMA === */}
              {/* BATCH 1 */}
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/duolingo-logo-brand-2.png" alt="Duolingo" className="h-12 md:h-16 w-auto object-contain" />
              </div>
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/busuu-brand-logo-removebg-preview2.png" alt="Busuu" className="h-6 md:h-10 w-auto object-contain transform scale-125 md:scale-150" />
              </div>
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/loecsen-brand-logo-removebg-preview.png" alt="Loecsen" className="h-6 md:h-10 w-auto object-contain transform scale-125 md:scale-150" />
              </div>
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/britishcouncillogo.png" alt="British Council" className="h-6 md:h-10 w-auto object-contain transform scale-125 md:scale-150" />
              </div>
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/open-culture.png" alt="Open Culture" className="h-6 md:h-10 w-auto object-contain transform scale-125 md:scale-150" />
              </div>
              
              {/* BATCH 2 */}
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/duolingo-logo-brand-2.png" alt="Duolingo" className="h-12 md:h-16 w-auto object-contain" />
              </div>
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/busuu-brand-logo-removebg-preview2.png" alt="Busuu" className="h-6 md:h-10 w-auto object-contain transform scale-125 md:scale-150" />
              </div>
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/loecsen-brand-logo-removebg-preview.png" alt="Loecsen" className="h-6 md:h-10 w-auto object-contain transform scale-125 md:scale-150" />
              </div>
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/open-culture.png" alt="Open Culture" className="h-6 md:h-10 w-auto object-contain transform scale-125 md:scale-150" />
              </div>


              {/* === SET KEDUA (Duplikat persis 100% dari Set Pertama di atas) === */}
              {/* BATCH 1 */}
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/duolingo-logo-brand-2.png" alt="Duolingo" className="h-12 md:h-16 w-auto object-contain" />
              </div>
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/busuu-brand-logo-removebg-preview2.png" alt="Busuu" className="h-6 md:h-10 w-auto object-contain transform scale-125 md:scale-150" />
              </div>
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/loecsen-brand-logo-removebg-preview.png" alt="Loecsen" className="h-6 md:h-10 w-auto object-contain transform scale-125 md:scale-150" />
              </div>
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/britishcouncillogo.png" alt="British Council" className="h-6 md:h-10 w-auto object-contain transform scale-125 md:scale-150" />
              </div>
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/open-culture.png" alt="Open Culture" className="h-6 md:h-10 w-auto object-contain transform scale-125 md:scale-150" />
              </div>

              {/* BATCH 2 */}
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/duolingo-logo-brand-2.png" alt="Duolingo" className="h-12 md:h-16 w-auto object-contain" />
              </div>
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/busuu-brand-logo-removebg-preview2.png" alt="Busuu" className="h-6 md:h-10 w-auto object-contain transform scale-125 md:scale-150" />
              </div>
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/loecsen-brand-logo-removebg-preview.png" alt="Loecsen" className="h-6 md:h-10 w-auto object-contain transform scale-125 md:scale-150" />
              </div>
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/britishcouncillogo.png" alt="British Council" className="h-6 md:h-10 w-auto object-contain transform scale-125 md:scale-150" />
              </div>
              <div className="shrink-0 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 cursor-pointer transition-all duration-300">
                <img src="./images/brand/open-culture.png" alt="Open Culture" className="h-6 md:h-10 w-auto object-contain transform scale-125 md:scale-150" />
              </div>
            </div>
          </div>
        </div>

        {/* =========================================
            3. LAYANAN UNGGULAN
            ========================================= */}
        <div className="mt-32">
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
              {/* Efek Glow Latar */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-400 blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
              {/* Garis Animasi Bawah */}
              <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-cyan-400 to-[#007074] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              
              {/* Ikon Dinamis */}
              <img src="./images/globenew.jpg" alt="Tutor AI" className="w-16 h-16 bg-gradient-to-br from-cyan-50 to-cyan-100 border border-cyan-100 text-cyan-600 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 relative z-10">
                
              </img>
              
              <h3 className="text-2xl font-extrabold text-slate-800 mb-3 group-hover:text-[#007074] transition-colors duration-300 relative z-10">Tutor AI Cerdas</h3>
              <p className="text-slate-500 mb-8 leading-relaxed flex-1 relative z-10">Simulasi percakapan dunia nyata dengan umpan balik instan untuk tata bahasa dan pelafalan tanpa rasa canggung.</p>
              
              <Link to="/learning" className="text-[#007074] font-extrabold flex items-center gap-2 group-hover:gap-4 transition-all mt-auto w-max bg-cyan-50 hover:bg-cyan-100 px-5 py-2.5 rounded-xl relative z-10">
                Coba Sekarang <span>→</span>
              </Link>
            </div>

            {/* --- KARTU 2: KOMUNITAS --- */}
            <div className="bg-white rounded-[2rem] p-8 shadow-md hover:shadow-2xl border border-slate-100 hover:border-cyan-200 relative overflow-hidden group transition-all duration-500 transform hover:-translate-y-2 flex flex-col" data-aos="fade-up" data-aos-delay="200">
              {/* Efek Glow Latar */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-400 blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
              {/* Garis Animasi Bawah */}
              <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-cyan-400 to-[#007074] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              
              {/* Ikon Dinamis */}
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-50 to-cyan-100 border border-cyan-100 text-cyan-600 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 relative z-10">
                🌍
              </div>
              
              <h3 className="text-2xl font-extrabold text-slate-800 mb-3 group-hover:text-[#007074] transition-colors duration-300 relative z-10">Komunitas Global</h3>
              <p className="text-slate-500 mb-8 leading-relaxed flex-1 relative z-10">Bergabung dengan forum diskusi interaktif dan praktik langsung bersama partner belajar dari berbagai negara.</p>
              
              <Link to="/community" className="text-[#007074] font-extrabold flex items-center gap-2 group-hover:gap-4 transition-all mt-auto w-max bg-cyan-50 hover:bg-cyan-100 px-5 py-2.5 rounded-xl relative z-10">
                Jelajahi Komunitas <span>→</span>
              </Link>
            </div>

            {/* --- KARTU 3: PERINGKAT --- */}
            <div className="bg-white rounded-[2rem] p-8 shadow-md hover:shadow-2xl border border-slate-100 hover:border-cyan-200 relative overflow-hidden group transition-all duration-500 transform hover:-translate-y-2 flex flex-col" data-aos="fade-up" data-aos-delay="300">
              {/* Efek Glow Latar */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-400 blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity duration-700"></div>
              {/* Garis Animasi Bawah */}
              <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-cyan-400 to-[#007074] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              
              {/* Ikon Dinamis */}
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-50 to-cyan-100 border border-cyan-100 text-cyan-600 rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 relative z-10">
                🏆
              </div>
              
              <h3 className="text-2xl font-extrabold text-slate-800 mb-3 group-hover:text-[#007074] transition-colors duration-300 relative z-10">Sistem Peringkat</h3>
              <p className="text-slate-500 mb-8 leading-relaxed flex-1 relative z-10">Pertahankan <b>Streak</b> harian, kumpulkan Poin Energi (⚡), dan bersaing di papan peringkat global untuk memacu motivasi.</p>
              
              <Link to="/rank" className="text-[#007074] font-extrabold flex items-center gap-2 group-hover:gap-4 transition-all mt-auto w-max bg-cyan-50 hover:bg-cyan-100 px-5 py-2.5 rounded-xl relative z-10">
                Lihat Peringkat <span>→</span>
              </Link>
            </div>

          </div>
        </div>

        {/* =========================================
            4. TENTANG KAMI (ABOUT US)
            ========================================= */}
        <div className="mt-32 mb-10" data-aos="fade-up">
          <div className="bg-gradient-to-br from-[#002b2f] via-[#004d52] to-cyan-900 rounded-[2.5rem] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden shadow-2xl border border-cyan-800/50">
            
            <div className="absolute -top-24 -left-24 w-72 h-72 bg-cyan-500 rounded-full blur-[120px] opacity-30 pointer-events-none"></div>
            
            <div className="w-full md:w-1/2 relative z-10" data-aos="fade-right" data-aos-delay="200">
              <div className="aspect-square max-w-md mx-auto relative">
                {/* Gambar About menggunakan path absolute */}
                <img 
                  src="./images/HLE_Logos-removebg-preview.png" 
                  alt="Tentang Hennesey" 
                  className="w-full h-full object-contain brightness-0 invert opacity-90 drop-shadow-[0_0_30px_rgba(6,182,212,0.5)]" 
                />
              </div>
            </div>

            <div className="w-full md:w-1/2 relative z-10 text-center md:text-left" data-aos="fade-left" data-aos-delay="300">
              <div className="inline-block px-4 py-1.5 bg-cyan-500/20 border border-cyan-400/30 text-cyan-100 rounded-full text-xs font-extrabold uppercase tracking-widest mb-6 backdrop-blur-md">
                Tentang Hennesey
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                Membentuk Masa Depan <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-teal-200">Pendidikan Bahasa</span>
              </h2>
              <p className="text-teal-50/80 text-lg leading-relaxed mb-8">
                Hennesey Learning Education (HLE) dibangun untuk kenyamanan user dengan sebuah visi besar: Menghancurkan batasan bahasa melalui perpaduan teknologi <b>Artificial Intelligence</b> dan interaksi manusia. Kami merancang sebuah kampus digital di mana proses belajar tidak lagi membosankan, melainkan sebuah petualangan interaktif yang menghubungkan Anda dengan seluruh dunia.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                 <Link to="/community" className="bg-cyan-500 hover:bg-cyan-400 text-white px-8 py-3.5 rounded-full font-bold transition-all shadow-lg shadow-cyan-500/30 hover:scale-105 text-center">
                  Bergabung Sekarang
                </Link>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default LandingPage;