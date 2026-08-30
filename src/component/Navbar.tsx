import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// --- KOMPONEN IKON SVG KHUSUS DROPDOWN BAHASA ---
const GlobeIcon = () => (
  <svg className="w-[18px] h-[18px] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="2" y1="12" x2="22" y2="12"></line>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
  </svg>
);

const ChevronIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg className={`w-4 h-4 ml-1.5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
  </svg>
);

const CheckIcon = ({ isTransparent }: { isTransparent: boolean }) => (
  <svg className={`w-4 h-4 ml-auto stroke-current ${isTransparent ? 'text-cyan-300' : 'text-[#007074]'}`} fill="none" viewBox="0 0 24 24" strokeWidth="3">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
  </svg>
);

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isLoggedIn') === 'true');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isLoginRequiredModalOpen, setIsLoginRequiredModalOpen] = useState(false);
  
  // LOGIKA BARU: State untuk Dropdown Bahasa
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null); // LOGIKA BARU: Ref untuk click outside bahasa

  const isHomePage = location.pathname === '/';
  const isTransparentTheme = isHomePage && !isScrolled;
  const isActive = (path: string) => location.pathname === path;

  // LOGIKA BARU: Fungsi untuk mengubah bahasa dan menutup dropdown
  const changeLanguage = (langCode: string) => {
    i18n.changeLanguage(langCode);
    setIsLangOpen(false);
  };

  useEffect(() => {
    const handleAuthChange = () => {
      setIsLoggedIn(localStorage.getItem('isLoggedIn') === 'true');
    };
    window.addEventListener('authChange', handleAuthChange);
    return () => window.removeEventListener('authChange', handleAuthChange);
  }, []);

  // LOGIKA BARU: Dengarkan event untuk menampilkan popup login dari halaman lain
  useEffect(() => {
    const handleShowModal = () => setIsLoginRequiredModalOpen(true);
    window.addEventListener('showLoginModal', handleShowModal);
    return () => window.removeEventListener('showLoginModal', handleShowModal);
  }, []);

  const handleLogout = () => {
    localStorage.setItem('isLoggedIn', 'false');
    window.dispatchEvent(new Event('authChange')); 
    setIsProfileOpen(false);
    navigate('/'); 
  };

  const handleNavClick = (e: React.MouseEvent, path: string) => {
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
    setIsLangOpen(false);
    if (location.pathname === path) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRestrictedNavClick = (e: React.MouseEvent, path: string) => {
    if (!isLoggedIn) {
      e.preventDefault();
      setIsMobileMenuOpen(false);
      setIsProfileOpen(false);
      setIsLangOpen(false);
      setIsLoginRequiredModalOpen(true);
      return;
    }
    handleNavClick(e, path);
  };

  const handleOpenProfileModal = () => {
    setIsProfileOpen(false);
    setIsProfileModalOpen(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) setIsScrolled(true);
      else setIsScrolled(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) setIsProfileOpen(false);
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) setIsMobileMenuOpen(false);
      // LOGIKA BARU: Tutup dropdown bahasa jika klik di luar
      if (langRef.current && !langRef.current.contains(event.target as Node)) setIsLangOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getLinkClass = (path: string) => {
    const active = isActive(path);
    if (isTransparentTheme) return `relative group py-1 text-sm font-bold transition-colors ${active ? 'text-white' : 'text-white/80 hover:text-white'}`;
    return `relative group py-1 text-sm font-bold transition-colors ${active ? 'text-[#007074]' : 'text-slate-500 hover:text-[#007074]'}`;
  };

  const getUnderlineClass = (path: string) => {
    const active = isActive(path);
    if (isTransparentTheme) return `absolute bottom-0 left-0 h-[3px] rounded-full transition-all duration-300 bg-white ${active ? 'w-full' : 'w-0 group-hover:w-full'}`;
    return `absolute bottom-0 left-0 h-[3px] rounded-full transition-all duration-300 bg-[#007074] ${active ? 'w-full' : 'w-0 group-hover:w-full'}`;
  };

  const getMobileLinkClass = (path: string) => {
    const active = isActive(path);
    if (isTransparentTheme) return `block px-5 py-3 rounded-2xl text-base font-extrabold transition-colors ${active ? 'bg-cyan-500/20 text-cyan-200 shadow-sm border border-cyan-400/30' : 'text-white/70 hover:bg-white/10 hover:text-white border border-transparent'}`;
    return `block px-5 py-3 rounded-2xl text-base font-extrabold transition-colors ${active ? 'bg-cyan-50 text-[#007074] border border-cyan-100' : 'text-slate-600 hover:bg-slate-50 border border-transparent'}`;
  };

  return (
    <>
      <nav ref={mobileMenuRef} className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${isTransparentTheme ? 'bg-transparent py-4' : 'bg-white shadow-md py-1'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 md:h-20 items-center">
            
            <div className="flex-shrink-0 flex items-center">
              <Link to="/" onClick={(e) => handleNavClick(e, '/')} className="flex items-center hover:opacity-90 transition-opacity z-50">
                <img src="/images/HLE_Logos-removebg-preview2.png" alt="Hennesey" className={`block md:hidden h-12 w-auto object-contain transition-all duration-300 ${isTransparentTheme ? 'brightness-0 invert' : ''}`} />
                <img src="/images/HLE_Logos-removebg-preview.png" alt="Hennesey" className={`hidden md:block h-20 md:h-26 w-auto object-contain transition-all duration-300 ${isTransparentTheme ? 'brightness-0 invert drop-shadow-[0_2px_10px_rgba(0,0,0,0.2)]' : 'drop-shadow-sm'}`} />
              </Link>
            </div>

            <div className="hidden md:flex space-x-8">
              <Link to="/" onClick={(e) => handleNavClick(e, '/')} className={getLinkClass('/')}>{t('nav_home')} <span className={getUnderlineClass('/')}></span></Link>
              <Link to="/learning" onClick={(e) => handleNavClick(e, '/learning')} className={getLinkClass('/learning')}>{t('nav_learning')} <span className={getUnderlineClass('/learning')}></span></Link>
              <Link to="/community" onClick={(e) => handleRestrictedNavClick(e, '/community')} className={getLinkClass('/community')}>{t('nav_community')} <span className={getUnderlineClass('/community')}></span></Link>
              <Link to="/rank" onClick={(e) => handleRestrictedNavClick(e, '/rank')} className={getLinkClass('/rank')}>{t('nav_rank')} <span className={getUnderlineClass('/rank')}></span></Link>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-4 z-50">
              
              {/* =========================================
                  DROPDOWN BAHASA (Menyesuaikan Tema)
                  ========================================= */}
              <div ref={langRef} className="relative">
                <button 
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className={`flex items-center justify-between px-3 md:px-4 h-9 md:h-10 rounded-full font-extrabold text-[11px] md:text-sm transition-all focus:outline-none ${
                    isTransparentTheme 
                      ? 'text-white hover:bg-white/10' 
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <GlobeIcon />
                  <span className="tracking-wide">{i18n.language === 'en' ? 'EN' : 'ID'}</span>
                  <ChevronIcon isOpen={isLangOpen} />
                </button>

                {/* Menu Isi Dropdown */}
                <div 
                  className={`absolute right-0 mt-3 w-40 rounded-2xl overflow-hidden transform origin-top-right transition-all duration-300 ${
                    isLangOpen ? 'opacity-100 scale-100 pointer-events-auto shadow-2xl' : 'opacity-0 scale-95 pointer-events-none'
                  } ${
                    isTransparentTheme 
                      ? 'bg-[#002b2f]/90 backdrop-blur-xl border border-white/20 text-white' 
                      : 'bg-white border border-slate-100 text-slate-700'
                  }`}
                >
                  <div className="py-2">
                    <button 
                      onClick={() => changeLanguage('en')}
                      className={`w-full flex items-center px-4 py-2.5 text-sm font-bold text-left transition-colors ${
                        i18n.language === 'en' 
                          ? (isTransparentTheme ? 'text-cyan-300 bg-white/10' : 'text-[#007074] bg-cyan-50') 
                          : (isTransparentTheme ? 'hover:bg-white/20 text-slate-200' : 'hover:bg-slate-50 text-slate-600')
                      }`}
                    >
                      <span className="mr-3 text-lg">🇬🇧</span> English 
                      {i18n.language === 'en' && <CheckIcon isTransparent={isTransparentTheme} />}
                    </button>
                    
                    <button 
                      onClick={() => changeLanguage('id')}
                      className={`w-full flex items-center px-4 py-2.5 text-sm font-bold text-left transition-colors ${
                        i18n.language === 'id' 
                          ? (isTransparentTheme ? 'text-cyan-300 bg-white/10' : 'text-[#007074] bg-cyan-50') 
                          : (isTransparentTheme ? 'hover:bg-white/20 text-slate-200' : 'hover:bg-slate-50 text-slate-600')
                      }`}
                    >
                      <span className="mr-3 text-lg">🇮🇩</span> Indonesia
                      {i18n.language === 'id' && <CheckIcon isTransparent={isTransparentTheme} />}
                    </button>
                  </div>
                </div>
              </div>

              <div ref={profileRef} className="relative">
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className={`flex items-center justify-center h-9 w-9 md:h-11 md:w-11 rounded-full border-2 shadow-sm hover:shadow-md hover:scale-105 transition-all focus:outline-none overflow-hidden ${isTransparentTheme ? 'bg-white/20 border-white/30 backdrop-blur-sm' : 'bg-slate-100 border-white'}`}
                >
                  {isLoggedIn ? (
                    <img src="https://i.pravatar.cc/150?img=11" alt="User" className="w-full h-full object-cover" />
                  ) : (
                    <svg className={`w-5 h-5 md:w-6 md:h-6 ${isTransparentTheme ? 'text-white' : 'text-slate-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                  )}
                </button>

                <div className={`absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 transform origin-top-right transition-all duration-300 ${isProfileOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}`}>
                  <div className="p-4 border-b border-slate-50 bg-slate-50/50 rounded-t-2xl">
                    {isLoggedIn ? (
                      <>
                        <p className="text-sm font-extrabold text-slate-800 truncate">I Gusti Agung Dimas Pradnyana</p>
                        <p className="text-xs font-bold text-cyan-600 mt-0.5">{t('akun_login')}</p>
                      </>
                    ) : (
                      <>
                        <p className="text-sm font-bold text-slate-800">{t('p_akun')}</p>
                        <p className="text-xs font-medium text-slate-500 mt-0.5">{t('p_akun2')}</p>
                      </>
                    )}
                  </div>
                  
                  <div className="p-2">
                    {isLoggedIn ? (
                      <>
                        <button onClick={handleOpenProfileModal} className="w-full text-left px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-cyan-50 hover:text-cyan-700 rounded-xl transition-colors">{t('akun_login2')}</button>
                        <button onClick={handleOpenProfileModal} className="w-full text-left px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-cyan-50 hover:text-cyan-700 rounded-xl transition-colors">{t('akun_login3')}</button>
                        <div className="h-px bg-slate-100 my-1 mx-2"></div>
                        <button onClick={handleLogout} className="w-full text-left px-4 py-2.5 text-sm font-bold text-rose-500 hover:bg-rose-50 rounded-xl transition-colors">{t('akun_login4')}</button>
                      </>
                    ) : (
                      <>
                        <Link to="/signin" onClick={() => setIsProfileOpen(false)} className="w-full block text-left px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-cyan-50 hover:text-cyan-700 rounded-xl transition-colors">{t('link_login')}</Link>
                        <Link to="/signup" onClick={() => setIsProfileOpen(false)} className="w-full block px-4 py-2.5 text-sm font-bold text-white bg-[#007074] hover:bg-teal-700 rounded-xl transition-colors mt-1 text-center shadow-md">{t('link_login2')}</Link>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={`md:hidden flex flex-col justify-center items-center w-9 h-9 rounded-xl transition-colors focus:outline-none ${isTransparentTheme ? 'bg-white/10 hover:bg-white/20 border border-white/20' : 'bg-slate-50 hover:bg-slate-100 border border-transparent'}`}>
                <span className={`block transition-all duration-300 ease-out h-[3px] w-5 rounded-full ${isTransparentTheme ? 'bg-white' : 'bg-slate-700'} ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : '-translate-y-1'}`}></span>
                <span className={`block transition-all duration-300 ease-out h-[3px] w-5 rounded-full my-0.5 ${isTransparentTheme ? 'bg-white' : 'bg-slate-700'} ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`block transition-all duration-300 ease-out h-[3px] w-5 rounded-full ${isTransparentTheme ? 'bg-white' : 'bg-slate-700'} ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-1'}`}></span>
              </button>
            </div>
          </div>
        </div>

        <div className={`md:hidden absolute top-full left-0 w-full shadow-2xl transform origin-top transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'opacity-100 scale-y-100 pointer-events-auto' : 'opacity-0 scale-y-0 pointer-events-none'} ${isTransparentTheme ? 'bg-[#002b2f]/95 backdrop-blur-xl border-b border-white/10' : 'bg-white border-b border-slate-100'}`}>
          <div className="px-4 pt-4 pb-6 space-y-2 flex flex-col">
            <Link to="/" onClick={(e) => handleNavClick(e, '/')} className={getMobileLinkClass('/')}>{t('nav_home')}</Link>
            <Link to="/learning" onClick={(e) => handleNavClick(e, '/learning')} className={getMobileLinkClass('/learning')}>{t('nav_learning')}</Link>
            <Link to="/community" onClick={(e) => handleRestrictedNavClick(e, '/community')} className={getMobileLinkClass('/community')}>{t('nav_community')}</Link>
            <Link to="/rank" onClick={(e) => handleRestrictedNavClick(e, '/rank')} className={getMobileLinkClass('/rank')}>{t('nav_rank')}</Link>
          </div>
        </div>
      </nav>

      {isProfileModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 transition-all opacity-100">
          <div className="bg-white w-full max-w-sm rounded-[2rem] p-8 shadow-2xl transform transition-all scale-100 text-center relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-100 rounded-full blur-2xl opacity-50"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-teal-100 rounded-full blur-2xl opacity-50"></div>
            <div className="relative z-10">
              <div className="w-20 h-20 bg-cyan-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-cyan-100"><span className="text-4xl">🚀</span></div>
              <h2 className="text-2xl font-extrabold text-slate-800 mb-2">{t('h2p_akun')}</h2>
              <p className="text-slate-500 font-medium text-sm leading-relaxed mb-8">{t('h2p_akun2')}</p>
              <button onClick={() => setIsProfileModalOpen(false)} className="w-full px-6 py-3.5 font-bold text-white bg-[#007074] hover:bg-teal-700 rounded-xl transition-all shadow-lg shadow-teal-900/20 active:scale-95">{t('h2p_akun3')}</button>
            </div>
          </div>
        </div>
      )}

      {isLoginRequiredModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4 transition-all opacity-100">
          <div className="bg-white w-full max-w-sm rounded-[2rem] p-8 shadow-2xl transform transition-all scale-100 text-center relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-rose-100 rounded-full blur-2xl opacity-50"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-orange-100 rounded-full blur-2xl opacity-50"></div>
            <div className="relative z-10">
              <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-rose-100"><span className="text-4xl">🔒</span></div>
              <h2 className="text-2xl font-extrabold text-slate-800 mb-2">Login Diperlukan</h2>
              <p className="text-slate-500 font-medium text-sm leading-relaxed mb-8">Anda harus masuk (login) terlebih dahulu untuk dapat mengakses fitur Peringkat dan Komunitas.</p>
              <div className="flex flex-col gap-3">
                <button onClick={() => { setIsLoginRequiredModalOpen(false); navigate('/signin'); }} className="w-full px-6 py-3.5 font-bold text-white bg-[#007074] hover:bg-teal-700 rounded-xl transition-all shadow-lg shadow-teal-900/20 active:scale-95">Masuk Sekarang</button>
                <button onClick={() => setIsLoginRequiredModalOpen(false)} className="w-full px-6 py-3.5 font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all active:scale-95">Nanti Saja</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;