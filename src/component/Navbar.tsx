import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  
  // =========================================
  // STATE MANAGEMENT LOGIN (Simulasi)
  // Ubah nilai (true/false) di bawah ini untuk melihat perubahannya!
  // =========================================
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Fungsi pengecekan rute untuk state aktif (berlaku untuk Desktop & Mobile)
  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* =========================================
          TOP NAVIGATION BAR (DESKTOP & MOBILE HEADER)
          ========================================= */}
      <nav className="bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 md:h-20 items-center">
            
           {/* Logo Brand */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" className="flex items-center hover:opacity-90 transition-opacity">
                
                {/* Logo Hennesey Full (Ikon + Teks) */}
                <img 
                  src="./src/assets/images/HLE_Logos-removebg-preview.png" 
                  alt="Hennesey Learning Education" 
                  // Ukuran diperbesar: h-14 untuk mobile, h-20 untuk desktop
                  className="h-26 md:h-30 w-auto object-contain drop-shadow-sm" 
                />
                
              </Link>
            </div>

            {/* Menu Tengah (HANYA DESKTOP) - Sudah disinkronkan dengan Mobile */}
            <div className="hidden md:flex space-x-8">
              <Link to="/" className={`text-sm font-semibold transition-colors ${isActive('/') ? 'text-[#007074]' : 'text-slate-500 hover:text-[#007074]'}`}>
                Home
              </Link>
              <Link to="/learning" className={`text-sm font-semibold transition-colors ${isActive('/learning') ? 'text-[#007074]' : 'text-slate-500 hover:text-[#007074]'}`}>
                Lessons
              </Link>
              <Link to="/community" className={`text-sm font-semibold transition-colors ${isActive('/community') ? 'text-[#007074]' : 'text-slate-500 hover:text-[#007074]'}`}>
                Community
              </Link>
              {/* Rank kita arahkan ke Community untuk sementara, atau ubah jika Anda punya page khusus */}
              <Link to="/rank" className="text-sm font-semibold text-slate-500 hover:text-[#007074] transition-colors">
                Rank
              </Link>
            </div>

            {/* Sisi Kanan: Auth & Profil (DINAMIS BERDASARKAN STATE) */}
            <div className="flex items-center space-x-4">
              
              {!isLoggedIn ? (
                /* === TAMPILAN JIKA BELUM LOGIN === */
                <>
                  <Link to="/signin" className="hidden md:block text-sm font-bold text-slate-500 hover:text-[#007074] transition-colors">
                    Log in
                  </Link>
                  <Link to="/signup" className="hidden md:block bg-cyan-400 hover:bg-cyan-500 text-white px-5 py-1.5 rounded-full text-sm font-bold transition-colors shadow-sm">
                    Sign Up
                  </Link>
                </>
              ) : (
                /* === TAMPILAN JIKA SUDAH LOGIN === */
                <div className="hidden md:flex items-center gap-4">
                  <div className="text-sm font-bold text-slate-700 bg-slate-50 border border-slate-100 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                    <span className="text-[#007074]">⚡</span> 1,250
                  </div>
                  
                  {/* Garis Pemisah */}
                  <div className="w-px h-6 bg-slate-200 mx-1"></div>
                  
                  {/* Profile Avatar (Klik untuk simulasi logout) */}
                  <button 
                    onClick={() => setIsLoggedIn(false)} 
                    title="Click to Logout"
                    className="h-9 w-9 rounded-full bg-slate-200 border-2 border-white shadow-md overflow-hidden flex items-center justify-center hover:scale-105 transition-transform"
                  >
                    <img src="https://i.pravatar.cc/100?img=5" alt="User" className="w-full h-full object-cover" />
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      </nav>

      {/* =========================================
          BOTTOM NAVIGATION (MOBILE ONLY)
          ========================================= */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 z-50 shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.05)] pb-safe">
        <div className="flex justify-around items-center h-16">
          
          <Link to="/" className={`flex flex-col items-center gap-1 w-full pt-2 pb-1 ${isActive('/') ? 'text-[#007074]' : 'text-slate-400'}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
            <span className="text-[10px] font-bold">Home</span>
          </Link>
          
          <Link to="/learning" className={`flex flex-col items-center gap-1 w-full pt-2 pb-1 ${isActive('/learning') ? 'text-[#007074]' : 'text-slate-400'}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>
            <span className="text-[10px] font-bold">Lessons</span>
          </Link>
          
          <Link to="/community" className={`flex flex-col items-center gap-1 w-full pt-2 pb-1 ${isActive('/community') ? 'text-[#007074]' : 'text-slate-400'}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            <span className="text-[10px] font-bold">Community</span>
          </Link>
          
          <Link to="/rank" className={`flex flex-col items-center gap-1 w-full pt-2 pb-1 ${isActive('/rank') ? 'text-[#007074]' : 'text-slate-400'}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect x="18" y="3" width="4" height="18"></rect><rect x="10" y="8" width="4" height="13"></rect><rect x="2" y="13" width="4" height="8"></rect></svg>
            <span className="text-[10px] font-bold">Rank</span>
          </Link>
          
          {/* Menu Profile Mobile */}
          <Link 
            to={isLoggedIn ? "#" : "/signin"} 
            onClick={() => isLoggedIn && setIsLoggedIn(false)} // Jika sudah login, klik tombol ini akan logout
            className={`flex flex-col items-center gap-1 w-full pt-2 pb-1 ${isActive('/signin') || isActive('/signup') ? 'text-[#007074]' : 'text-slate-400'}`}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
            <span className="text-[10px] font-bold">{isLoggedIn ? "Logout" : "Profile"}</span>
          </Link>
          
        </div>
      </div>
    </>
  );
};

export default Navbar;