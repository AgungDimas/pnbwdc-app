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
              <Link to="/" className="text-lg md:text-2xl font-extrabold text-[#007074] tracking-tight flex items-center gap-2">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 md:w-8 md:h-8">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
                <span className="leading-tight text-[#005C60]">
                  Global<br className="md:hidden" /> Community
                </span>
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
              <Link to="/community" className="text-sm font-semibold text-slate-500 hover:text-[#007074] transition-colors">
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
          FLOATING ACTION BUTTON (MOBILE ONLY)
          ========================================= */}
      <button className="md:hidden fixed bottom-20 right-4 w-12 h-12 bg-[#007074] rounded-full shadow-lg flex items-center justify-center text-white z-50 hover:bg-[#005C60] active:scale-95 transition-transform">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
        </svg>
      </button>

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
          
          <Link to="/community" className="flex flex-col items-center gap-1 w-full pt-2 pb-1 text-slate-400 hover:text-[#007074] transition-colors">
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