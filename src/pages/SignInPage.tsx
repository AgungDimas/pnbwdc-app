import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

// --- KOMPONEN IKON SVG ---
const ChatIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
  </svg>
);

const SignInPage: React.FC = () => {
  const navigate = useNavigate();

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    
    localStorage.setItem('isLoggedIn', 'true');
    window.dispatchEvent(new Event('authChange')); 

    navigate('/');
  };

  return (
    <div className="min-h-screen flex font-sans bg-white selection:bg-cyan-200 selection:text-cyan-900">
      
      {/* =========================================
          INJEKSI ANIMASI GLOBAL UNTUK HALAMAN INI
          ========================================= */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
            100% { transform: translateY(0px); }
          }
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
          
          /* Animasi Butiran Mengorbit Logo */
          @keyframes orbit1 {
            0% { transform: rotate(0deg) translateY(-35px) rotate(0deg); }
            100% { transform: rotate(360deg) translateY(-35px) rotate(-360deg); }
          }
          @keyframes orbit2 {
            0% { transform: rotate(120deg) translateY(-45px) rotate(-120deg); }
            100% { transform: rotate(480deg) translateY(-45px) rotate(-480deg); }
          }
          @keyframes orbit3 {
            0% { transform: rotate(240deg) translateY(-30px) rotate(-240deg); }
            100% { transform: rotate(600deg) translateY(-30px) rotate(-600deg); }
          }
          .orbit-1 { animation: orbit1 4s linear infinite; position: absolute; }
          .orbit-2 { animation: orbit2 6s linear infinite; position: absolute; }
          .orbit-3 { animation: orbit3 5s linear infinite; position: absolute; }
        `}
      </style>

      {/* =========================================
          BAGIAN KIRI: FORM LOGIN
          ========================================= */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 md:px-24 xl:px-32 relative">
        <div className="max-w-md w-full mx-auto mt-10 lg:mt-0">
          
          {/* Header Form */}
          <div className="mb-10 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* --- LOGO DENGAN BUTIRAN BERGERAK --- */}
            <div className="relative flex items-center justify-center lg:justify-start mb-6 w-full h-24">
              <div className="relative w-20 h-20 flex items-center justify-center">
                
                {/* Lingkaran Cahaya Lembut di Belakang Logo */}
                <div className="absolute inset-0 bg-cyan-100 rounded-full blur-xl opacity-60 animate-pulse"></div>
                
                {/* Butiran Partikel Mengorbit */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full orbit-1 shadow-[0_0_8px_rgba(6,182,212,0.8)]"></div>
                  <div className="w-1.5 h-1.5 bg-teal-500 rounded-full orbit-2 shadow-[0_0_6px_rgba(20,184,166,0.8)]"></div>
                  <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full orbit-3 shadow-[0_0_10px_rgba(52,211,153,0.8)]"></div>
                </div>

                {/* Logo HLE */}
                <img 
                  src="./images/HLE_Logo.png" 
                  alt="Hennesey Logo" 
                  className="relative z-10 w-16 h-16 object-contain drop-shadow-md animate-float items-center justify-center"
                  style={{ animationDuration: '4s' }}
                />
              </div>
            </div>
            
            <h2 className="text-3xl font-extrabold text-[#003B40] mb-2">Selamat Datang Kembali</h2>
            <p className="text-slate-500 font-medium">Silakan masukkan detail Anda untuk masuk ke akun Hennesey.</p>
          </div>

          {/* Form Input */}
          <form onSubmit={handleSignIn} className="space-y-6">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-2 uppercase tracking-wide">Alamat Email</label>
              <input 
                type="email" 
                placeholder="nama@email.com" 
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-[#007074] focus:ring-4 focus:ring-cyan-900/10 outline-none transition-all bg-slate-50 focus:bg-white text-sm font-medium text-slate-800 placeholder:text-slate-400"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-2 uppercase tracking-wide">Kata Sandi</label>
              <input 
                type="password" 
                placeholder="Masukkan kata sandi Anda" 
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-[#007074] focus:ring-4 focus:ring-cyan-900/10 outline-none transition-all bg-slate-50 focus:bg-white text-sm font-medium text-slate-800 placeholder:text-slate-400"
                required
              />
            </div>

            {/* Fitur Ekstra (Remember Me & Forgot Password) */}
            <div className="flex items-center justify-between mt-2">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-[#007074] focus:ring-[#007074] cursor-pointer" />
                <span className="text-xs font-bold text-slate-500 group-hover:text-slate-700 transition-colors select-none">Ingat saya</span>
              </label>
              <a href="#" className="text-xs font-extrabold text-[#007074] hover:text-[#005C60] transition-colors underline underline-offset-4 decoration-transparent hover:decoration-[#007074]">
                Lupa kata sandi?
              </a>
            </div>

            {/* Tombol Submit */}
            <button 
              type="submit" 
              className="w-full bg-[#007074] hover:bg-[#005C60] text-white font-extrabold py-4 rounded-2xl transition-all shadow-lg shadow-teal-900/20 active:scale-[0.98] flex justify-center items-center gap-2 mt-6"
            >
              Masuk Sekarang <span>→</span>
            </button>
          </form>

          {/* Link ke Halaman Sign Up */}
          <div className="mt-8 text-center pt-8 border-t border-slate-100">
            <p className="text-sm font-medium text-slate-500">
              Belum memiliki akun?{' '}
              <Link to="/signup" className="font-extrabold text-[#007074] hover:text-[#005C60] transition-colors underline underline-offset-4 decoration-cyan-200 hover:decoration-[#007074]">
                Daftar gratis di sini
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* =========================================
          BAGIAN KANAN: VISUAL BRANDING (Desktop Only)
          ========================================= */}
      <div className="hidden lg:flex w-1/2 bg-[#003B40] relative items-center justify-center overflow-hidden">
        
        {/* Ornamen Latar Belakang (Pola Kotak & Gradien Cahaya) */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5" style={{ backgroundImage: 'linear-gradient(#ffffff 2px, transparent 2px), linear-gradient(90deg, #ffffff 2px, transparent 2px)', backgroundSize: '40px 40px' }}></div>
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-[#007074] rounded-full blur-3xl opacity-60 pointer-events-none"></div>
        <div className="absolute -top-32 -left-32 w-[400px] h-[400px] bg-cyan-600 rounded-full blur-3xl opacity-30 pointer-events-none"></div>

        {/* Konten Promosi Interaktif */}
        <div className="relative z-10 text-center px-12 text-white max-w-lg">
          
          {/* --- KOTAK LOGO BERGERAK (Kanan) --- */}
          <div className="flex justify-center mb-10">
            <div className="w-28 h-28 bg-white/10 backdrop-blur-xl rounded-3xl flex items-center justify-center shadow-2xl border border-white/20 transform rotate-12 transition-transform duration-500 animate-float">
              <div className="relative w-20 h-20 flex items-center justify-center">
                {/* Lingkaran Cahaya Lembut di Belakang Logo */}
                <div className="absolute inset-0 bg-cyan-100 rounded-full blur-xl opacity-60 animate-pulse"></div>
                
                {/* Butiran Partikel Mengorbit */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full orbit-1 shadow-[0_0_8px_rgba(6,182,212,0.8)]"></div>
                  <div className="w-1.5 h-1.5 bg-teal-500 rounded-full orbit-2 shadow-[0_0_6px_rgba(20,184,166,0.8)]"></div>
                  <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full orbit-3 shadow-[0_0_10px_rgba(52,211,153,0.8)]"></div>
                </div>

                {/* Logo HLE */}
                <img 
                  src="./images/HLE_Logo.png" 
                  alt="Hennesey Logo" 
                  className="relative z-10 w-16 h-16 object-contain drop-shadow-md animate-float"
                  style={{ animationDuration: '4s' }}
                />
              </div>
            </div>
          </div>

          <h2 className="text-4xl lg:text-5xl font-extrabold mb-6 leading-tight drop-shadow-md">
            Terhubung Dengan<br/>Dunia Lewat Bahasa.
          </h2>
          
          <p className="text-teal-50/80 text-lg font-medium leading-relaxed mb-12">
            Lanjutkan progres belajar Anda dan kumpulkan lebih banyak Poin Energi (⚡) untuk naik ke Liga Berlian minggu ini.
          </p>
          
          {/* Elemen Testimonial / Social Proof */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-[2rem] text-left flex items-start gap-5 transform hover:-translate-y-2 transition-all cursor-default shadow-lg">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-inner border border-orange-300/50">
              <ChatIcon />
            </div>
            <div>
              <h4 className="font-extrabold text-white mb-1">"Platform pembelajaran terbaik!"</h4>
              <p className="text-sm text-cyan-100/80 font-medium leading-relaxed">
                Simulasi percakapan berbasis AI ini sangat membantu saya mempersiapkan wawancara kerja di perusahaan internasional.
              </p>
            </div>
          </div>

        </div>
      </div>
      
    </div>
  );
};

export default SignInPage;