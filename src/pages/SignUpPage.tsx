import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

// --- KOMPONEN IKON SVG ---
const RobotIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-cyan-200 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path>
  </svg>
);

const TrophyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-amber-300 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
  </svg>
);

const GlobeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-emerald-300 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle><line x1="2" x2="22" y1="12" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
  </svg>
);

const CertIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-rose-300 mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z"></path><path d="M8.21 13.89L7 23l5-3 5 3-1.21-9.12"></path>
  </svg>
);

const SignUpPage: React.FC = () => {
  const navigate = useNavigate();

  // Fungsi untuk mensimulasikan proses pendaftaran
  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    
    // LOGIKA BARU: Simpan memori login ke browser
    localStorage.setItem('isLoggedIn', 'true');
    // Beritahu Navbar bahwa status login berubah
    window.dispatchEvent(new Event('authChange')); 

    // Setelah mendaftar, langsung arahkan pengguna ke Dashboard (Learning Page)
    navigate('/signin');
  };

  return (
    <div className="min-h-screen flex font-sans bg-white selection:bg-cyan-200 selection:text-cyan-900">
      
      {/* =========================================
          BAGIAN KIRI: FORM REGISTRASI
          ========================================= */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 md:px-24 xl:px-32 relative py-12">

        <div className="max-w-md w-full mx-auto mt-6 lg:mt-0">
          <div className="mb-10 flex flex-col items-center lg:items-start text-center lg:text-left">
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

            <h2 className="text-3xl font-extrabold text-[#003B40] mb-2">Buat Akun Baru</h2>
            <p className="text-slate-500 font-medium">
              Daftar secara gratis dan mulai perjalanan bahasa Anda hari ini bersama komunitas global Hennesey.
            </p>
          </div>

          {/* Form Input */}
          <form onSubmit={handleSignUp} className="space-y-5">
            <div>
              <label className="block text-xs font-extrabold text-slate-700 mb-2 uppercase tracking-wide">Nama Lengkap</label>
              <input 
                type="text" 
                placeholder="Masukkan nama lengkap Anda" 
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-[#007074] focus:ring-4 focus:ring-cyan-900/10 outline-none transition-all bg-slate-50 focus:bg-white text-sm font-medium text-slate-800 placeholder:text-slate-400"
                required
              />
            </div>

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
                placeholder="Buat kata sandi yang kuat" 
                className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-[#007074] focus:ring-4 focus:ring-cyan-900/10 outline-none transition-all bg-slate-50 focus:bg-white text-sm font-medium text-slate-800 placeholder:text-slate-400"
                required
              />
            </div>

            {/* Checkbox Syarat & Ketentuan */}
            <div className="flex items-start gap-3 mt-4">
              <input 
                type="checkbox" 
                id="terms" 
                className="mt-1 w-4 h-4 rounded border-slate-300 text-[#007074] focus:ring-[#007074] cursor-pointer" 
                required 
              />
              <label htmlFor="terms" className="text-xs font-bold text-slate-500 leading-relaxed cursor-pointer select-none">
                Saya menyetujui <a href="#" className="font-extrabold text-[#007074] hover:underline">Syarat & Ketentuan</a> serta <a href="#" className="font-extrabold text-[#007074] hover:underline">Kebijakan Privasi</a> Hennesey.
              </label>
            </div>

            {/* Tombol Submit */}
            <button 
              type="submit"  
              className="w-full bg-[#007074] hover:bg-[#005C60] text-white font-extrabold py-4 rounded-2xl transition-all shadow-lg shadow-teal-900/20 active:scale-[0.98] flex justify-center items-center gap-2 mt-6"
            >
              Daftar Sekarang <span>→</span>
            </button>
          </form>

          {/* Link ke Halaman Sign In */}
          <div className="mt-8 text-center pt-8 border-t border-slate-100">
            <p className="text-sm font-medium text-slate-500">
              Sudah memiliki akun?{' '}
              <Link to="/signin" className="font-extrabold text-[#007074] hover:text-[#005C60] transition-colors underline underline-offset-4 decoration-cyan-200 hover:decoration-[#007074]">
                Masuk di sini
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* =========================================
          BAGIAN KANAN: VISUAL BRANDING (Desktop Only)
          ========================================= */}
      <div className="hidden lg:flex w-1/2 bg-[#003B40] relative items-center justify-center overflow-hidden">
        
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
            .animate-float-delayed {
              animation: float 6s ease-in-out 3s infinite;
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

        {/* Ornamen Latar Belakang (Pola Kotak & Gradien Cahaya) */}
        <div className="absolute top-0 left-0 w-full h-full opacity-5" style={{ backgroundImage: 'linear-gradient(#ffffff 2px, transparent 2px), linear-gradient(90deg, #ffffff 2px, transparent 2px)', backgroundSize: '40px 40px' }}></div>
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[#007074] rounded-full blur-3xl opacity-60 pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] bg-cyan-600 rounded-full blur-3xl opacity-30 pointer-events-none"></div>

        {/* Konten Promosi Interaktif */}
        <div className="relative z-10 text-center px-12 text-white max-w-xl">
          
          {/* --- LOGO DENGAN BUTIRAN BERGERAK (Pengganti Rocket) --- */}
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
            Buka Potensi<br/>Global Anda.
          </h2>
          
          <p className="text-teal-50/80 text-lg font-medium leading-relaxed mb-12 max-w-sm mx-auto">
            Dapatkan akses ke instruktur asli, kursus terstruktur, dan bimbingan Tutor AI interaktif kami selama 24/7.
          </p>
          
          {/* Fitur Grid Bawah dengan Animasi Mengambang */}
          <div className="grid grid-cols-2 gap-5 text-left">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-2xl shadow-lg transition-transform animate-float-delayed" style={{ animationDuration: '7s' }}>
              <RobotIcon />
              <h4 className="font-extrabold text-sm text-white">Tutor AI Cerdas</h4>
              <p className="text-[10px] text-cyan-100/70 mt-1">Latihan percakapan kapan saja.</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-2xl shadow-lg transition-transform animate-float" style={{ animationDuration: '8s' }}>
              <TrophyIcon />
              <h4 className="font-extrabold text-sm text-white">Gamifikasi Belajar</h4>
              <p className="text-[10px] text-cyan-100/70 mt-1">Belajar layaknya bermain gim.</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-2xl shadow-lg transition-transform animate-float" style={{ animationDuration: '6.5s' }}>
              <GlobeIcon />
              <h4 className="font-extrabold text-sm text-white">Forum Global</h4>
              <p className="text-[10px] text-cyan-100/70 mt-1">Praktik langsung bersama dunia.</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-2xl shadow-lg transition-transform animate-float-delayed" style={{ animationDuration: '7.5s' }}>
              <CertIcon />
              <h4 className="font-extrabold text-sm text-white">Sertifikat Resmi</h4>
              <p className="text-[10px] text-cyan-100/70 mt-1">Sertifikat untuk karir Anda.</p>
            </div>
          </div>

        </div>
      </div>
      
    </div>
  );
};

export default SignUpPage;