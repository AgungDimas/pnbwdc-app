import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Saya set TRUE agar profil Anda langsung terlihat
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  // STATE BARU: Untuk mengontrol Modal Profil
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) => location.pathname === path;

  const handleNavClick = (e: React.MouseEvent, path: string) => {
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
    
    if (location.pathname === path) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Fungsi untuk membuka modal dan menutup dropdown
  const handleOpenProfileModal = () => {
    setIsProfileOpen(false);
    setIsProfileModalOpen(true);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
      
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      <nav ref={mobileMenuRef} className="bg-white sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 md:h-20 items-center">
            
            {/* --- LOGO BRAND --- */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" onClick={(e) => handleNavClick(e, '/')} className="flex items-center hover:opacity-90 transition-opacity z-50">
                <img 
                  src="/images/HLE_Logos-removebg-preview2.png" 
                  alt="Hennesey Learning Education" 
                  className="block md:hidden h-12 w-auto object-contain drop-shadow-sm" 
                />
                <img 
                  src="/images/HLE_Logos-removebg-preview.png" 
                  alt="Hennesey Learning Education" 
                  className="hidden md:block h-20 md:h-26 w-auto object-contain drop-shadow-sm" 
                />
              </Link>
            </div>

            {/* --- MENU DESKTOP --- */}
            <div className="hidden md:flex space-x-8">
              <Link 
                to="/" 
                onClick={(e) => handleNavClick(e, '/')} 
                className={`relative group py-1 text-sm font-bold transition-colors ${isActive('/') ? 'text-[#007074]' : 'text-slate-500 hover:text-[#007074]'}`}
              >
                Beranda
                <span className={`absolute bottom-0 left-0 h-[3px] bg-[#007074] transition-all duration-300 rounded-full ${isActive('/') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>

              <Link 
                to="/learning" 
                onClick={(e) => handleNavClick(e, '/learning')} 
                className={`relative group py-1 text-sm font-bold transition-colors ${isActive('/learning') ? 'text-[#007074]' : 'text-slate-500 hover:text-[#007074]'}`}
              >
                Ruang Belajar
                <span className={`absolute bottom-0 left-0 h-[3px] bg-[#007074] transition-all duration-300 rounded-full ${isActive('/learning') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>

              <Link 
                to="/community" 
                onClick={(e) => handleNavClick(e, '/community')} 
                className={`relative group py-1 text-sm font-bold transition-colors ${isActive('/community') ? 'text-[#007074]' : 'text-slate-500 hover:text-[#007074]'}`}
              >
                Komunitas
                <span className={`absolute bottom-0 left-0 h-[3px] bg-[#007074] transition-all duration-300 rounded-full ${isActive('/community') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>

              <Link 
                to="/rank" 
                onClick={(e) => handleNavClick(e, '/rank')} 
                className={`relative group py-1 text-sm font-bold transition-colors ${isActive('/rank') ? 'text-[#007074]' : 'text-slate-500 hover:text-[#007074]'}`}
              >
                Peringkat
                <span className={`absolute bottom-0 left-0 h-[3px] bg-[#007074] transition-all duration-300 rounded-full ${isActive('/rank') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>
            </div>

            {/* --- KANAN: PROFILE & HAMBURGER --- */}
            <div className="flex items-center space-x-4 z-50">
              
              <div ref={profileRef} className="relative">
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center justify-center h-10 w-10 md:h-11 md:w-11 rounded-full bg-slate-100 border-2 border-white shadow-sm hover:shadow-md hover:scale-105 transition-all focus:outline-none overflow-hidden"
                >
                  {isLoggedIn ? (
                    <img src="https://i.pravatar.cc/150?img=5" alt="User" className="w-full h-full object-cover" />
                  ) : (
                    <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                  )}
                </button>

                {/* Dropdown Menu Profile */}
                <div className={`absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 transform origin-top-right transition-all duration-300 ${isProfileOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}`}>
                  <div className="p-4 border-b border-slate-50 bg-slate-50/50 rounded-t-2xl">
                    {isLoggedIn ? (
                      <>
                        <p className="text-sm font-extrabold text-slate-800 truncate">I Gusti Agung Dimas Pradnyana</p>
                        <p className="text-xs font-bold text-cyan-600 mt-0.5">Siswa Level 12</p>
                      </>
                    ) : (
                      <>
                        <p className="text-sm font-bold text-slate-800">Akun Tamu</p>
                        <p className="text-xs font-medium text-slate-500 mt-0.5">Belum Masuk</p>
                      </>
                    )}
                  </div>
                  
                  <div className="p-2">
                    {isLoggedIn ? (
                      <>
                        {/* Tombol-tombol ini sekarang membuka modal */}
                        <button onClick={handleOpenProfileModal} className="w-full text-left px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-cyan-50 hover:text-cyan-700 rounded-xl transition-colors">Profil Saya</button>
                        <button onClick={handleOpenProfileModal} className="w-full text-left px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-cyan-50 hover:text-cyan-700 rounded-xl transition-colors">Pengaturan</button>
                        <div className="h-px bg-slate-100 my-1 mx-2"></div>
                        <button onClick={() => { setIsLoggedIn(false); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2.5 text-sm font-bold text-rose-500 hover:bg-rose-50 rounded-xl transition-colors">Keluar</button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => { setIsLoggedIn(true); setIsProfileOpen(false); }} className="w-full text-left px-4 py-2 text-sm font-bold text-slate-600 hover:bg-cyan-50 hover:text-cyan-700 rounded-xl transition-colors">Masuk</button>
                        <Link to="/signup" className="w-full block px-4 py-2.5 text-sm font-bold text-white bg-[#007074] hover:bg-teal-700 rounded-xl transition-colors mt-1 text-center shadow-md">Buat Akun</Link>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Hamburger Button (Khusus Mobile) */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors focus:outline-none"
              >
                <span className={`bg-slate-600 block transition-all duration-300 ease-out h-0.5 w-5 rounded-sm ${isMobileMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`}></span>
                <span className={`bg-slate-600 block transition-all duration-300 ease-out h-0.5 w-5 rounded-sm my-0.5 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`bg-slate-600 block transition-all duration-300 ease-out h-0.5 w-5 rounded-sm ${isMobileMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`}></span>
              </button>

            </div>
          </div>
        </div>

        {/* --- MOBILE DROPDOWN MENU --- */}
        <div className={`md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 shadow-2xl transform origin-top transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'opacity-100 scale-y-100 pointer-events-auto' : 'opacity-0 scale-y-0 pointer-events-none'}`}>
          <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
            <Link to="/" onClick={(e) => handleNavClick(e, '/')} className={`block px-5 py-3 rounded-2xl text-base font-extrabold transition-colors ${isActive('/') ? 'bg-cyan-50 text-[#007074]' : 'text-slate-600 hover:bg-slate-50'}`}>Beranda</Link>
            <Link to="/learning" onClick={(e) => handleNavClick(e, '/learning')} className={`block px-5 py-3 rounded-2xl text-base font-extrabold transition-colors ${isActive('/learning') ? 'bg-cyan-50 text-[#007074]' : 'text-slate-600 hover:bg-slate-50'}`}>Ruang Belajar</Link>
            <Link to="/community" onClick={(e) => handleNavClick(e, '/community')} className={`block px-5 py-3 rounded-2xl text-base font-extrabold transition-colors ${isActive('/community') ? 'bg-cyan-50 text-[#007074]' : 'text-slate-600 hover:bg-slate-50'}`}>Komunitas</Link>
            <Link to="/rank" onClick={(e) => handleNavClick(e, '/rank')} className={`block px-5 py-3 rounded-2xl text-base font-extrabold transition-colors ${isActive('/rank') ? 'bg-cyan-50 text-[#007074]' : 'text-slate-600 hover:bg-slate-50'}`}>Peringkat</Link>
          </div>
        </div>
      </nav>

      {/* =========================================
          MODAL POPUP "SEGERA HADIR" (COMING SOON)
          ========================================= */}
      {isProfileModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 transition-all opacity-100">
          <div className="bg-white w-full max-w-sm rounded-[2rem] p-8 shadow-2xl transform transition-all scale-100 text-center relative overflow-hidden">
            
            {/* Hiasan Latar Belakang Modal */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-100 rounded-full blur-2xl opacity-50"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-teal-100 rounded-full blur-2xl opacity-50"></div>

            <div className="relative z-10">
              <div className="w-20 h-20 bg-cyan-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-cyan-100">
                <span className="text-4xl">🚀</span>
              </div>
              
              <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Fitur Segera Hadir!</h2>
              <p className="text-slate-500 font-medium text-sm leading-relaxed mb-8">
                Halaman profil dan pengaturan sedang dalam tahap pengembangan oleh tim Hennesey. Nantikan pembaruan keren kami selanjutnya!
              </p>
              
              <button 
                onClick={() => setIsProfileModalOpen(false)}
                className="w-full px-6 py-3.5 font-bold text-white bg-[#007074] hover:bg-teal-700 rounded-xl transition-all shadow-lg shadow-teal-900/20 active:scale-95"
              >
                Baik, Mengerti
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;