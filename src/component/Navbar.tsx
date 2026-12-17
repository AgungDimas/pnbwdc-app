import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useHLE } from '../context/hleContextDef';
import { ACHIEVEMENTS } from '../data/questsAndAchievements';
import { coursesCatalog } from '../data/coursesData';
import CommandSpotlight from './CommandSpotlight';
import CertificateModal from './CertificateModal';
import type { CourseItem, TargetLanguage } from '../types/hle';

const GlobeIcon = () => (
  <svg className="w-[18px] h-[18px] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const ChevronIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg className={`w-4 h-4 ml-1.5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const CheckIcon = ({ isTransparent }: { isTransparent: boolean }) => (
  <svg className={`w-4 h-4 ml-auto stroke-current ${isTransparent ? 'text-cyan-300' : 'text-[#007074]'}`} fill="none" viewBox="0 0 24 24" strokeWidth="3">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language === 'en';
  const location = useLocation();
  const navigate = useNavigate();

  const {
    isLoggedIn,
    user,
    xp,
    streak,
    level,
    levelProgressPercent,
    xpForNextLevel,
    currentLeague,
    enrolledCourseIds,
    completedCourseLessons,
    savedVocab,
    xpHistory,
    skillXp,
    weeklyXpByDate,
    unlockedAchievements,
    soundEnabled,
    toggleSound,
    logout,
    updateProfile,
    exportProgressJson,
    resetProgress,
  } = useHLE();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [profileModalTab, setProfileModalTab] = useState<'profile' | 'analytics' | 'settings' | null>(null);
  const [isLoginRequiredModalOpen, setIsLoginRequiredModalOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSpotlightOpen, setIsSpotlightOpen] = useState(false);
  const [certCourseModal, setCertCourseModal] = useState<CourseItem | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const [editName, setEditName] = useState(user.name);
  const [editDailyGoal, setEditDailyGoal] = useState(user.dailyGoalXp);
  const [editTargetLang, setEditTargetLang] = useState<TargetLanguage>(user.targetLanguage);

  const profileRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  const isHomePage = location.pathname === '/';
  const isTransparentTheme = isHomePage && !isScrolled;
  const isActive = (path: string) => location.pathname === path;

  const changeLanguage = (langCode: string) => {
    void i18n.changeLanguage(langCode);
    setIsLangOpen(false);
  };

  useEffect(() => {
    const handleShowModal = () => setIsLoginRequiredModalOpen(true);
    window.addEventListener('showLoginModal', handleShowModal);
    return () => window.removeEventListener('showLoginModal', handleShowModal);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSpotlightOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLogout = () => {
    logout();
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

  const openProfileModal = (tab: 'profile' | 'settings') => {
    setEditName(user.name);
    setEditDailyGoal(user.dailyGoalXp);
    setEditTargetLang(user.targetLanguage);
    setIsProfileOpen(false);
    setProfileModalTab(tab);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: editName.trim() || user.name,
      dailyGoalXp: editDailyGoal,
      targetLanguage: editTargetLang,
    });
    setProfileModalTab('profile');
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) setIsProfileOpen(false);
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) setIsMobileMenuOpen(false);
      if (langRef.current && !langRef.current.contains(event.target as Node)) setIsLangOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getLinkClass = (path: string) => {
    const active = isActive(path);
    if (isTransparentTheme)
      return `relative group py-1 text-sm font-bold transition-colors ${active ? 'text-white' : 'text-white/80 hover:text-white'}`;
    return `relative group py-1 text-sm font-bold transition-colors ${active ? 'text-[#007074]' : 'text-slate-500 hover:text-[#007074]'}`;
  };

  const getUnderlineClass = (path: string) => {
    const active = isActive(path);
    if (isTransparentTheme)
      return `absolute bottom-0 left-0 h-[3px] rounded-full transition-all duration-300 bg-white ${active ? 'w-full' : 'w-0 group-hover:w-full'}`;
    return `absolute bottom-0 left-0 h-[3px] rounded-full transition-all duration-300 bg-[#007074] ${active ? 'w-full' : 'w-0 group-hover:w-full'}`;
  };

  const getMobileLinkClass = (path: string) => {
    const active = isActive(path);
    if (isTransparentTheme)
      return `block px-5 py-3 rounded-2xl text-base font-extrabold transition-colors ${
        active ? 'bg-cyan-500/20 text-cyan-200 shadow-sm border border-cyan-400/30' : 'text-white/70 hover:bg-white/10 hover:text-white border border-transparent'
      }`;
    return `block px-5 py-3 rounded-2xl text-base font-extrabold transition-colors ${
      active ? 'bg-cyan-50 text-[#007074] border border-cyan-100' : 'text-slate-600 hover:bg-slate-50 border border-transparent'
    }`;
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
              <Link to="/" onClick={(e) => handleNavClick(e, '/')} className={getLinkClass('/')}>
                {t('nav_home')} <span className={getUnderlineClass('/')} />
              </Link>
              <Link to="/learning" onClick={(e) => handleNavClick(e, '/learning')} className={getLinkClass('/learning')}>
                {t('nav_learning')} <span className={getUnderlineClass('/learning')} />
              </Link>
              <Link to="/community" onClick={(e) => handleRestrictedNavClick(e, '/community')} className={getLinkClass('/community')}>
                {t('nav_community')} <span className={getUnderlineClass('/community')} />
              </Link>
              <Link to="/rank" onClick={(e) => handleRestrictedNavClick(e, '/rank')} className={getLinkClass('/rank')}>
                {t('nav_rank')} <span className={getUnderlineClass('/rank')} />
              </Link>
            </div>

            <div className="flex items-center space-x-2 sm:space-x-3 z-50">
              {/* Quick Spotlight Trigger */}
              <button
                type="button"
                onClick={() => setIsSpotlightOpen(true)}
                title="Quick Search (Ctrl+K)"
                className={`flex items-center gap-2 px-2.5 lg:px-3.5 h-9 rounded-full text-xs font-extrabold border transition-all ${
                  isTransparentTheme
                    ? 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.3">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <span className="hidden lg:inline">{isEn ? 'Search' : 'Cari'}</span>
                <kbd className={`hidden lg:inline text-[10px] px-1.5 py-0.5 rounded font-mono ${isTransparentTheme ? 'bg-white/15 text-cyan-100' : 'bg-white border border-slate-200 text-slate-400'}`}>
                  Ctrl+K
                </kbd>
              </button>

              {isLoggedIn && (
                <Link
                  to="/learning"
                  className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-extrabold border transition-all ${
                    isTransparentTheme
                      ? 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                      : 'bg-cyan-50 border-cyan-100 text-[#007074] hover:bg-cyan-100'
                  }`}
                >
                  <span>🔥 {streak}</span>
                  <span className="opacity-40">|</span>
                  <span>⚡ {xp.toLocaleString()}</span>
                </Link>
              )}

              {/* Sound FX Toggle */}
              <button
                type="button"
                onClick={toggleSound}
                title={soundEnabled ? (isEn ? 'Mute sound FX' : 'Matikan efek suara') : isEn ? 'Enable sound FX' : 'Nyalakan efek suara'}
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm transition-all ${
                  isTransparentTheme ? 'text-white hover:bg-white/10' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {soundEnabled ? '🔊' : '🔇'}
              </button>

              {/* Language Dropdown */}
              <div ref={langRef} className="relative">
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className={`flex items-center justify-between px-3 md:px-4 h-9 md:h-10 rounded-full font-extrabold text-[11px] md:text-sm transition-all focus:outline-none ${
                    isTransparentTheme ? 'text-white hover:bg-white/10' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <GlobeIcon />
                  <span className="tracking-wide">{i18n.language === 'en' ? 'EN' : 'ID'}</span>
                  <ChevronIcon isOpen={isLangOpen} />
                </button>

                <div
                  className={`absolute right-0 mt-3 w-40 rounded-2xl overflow-hidden transform origin-top-right transition-all duration-300 ${
                    isLangOpen ? 'opacity-100 scale-100 pointer-events-auto shadow-2xl' : 'opacity-0 scale-95 pointer-events-none'
                  } ${isTransparentTheme ? 'bg-[#002b2f]/90 backdrop-blur-xl border border-white/20 text-white' : 'bg-white border border-slate-100 text-slate-700'}`}
                >
                  <div className="py-2">
                    <button
                      onClick={() => changeLanguage('en')}
                      className={`w-full flex items-center px-4 py-2.5 text-sm font-bold text-left transition-colors ${
                        i18n.language === 'en'
                          ? isTransparentTheme
                            ? 'text-cyan-300 bg-white/10'
                            : 'text-[#007074] bg-cyan-50'
                          : isTransparentTheme
                            ? 'hover:bg-white/20 text-slate-200'
                            : 'hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      <span className="mr-3 text-lg">🇬🇧</span> English
                      {i18n.language === 'en' && <CheckIcon isTransparent={isTransparentTheme} />}
                    </button>

                    <button
                      onClick={() => changeLanguage('id')}
                      className={`w-full flex items-center px-4 py-2.5 text-sm font-bold text-left transition-colors ${
                        i18n.language === 'id'
                          ? isTransparentTheme
                            ? 'text-cyan-300 bg-white/10'
                            : 'text-[#007074] bg-cyan-50'
                          : isTransparentTheme
                            ? 'hover:bg-white/20 text-slate-200'
                            : 'hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      <span className="mr-3 text-lg">🇮🇩</span> Indonesia
                      {i18n.language === 'id' && <CheckIcon isTransparent={isTransparentTheme} />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Profile Menu */}
              <div ref={profileRef} className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className={`flex items-center justify-center h-9 w-9 md:h-11 md:w-11 rounded-full border-2 shadow-sm hover:shadow-md hover:scale-105 transition-all focus:outline-none overflow-hidden ${
                    isTransparentTheme ? 'bg-white/20 border-white/30 backdrop-blur-sm' : 'bg-slate-100 border-white'
                  }`}
                >
                  {isLoggedIn ? (
                    <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    <svg className={`w-5 h-5 md:w-6 md:h-6 ${isTransparentTheme ? 'text-white' : 'text-slate-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  )}
                </button>

                <div
                  className={`absolute right-0 mt-3 w-60 bg-white rounded-2xl shadow-xl border border-slate-100 transform origin-top-right transition-all duration-300 ${
                    isProfileOpen ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'
                  }`}
                >
                  <div className="p-4 border-b border-slate-50 bg-slate-50/50 rounded-t-2xl">
                    {isLoggedIn ? (
                      <>
                        <p className="text-sm font-extrabold text-slate-800 truncate">{user.name}</p>
                        <p className="text-xs font-bold text-cyan-600 mt-0.5">
                          Level {level} • {user.cefrLevel} • {currentLeague}
                        </p>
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
                        <button
                          onClick={() => openProfileModal('profile')}
                          className="w-full text-left px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-cyan-50 hover:text-cyan-700 rounded-xl transition-colors"
                        >
                          {t('akun_login2')}
                        </button>
                        <button
                          onClick={() => openProfileModal('settings')}
                          className="w-full text-left px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-cyan-50 hover:text-cyan-700 rounded-xl transition-colors"
                        >
                          {t('akun_login3')}
                        </button>
                        <div className="h-px bg-slate-100 my-1 mx-2" />
                        <button
                          onClick={handleLogout}
                          className="w-full text-left px-4 py-2.5 text-sm font-bold text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                        >
                          {t('akun_login4')}
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          to="/signin"
                          onClick={() => setIsProfileOpen(false)}
                          className="w-full block text-left px-4 py-2.5 text-sm font-bold text-slate-600 hover:bg-cyan-50 hover:text-cyan-700 rounded-xl transition-colors"
                        >
                          {t('link_login')}
                        </Link>
                        <Link
                          to="/signup"
                          onClick={() => setIsProfileOpen(false)}
                          className="w-full block px-4 py-2.5 text-sm font-bold text-white bg-[#007074] hover:bg-teal-700 rounded-xl transition-colors mt-1 text-center shadow-md"
                        >
                          {t('link_login2')}
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`md:hidden flex flex-col justify-center items-center w-9 h-9 rounded-xl transition-colors focus:outline-none ${
                  isTransparentTheme ? 'bg-white/10 hover:bg-white/20 border border-white/20' : 'bg-slate-50 hover:bg-slate-100 border border-transparent'
                }`}
              >
                <span className={`block transition-all duration-300 ease-out h-[3px] w-5 rounded-full ${isTransparentTheme ? 'bg-white' : 'bg-slate-700'} ${isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : '-translate-y-1'}`} />
                <span className={`block transition-all duration-300 ease-out h-[3px] w-5 rounded-full my-0.5 ${isTransparentTheme ? 'bg-white' : 'bg-slate-700'} ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
                <span className={`block transition-all duration-300 ease-out h-[3px] w-5 rounded-full ${isTransparentTheme ? 'bg-white' : 'bg-slate-700'} ${isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-1'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`md:hidden absolute top-full left-0 w-full shadow-2xl transform origin-top transition-all duration-300 ease-in-out ${
            isMobileMenuOpen ? 'opacity-100 scale-y-100 pointer-events-auto' : 'opacity-0 scale-y-0 pointer-events-none'
          } ${isTransparentTheme ? 'bg-[#002b2f]/95 backdrop-blur-xl border-b border-white/10' : 'bg-white border-b border-slate-100'}`}
        >
          <div className="px-4 pt-4 pb-6 space-y-2 flex flex-col">
            <Link to="/" onClick={(e) => handleNavClick(e, '/')} className={getMobileLinkClass('/')}>
              {t('nav_home')}
            </Link>
            <Link to="/learning" onClick={(e) => handleNavClick(e, '/learning')} className={getMobileLinkClass('/learning')}>
              {t('nav_learning')}
            </Link>
            <Link to="/community" onClick={(e) => handleRestrictedNavClick(e, '/community')} className={getMobileLinkClass('/community')}>
              {t('nav_community')}
            </Link>
            <Link to="/rank" onClick={(e) => handleRestrictedNavClick(e, '/rank')} className={getMobileLinkClass('/rank')}>
              {t('nav_rank')}
            </Link>
          </div>
        </div>
      </nav>

      {/* PROFILE, ACHIEVEMENTS & SETTINGS MODAL */}
      {profileModalTab && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-[2rem] p-6 sm:p-8 shadow-2xl relative overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setProfileModalTab('profile')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-colors ${
                    profileModalTab === 'profile' ? 'bg-white text-[#007074] shadow-sm' : 'text-slate-500'
                  }`}
                >
                  {t('akun_login2')}
                </button>
                <button
                  onClick={() => setProfileModalTab('analytics')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-colors ${
                    profileModalTab === 'analytics' ? 'bg-white text-[#007074] shadow-sm' : 'text-slate-500'
                  }`}
                >
                  {isEn ? 'Analytics & Certs' : 'Analitik & Sertifikat'}
                </button>
                <button
                  onClick={() => setProfileModalTab('settings')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-colors ${
                    profileModalTab === 'settings' ? 'bg-white text-[#007074] shadow-sm' : 'text-slate-500'
                  }`}
                >
                  {t('akun_login3')}
                </button>
              </div>
              <button
                onClick={() => setProfileModalTab(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-500 font-bold"
              >
                ✕
              </button>
            </div>

            {profileModalTab === 'profile' ? (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <img src={user.avatarUrl} alt={user.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-cyan-100" />
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-800">{user.name}</h3>
                    <p className="text-xs font-semibold text-slate-400">{user.email}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <span className="text-[10px] font-black bg-cyan-50 text-[#007074] px-2.5 py-0.5 rounded-full">
                        Level {level}
                      </span>
                      <span className="text-[10px] font-black bg-amber-50 text-amber-700 px-2.5 py-0.5 rounded-full">
                        {currentLeague} League
                      </span>
                      <span className="text-[10px] font-black bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full">
                        CEFR {user.cefrLevel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Level Progress */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-2">
                    <span>
                      Level {level} → {level + 1}
                    </span>
                    <span className="text-[#007074]">{xpForNextLevel} XP left</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-cyan-400 to-[#007074]" style={{ width: `${levelProgressPercent}%` }} />
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-orange-50 p-3 rounded-2xl">
                    <div className="text-lg font-black text-orange-500">🔥 {streak}</div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase">{t('streak_daily')}</div>
                  </div>
                  <div className="bg-cyan-50 p-3 rounded-2xl">
                    <div className="text-lg font-black text-[#007074]">{enrolledCourseIds.length}</div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase">{isEn ? 'Courses' : 'Kursus'}</div>
                  </div>
                  <div className="bg-emerald-50 p-3 rounded-2xl">
                    <div className="text-lg font-black text-emerald-600">{savedVocab.length}</div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase">{isEn ? 'Vocab' : 'Kosakata'}</div>
                  </div>
                </div>

                {/* Achievements Showcase */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">
                      {isEn ? 'Achievement Badges' : 'Lencana Prestasi'}
                    </h4>
                    <span className="text-[11px] font-black text-[#007074]">
                      {unlockedAchievements.length}/{ACHIEVEMENTS.length}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {ACHIEVEMENTS.map((badge) => {
                      const unlocked = unlockedAchievements.includes(badge.id);
                      return (
                        <div
                          key={badge.id}
                          title={isEn ? badge.descEn : badge.descId}
                          className={`p-3 rounded-2xl border text-center transition-all ${
                            unlocked
                              ? 'bg-gradient-to-b from-cyan-50 to-white border-cyan-200 shadow-sm'
                              : 'bg-slate-50 border-slate-100 opacity-50 grayscale'
                          }`}
                        >
                          <div className="text-2xl mb-1">{badge.icon}</div>
                          <p className="text-[11px] font-extrabold text-slate-800 leading-tight">
                            {isEn ? badge.titleEn : badge.titleId}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Recent XP Activity */}
                <div>
                  <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-2.5">
                    {isEn ? 'Recent XP Activity' : 'Aktivitas XP Terbaru'}
                  </h4>
                  <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                    {xpHistory.length === 0 ? (
                      <p className="text-xs text-slate-400 italic">{isEn ? 'No activity yet.' : 'Belum ada aktivitas.'}</p>
                    ) : (
                      xpHistory.slice(0, 5).map((item) => (
                        <div key={item.id} className="flex items-center justify-between text-xs bg-slate-50 px-3.5 py-2.5 rounded-xl">
                          <span className="font-bold text-slate-700 truncate pr-2">{item.label}</span>
                          <span className="font-black text-[#007074] shrink-0">+{item.amount} XP</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            ) : profileModalTab === 'analytics' ? (
              <div className="space-y-6">
                {/* 7-Day Study Activity Bar Chart */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100">
                  <h4 className="text-xs font-extrabold text-slate-600 uppercase tracking-wider mb-4">
                    {isEn ? '7-Day XP Study Activity' : 'Aktivitas XP 7 Hari Terakhir'}
                  </h4>
                  <div className="grid grid-cols-7 gap-2 items-end h-28 pt-2">
                    {Array.from({ length: 7 }, (_, i) => {
                      const d = new Date();
                      d.setDate(d.getDate() - (6 - i));
                      const dateKey = d.toISOString().slice(0, 10);
                      const val = weeklyXpByDate[dateKey] ?? 0;
                      const maxVal = Math.max(100, ...Object.values(weeklyXpByDate));
                      const barPct = Math.max(8, Math.round((val / maxVal) * 100));
                      const dayLabel = d.toLocaleDateString(isEn ? 'en-US' : 'id-ID', { weekday: 'short' });
                      return (
                        <div key={dateKey} className="flex flex-col items-center gap-1.5 h-full justify-end">
                          <span className="text-[9px] font-black text-[#007074]">{val > 0 ? val : ''}</span>
                          <div className="w-full max-w-[26px] bg-slate-200/70 rounded-t-lg h-16 flex items-end overflow-hidden">
                            <div
                              className={`w-full rounded-t-lg transition-all duration-500 ${i === 6 ? 'bg-gradient-to-t from-[#007074] to-cyan-400' : 'bg-cyan-500/75'}`}
                              style={{ height: `${barPct}%` }}
                            />
                          </div>
                          <span className="text-[10px] font-bold text-slate-400">{dayLabel}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Skill Mastery Breakdown */}
                <div>
                  <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-3">
                    {isEn ? 'Skill Mastery Breakdown' : 'Distribusi Penguasaan Skill'}
                  </h4>
                  <div className="space-y-2.5">
                    {(
                      [
                        { key: 'speaking', labelId: 'AI Speaking', labelEn: 'AI Speaking', color: 'bg-cyan-500' },
                        { key: 'reading', labelId: 'Membaca', labelEn: 'Reading', color: 'bg-emerald-500' },
                        { key: 'listening', labelId: 'Mendengarkan', labelEn: 'Listening', color: 'bg-indigo-500' },
                        { key: 'vocabulary', labelId: 'Kosakata', labelEn: 'Vocabulary', color: 'bg-amber-500' },
                        { key: 'sprint', labelId: 'Tantangan Kilat', labelEn: 'Speed Sprint', color: 'bg-rose-500' },
                      ] as const
                    ).map((sk) => {
                      const val = skillXp[sk.key] ?? 0;
                      const maxSkill = Math.max(200, ...Object.values(skillXp));
                      const widthPct = Math.min(100, Math.round((val / maxSkill) * 100));
                      return (
                        <div key={sk.key}>
                          <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                            <span>{isEn ? sk.labelEn : sk.labelId}</span>
                            <span className="text-slate-500">{val} XP</span>
                          </div>
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${sk.color}`} style={{ width: `${widthPct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Earned Certificates Vault */}
                <div>
                  <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider mb-3">
                    {isEn ? 'Earned Certificates Vault' : 'Brankas Sertifikat HLE'}
                  </h4>
                  {(() => {
                    const earnedCourses = coursesCatalog.filter(
                      (c) => (completedCourseLessons[c.id]?.length ?? 0) >= c.syllabus.length
                    );
                    if (earnedCourses.length === 0) {
                      return (
                        <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-xs text-slate-500 font-medium text-center">
                          {isEn
                            ? 'Complete 100% of any enrolled course to unlock your official certificate!'
                            : 'Selesaikan 100% modul kursus mana saja untuk membuka sertifikat resmimu!'}
                        </div>
                      );
                    }
                    return (
                      <div className="space-y-2">
                        {earnedCourses.map((course) => (
                          <div key={course.id} className="flex items-center justify-between gap-3 bg-amber-50/70 border border-amber-200 rounded-2xl p-3">
                            <div className="min-w-0">
                              <p className="text-xs font-extrabold text-slate-800 truncate">
                                🎓 {isEn ? course.titleEn : course.titleId}
                              </p>
                              <p className="text-[10px] font-bold text-slate-500">{course.instructor}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setCertCourseModal(course)}
                              className="shrink-0 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold text-[11px]"
                            >
                              {isEn ? 'Open' : 'Buka'}
                            </button>
                          </div>
                        ))}
                      </div>
                    );
                  })()}
                </div>
              </div>
            ) : (
              <form onSubmit={handleSaveSettings} className="space-y-4">
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1.5 uppercase">
                    {isEn ? 'Display Name' : 'Nama Tampilan'}
                  </label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007074] outline-none text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1.5 uppercase">
                    {isEn ? 'Daily XP Target' : 'Target XP Harian'}
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {[100, 200, 350, 500].map((goal) => (
                      <button
                        key={goal}
                        type="button"
                        onClick={() => setEditDailyGoal(goal)}
                        className={`py-2.5 rounded-xl text-xs font-extrabold border transition-all ${
                          editDailyGoal === goal ? 'bg-[#007074] text-white border-[#007074]' : 'bg-slate-50 text-slate-600 border-slate-200'
                        }`}
                      >
                        {goal} XP
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1.5 uppercase">
                    {isEn ? 'Primary Practice Language' : 'Bahasa Latihan Utama'}
                  </label>
                  <select
                    value={editTargetLang}
                    onChange={(e) => setEditTargetLang(e.target.value as TargetLanguage)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007074] outline-none text-sm font-medium bg-white"
                  >
                    <option value="en">🇬🇧 English</option>
                    <option value="id">🇮🇩 Bahasa Indonesia</option>
                    <option value="ja">🇯🇵 Japanese</option>
                    <option value="ko">🇰🇷 Korean</option>
                  </select>
                </div>

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setProfileModalTab(null)}
                    className="px-5 py-3 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-100"
                  >
                    {t('btn_cancel')}
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl text-sm font-extrabold text-white bg-[#007074] hover:bg-[#005C60] shadow-md"
                  >
                    {isEn ? 'Save Changes' : 'Simpan Pengaturan'}
                  </button>
                </div>

                {/* Export & Reset Study Data */}
                <div className="pt-5 mt-4 border-t border-slate-100 space-y-2.5">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                    {isEn ? 'Study Data & Backup' : 'Data & Cadangan Belajar'}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={exportProgressJson}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-[#007074] border border-cyan-200 font-extrabold text-xs transition-colors"
                    >
                      📥 {isEn ? 'Export Report (JSON)' : 'Unduh Laporan (JSON)'}
                    </button>
                    {!confirmReset ? (
                      <button
                        type="button"
                        onClick={() => setConfirmReset(true)}
                        className="py-2.5 px-4 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 font-extrabold text-xs transition-colors"
                      >
                        🔄 {isEn ? 'Reset Demo Data' : 'Reset Data Demo'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          resetProgress();
                          setConfirmReset(false);
                        }}
                        className="py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs transition-colors"
                      >
                        ⚠️ {isEn ? 'Confirm Reset?' : 'Yakin Reset? Klik Lagi'}
                      </button>
                    )}
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* LOGIN REQUIRED MODAL */}
      {isLoginRequiredModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-[2rem] p-8 shadow-2xl text-center relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-rose-100 rounded-full blur-2xl opacity-50" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-orange-100 rounded-full blur-2xl opacity-50" />
            <div className="relative z-10">
              <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-rose-100">
                <span className="text-4xl">🔒</span>
              </div>
              <h2 className="text-2xl font-extrabold text-slate-800 mb-2">{t('login_required_title')}</h2>
              <p className="text-slate-500 font-medium text-sm leading-relaxed mb-8">{t('login_required_desc')}</p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => {
                    setIsLoginRequiredModalOpen(false);
                    navigate('/signin');
                  }}
                  className="w-full px-6 py-3.5 font-bold text-white bg-[#007074] hover:bg-teal-700 rounded-xl transition-all shadow-lg shadow-teal-900/20 active:scale-95"
                >
                  {t('login_now')}
                </button>
                <button
                  onClick={() => setIsLoginRequiredModalOpen(false)}
                  className="w-full px-6 py-3.5 font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all active:scale-95"
                >
                  {t('later_btn')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <CommandSpotlight isOpen={isSpotlightOpen} onClose={() => setIsSpotlightOpen(false)} />

      {certCourseModal && (
        <CertificateModal
          studentName={user.name}
          courseTitle={isEn ? certCourseModal.titleEn : certCourseModal.titleId}
          instructor={certCourseModal.instructor}
          language={certCourseModal.language}
          certificateId={`HLE-CERT-${certCourseModal.id}-${new Date().getFullYear()}`}
          isEn={isEn}
          onClose={() => setCertCourseModal(null)}
        />
      )}
    </>
  );
};

export default Navbar;
