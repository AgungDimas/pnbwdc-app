import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Ubah ke true untuk melihat profil Dimas
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Referensi (Ref) untuk mendeteksi klik di luar elemen
  const profileRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) => location.pathname === path;

  // Menggulir ke atas dan menutup mobile menu
  const handleNavClick = (e: React.MouseEvent, path: string) => {
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
    
    if (location.pathname === path) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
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

    // Pasang 'pendengar' ke seluruh dokumen saat komponen dimuat
    document.addEventListener('mousedown', handleClickOutside);
    
    // Bersihkan 'pendengar' saat komponen dilepas agar website tidak lemot
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <>
      <nav ref={mobileMenuRef} className="bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 md:h-20 items-center">
            
            {/* =========================================
                KIRI: LOGO BRAND
                ========================================= */}
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" onClick={(e) => handleNavClick(e, '/')} className="flex items-center hover:opacity-90 transition-opacity z-50">
                {/* Logo Mobile */}
                <img 
                  src="./src/assets/images/HLE_Logos-removebg-preview2.png" 
                  alt="Hennesey Learning Education" 
                  className="block md:hidden h-12 w-auto object-contain drop-shadow-sm" 
                />
                {/* Logo Desktop */}
                <img 
                  src="./src/assets/images/HLE_Logos-removebg-preview.png" 
                  alt="Hennesey Learning Education" 
                  className="hidden md:block h-20 md:h-26 w-auto object-contain drop-shadow-sm" 
                />
              </Link>
            </div>

            {/* =========================================
                TENGAH: MENU DESKTOP
                ========================================= */}
            <div className="hidden md:flex space-x-8">
              
              <Link 
                to="/" 
                onClick={(e) => handleNavClick(e, '/')} 
                className={`relative group py-1 text-sm font-bold transition-colors ${isActive('/') ? 'text-[#007074]' : 'text-slate-500 hover:text-[#007074]'}`}
              >
                Home
                {/* Garis bawah: Penuh jika aktif, dari 0 ke penuh jika di-hover */}
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#007074] transition-all duration-300 rounded-full ${isActive('/') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>

              <Link 
                to="/learning" 
                onClick={(e) => handleNavClick(e, '/learning')} 
                className={`relative group py-1 text-sm font-bold transition-colors ${isActive('/learning') ? 'text-[#007074]' : 'text-slate-500 hover:text-[#007074]'}`}
              >
                Lessons
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#007074] transition-all duration-300 rounded-full ${isActive('/learning') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>

              <Link 
                to="/community" 
                onClick={(e) => handleNavClick(e, '/community')} 
                className={`relative group py-1 text-sm font-bold transition-colors ${isActive('/community') ? 'text-[#007074]' : 'text-slate-500 hover:text-[#007074]'}`}
              >
                Community
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#007074] transition-all duration-300 rounded-full ${isActive('/community') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>

              <Link 
                to="/rank" 
                onClick={(e) => handleNavClick(e, '/rank')} 
                className={`relative group py-1 text-sm font-bold transition-colors ${isActive('/rank') ? 'text-[#007074]' : 'text-slate-500 hover:text-[#007074]'}`}
              >
                Rank
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#007074] transition-all duration-300 rounded-full ${isActive('/rank') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </Link>

            </div>

            {/* =========================================
                KANAN: PROFILE & HAMBURGER (DESKTOP & MOBILE)
                ========================================= */}
            <div className="flex items-center space-x-4 z-50">
              
              {/* Profile Avatar & Dropdown (Dibungkus dengan ref) */}
              <div ref={profileRef} className="relative">
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center justify-center h-10 w-10 md:h-11 md:w-11 rounded-full bg-slate-100 border-2 border-white shadow-sm hover:shadow-md hover:scale-105 transition-all focus:outline-none focus:ring-2 focus:ring-cyan-500 overflow-hidden"
                >
                  {isLoggedIn ? (
                    <img src="https://i.pravatar.cc/150?img=11" alt="User" className="w-full h-full object-cover" />
                  ) : (
                    <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                  )}
                </button>

                {/* Dropdown Menu Profile */}
                <div className={`absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 transform origin-top-right transition-all duration-300 ${isProfileOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}`}>
                  <div className="p-4 border-b border-slate-100">
                    {isLoggedIn ? (
                      <>
                        <p className="text-sm font-bold text-slate-800 truncate">I Gusti Agung Dimas Pradnyana</p>
                        <p className="text-xs font-medium text-cyan-600 mt-0.5">Level 12</p>
                      </>
                    ) : (
                      <>
                        <p className="text-sm font-bold text-slate-800">Guest Account</p>
                        <p className="text-xs font-medium text-slate-500 mt-0.5">Unknown User</p>
                      </>
                    )}
                  </div>
                  
                  <div className="p-2">
                    {isLoggedIn ? (
                      <>
                        <Link to="/profile" className="block px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-cyan-50 hover:text-cyan-700 rounded-xl transition-colors">My Profile</Link>
                        <Link to="/settings" className="block px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-cyan-50 hover:text-cyan-700 rounded-xl transition-colors">Settings</Link>
                        <button onClick={() => { setIsLoggedIn(false); setIsProfileOpen(false); }} className="w-full text-left block px-4 py-2 text-sm font-semibold text-rose-500 hover:bg-rose-50 rounded-xl transition-colors">Log out</button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => { setIsLoggedIn(true); setIsProfileOpen(false); }} className="w-full text-left block px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-cyan-50 hover:text-cyan-700 rounded-xl transition-colors">Log In</button>
                        <Link to="/signup" className="block px-4 py-2 text-sm font-semibold text-white bg-cyan-500 hover:bg-cyan-400 rounded-xl transition-colors mt-1 text-center">Create Account</Link>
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

        {/* =========================================
            MOBILE DROPDOWN MENU (Smooth Slide Down)
            ========================================= */}
        <div className={`md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-100 shadow-lg transform origin-top transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'opacity-100 scale-y-100 pointer-events-auto' : 'opacity-0 scale-y-0 pointer-events-none'}`}>
          <div className="px-4 pt-2 pb-6 space-y-1 flex flex-col">
            <Link to="/" onClick={(e) => handleNavClick(e, '/')} className={`block px-4 py-3 rounded-xl text-base font-bold transition-colors ${isActive('/') ? 'bg-cyan-50 text-[#007074]' : 'text-slate-600 hover:bg-slate-50'}`}>Home</Link>
            <Link to="/learning" onClick={(e) => handleNavClick(e, '/learning')} className={`block px-4 py-3 rounded-xl text-base font-bold transition-colors ${isActive('/learning') ? 'bg-cyan-50 text-[#007074]' : 'text-slate-600 hover:bg-slate-50'}`}>Lessons</Link>
            <Link to="/community" onClick={(e) => handleNavClick(e, '/community')} className={`block px-4 py-3 rounded-xl text-base font-bold transition-colors ${isActive('/community') ? 'bg-cyan-50 text-[#007074]' : 'text-slate-600 hover:bg-slate-50'}`}>Community</Link>
            <Link to="/rank" onClick={(e) => handleNavClick(e, '/rank')} className={`block px-4 py-3 rounded-xl text-base font-bold transition-colors ${isActive('/rank') ? 'bg-cyan-50 text-[#007074]' : 'text-slate-600 hover:bg-slate-50'}`}>Rank</Link>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;