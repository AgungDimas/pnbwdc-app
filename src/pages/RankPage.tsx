import React, { useState } from 'react';
import { useTranslation } from 'react-i18next'; 

// --- SVG ICON COMPONENTS ---
const TrophyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 md:w-10 md:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
    <path d="M4 22h16"></path>
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
  </svg>
);

const CrownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-amber-400 drop-shadow-md" viewBox="0 0 24 24" fill="currentColor">
    <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z"></path>
  </svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#007074]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const InfoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="12" y1="16" x2="12" y2="12"></line>
    <line x1="12" y1="8" x2="12.01" y2="8"></line>
  </svg>
);

const ArrowUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="19" x2="12" y2="5"></line>
    <polyline points="5 12 12 5 19 12"></polyline>
  </svg>
);

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

const RefreshIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
    <polyline points="3 3 3 8 8 8"></polyline>
  </svg>
);

// --- INITIAL AVATAR COMPONENT ---
const Avatar = ({ name, colorClass }: { name: string, colorClass: string }) => {
  const initial = name.charAt(0).toUpperCase();
  return (
    <div className={`w-full h-full rounded-full flex items-center justify-center font-extrabold text-white text-lg ${colorClass}`}>
      {initial}
    </div>
  );
};

const RankPage: React.FC = () => {
  const { t, i18n } = useTranslation(); 
  const [activeLeague, setActiveLeague] = useState('Gold');
  
  // STATE BARU UNTUK MODAL RULES
  const [isRulesModalOpen, setIsRulesModalOpen] = useState(false);

  const leagueData: any = {
    'Silver': {
      theme: {
        from: "from-slate-600",
        to: "to-slate-800",
        text: "text-slate-100",
        glow: "shadow-slate-500/30",
      },
      title: t('silver_title'),
      desc: t('silver_desc'),
      topThree: [
        { rank: 2, name: "Oliver Smith", xp: "4,850", avatarColor: "bg-blue-500", flag: "US", color: "text-slate-300", height: "h-32" },
        { rank: 1, name: "Alex Johnson", xp: "5,500", avatarColor: "bg-emerald-500", flag: "UK", color: "text-amber-300", height: "h-40" },
        { rank: 3, name: "Maria Garcia", xp: "4,100", avatarColor: "bg-indigo-500", flag: "ES", color: "text-orange-400", height: "h-28" }
      ],
      otherUsers: [
        { rank: 4, name: "Yuki Tanaka", xp: "3,200", avatarColor: "bg-pink-400", flag: "JP", isCurrentUser: false, status: "Secure" },
        { rank: 5, name: "Agung Dimas", xp: "2,800", avatarColor: "bg-[#007074]", flag: "ID", isCurrentUser: true, status: "Demotion Risk" },
        { rank: 18, name: "David Chen", xp: "900", avatarColor: "bg-slate-500", flag: "SG", isCurrentUser: false, status: "Demotion" },
        { rank: 19, name: "Siti Nur", xp: "750", avatarColor: "bg-orange-400", flag: "MY", isCurrentUser: false, status: "Demotion" },
      ]
    },
    'Gold': {
      theme: {
        from: "from-amber-500",
        to: "to-amber-700",
        text: "text-amber-50",
        glow: "shadow-amber-500/40",
      },
      title: t('gold_title'),
      desc: t('gold_desc'),
      topThree: [
        { rank: 2, name: "Hiroshi Sato", xp: "14,850", avatarColor: "bg-red-500", flag: "JP", color: "text-amber-200", height: "h-32" },
        { rank: 1, name: "Agung Dimas", xp: "18,500", avatarColor: "bg-[#007074]", flag: "ID", isCurrentUser: true, color: "text-amber-100", height: "h-40" },
        { rank: 3, name: "Chloe Dupont", xp: "12,100", avatarColor: "bg-teal-500", flag: "FR", color: "text-amber-300", height: "h-28" }
      ],
      otherUsers: [
        { rank: 4, name: "Lee Wei", xp: "11,200", avatarColor: "bg-blue-600", flag: "CN", isCurrentUser: false, status: "Secure" },
        { rank: 5, name: "John Smith", xp: "10,800", avatarColor: "bg-slate-700", flag: "AU", isCurrentUser: false, status: "Secure" },
        { rank: 6, name: "Nadia Ayu", xp: "9,450", avatarColor: "bg-pink-400", flag: "ID", isCurrentUser: false, status: "Promotion Zone" },
        { rank: 18, name: "Emma Watson", xp: "4,200", avatarColor: "bg-rose-500", flag: "CA", isCurrentUser: false, status: "Demotion" },
        { rank: 19, name: "Sokha Heng", xp: "3,100", avatarColor: "bg-pink-500", flag: "KH", isCurrentUser: false, status: "Demotion" },
      ]
    },
    'Diamond': {
      theme: {
        from: "from-cyan-400",
        to: "to-cyan-600",
        text: "text-cyan-50",
        glow: "shadow-cyan-400/50",
      },
      title: t('diamond_title'),
      desc: t('diamond_desc'),
      topThree: [
        { rank: 2, name: "Alexei V.", xp: "89,200", avatarColor: "bg-sky-600", flag: "RU", color: "text-cyan-100", height: "h-32" },
        { rank: 1, name: "Yuki T.", xp: "94,500", avatarColor: "bg-rose-600", flag: "JP", color: "text-white", height: "h-40" },
        { rank: 3, name: "Maria C.", xp: "82,100", avatarColor: "bg-emerald-600", flag: "BR", color: "text-cyan-200", height: "h-28" }
      ],
      otherUsers: [
        { rank: 4, name: "David S.", xp: "78,400", avatarColor: "bg-slate-700", flag: "US", isCurrentUser: false, status: "Secure" },
        { rank: 5, name: "Jin Woo", xp: "75,000", avatarColor: "bg-slate-600", flag: "KR", isCurrentUser: false, status: "Secure" },
        { rank: 18, name: "Agung Dimas", xp: "45,200", avatarColor: "bg-[#007074]", flag: "ID", isCurrentUser: true, status: "Demotion Risk" },
        { rank: 19, name: "Emma W.", xp: "42,100", avatarColor: "bg-rose-500", flag: "UK", isCurrentUser: false, status: "Demotion" },
      ]
    }
  };

  const currentData = leagueData[activeLeague];

  const getStatusTranslation = (status: string) => {
    switch(status) {
      case 'Secure': return t('status_secure');
      case 'Promotion Zone': return t('status_promotion_zone');
      case 'Demotion Risk': return t('status_demotion_risk');
      case 'Demotion': return t('status_demotion');
      default: return status;
    }
  };

  return (
    <div className="bg-[#EBF4F6] min-h-screen pt-24 pb-20 md:pb-12 font-sans relative selection:bg-cyan-200 selection:text-cyan-900">
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-300 rounded-full blur-[120px] opacity-20 pointer-events-none"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-teal-500 rounded-full blur-[100px] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* =========================================
              LEFT SIDEBAR
              ========================================= */}
          <aside className="lg:col-span-3">
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300 sticky top-28">
              <h3 className="font-extrabold text-slate-800 text-sm mb-6 flex items-center gap-2">
                <TrophyIcon /> {t('sidebar_title')}
              </h3>
              
              <nav className="flex flex-col gap-2">
                {['Silver', 'Gold', 'Diamond'].map((league) => (
                  <button 
                    key={league}
                    onClick={() => setActiveLeague(league)}
                    className={`flex items-center justify-between gap-3 px-4 py-3.5 text-sm font-bold rounded-xl transition-all w-full text-left border ${
                      activeLeague === league 
                        ? 'bg-cyan-50 text-[#007074] border-cyan-100 shadow-sm scale-[1.03]' 
                        : 'text-slate-500 hover:bg-slate-50 border-transparent'
                    }`}
                  >
                    <span>{league === 'Silver' ? (i18n.language === 'en' ? 'Silver' : 'Perak') : league === 'Gold' ? (i18n.language === 'en' ? 'Gold' : 'Emas') : (i18n.language === 'en' ? 'Diamond' : 'Berlian')} {t('league_suffix')}</span>
                    {activeLeague === league && <span className="flex h-2 w-2 rounded-full bg-cyan-500 animate-pulse"></span>}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* =========================================
              MAIN CONTENT AREA
              ========================================= */}
          <main className="col-span-1 lg:col-span-9 flex flex-col">
            
            <div className={`bg-white rounded-[2.5rem] p-6 sm:p-10 shadow-sm border border-slate-100 mb-8 relative overflow-hidden transition-all duration-500 ${currentData.theme.glow}`}>
                
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4 pb-8 border-b border-slate-100 relative z-10">
                    <div>
                        <span className={`inline-block px-3 py-1 bg-gradient-to-br ${currentData.theme.from} ${currentData.theme.to} ${currentData.theme.text} text-[10px] font-extrabold rounded-full uppercase tracking-widest mb-3`}>
                            {activeLeague === 'Silver' ? (i18n.language === 'en' ? 'Silver' : 'Perak') : activeLeague === 'Gold' ? (i18n.language === 'en' ? 'Gold' : 'Emas') : (i18n.language === 'en' ? 'Diamond' : 'Berlian')} {t('league_suffix')}
                        </span>
                        <h1 className="text-3xl font-extrabold text-[#003B40] tracking-tight">{currentData.title}</h1>
                        <p className="text-slate-500 max-w-lg text-sm mt-1.5 font-medium leading-relaxed">{currentData.desc}</p>
                    </div>
                </div>

                {/* BAGIAN PODIUM TERPUSAT */}
                <div className="flex justify-center items-center gap-2 sm:gap-6 mb-16 pt-8 relative max-w-lg mx-auto">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-br from-cyan-200 via-white to-white rounded-full blur-[70px] opacity-30"></div>
                    
                    {currentData.topThree.map((winner: any) => (
                        <div key={winner.rank} className={`flex flex-col items-center relative group ${winner.rank === 1 ? 'w-40 sm:w-56 scale-[1.15] z-20' : 'w-24 sm:w-32 z-10'}`}>
                            
                            {/* Mahkota Juara 1 */}
                            {winner.rank === 1 && (
                                <div className="absolute -top-12 animate-bounce z-30 flex flex-col items-center">
                                    <CrownIcon />
                                    <span className="text-[10px] bg-slate-900 text-amber-300 font-extrabold px-3 py-1 rounded-full border border-amber-300/30">{t('master_tag')}</span>
                                </div>
                            )}
                            
                            {/* Avatar Pemenang */}
                            <div className={`relative z-10 w-20 h-20 sm:w-28 sm:h-28 rounded-full border-4 ${winner.rank === 1 ? 'border-amber-400' : 'border-white'} shadow-xl overflow-hidden mb-[-1.5rem] bg-slate-100 group-hover:-translate-y-2 transition-transform duration-300`}>
                                <Avatar name={winner.name} colorClass={winner.avatarColor} />
                                <div className="absolute bottom-1 right-1 bg-slate-800 text-white text-[9px] font-bold rounded-tl-lg px-1.5 py-0.5">
                                    {winner.flag}
                                </div>
                            </div>

                            {/* Info Detail Pemenang */}
                            <div className={`text-center pt-8 pb-3 px-3 w-full rounded-t-xl rounded-b-2xl shadow-inner ${winner.rank === 1 ? 'bg-white/90' : 'bg-slate-100/50'} relative z-0 backdrop-blur-sm border border-slate-200/50`}>
                                <h3 className={`font-extrabold text-slate-800 ${winner.rank === 1 ? 'text-lg' : 'text-sm'} flex items-center justify-center flex-wrap gap-1 leading-snug`}>
                                    {winner.name.split(' ')[0]} <br /> {winner.name.split(' ')[1]}
                                    {winner.isCurrentUser && <span className="text-[9px] bg-cyan-500 text-white px-1.5 py-0.5 rounded uppercase tracking-wider">{t('you_tag')}</span>}
                                </h3>
                                <p className={`text-xs font-black mt-2 ${winner.rank === 1 ? 'text-amber-500' : 'text-slate-400'}`}>
                                    {winner.xp} XP
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* TIMER COUNTDOWN & TOMBOL RULES */}
                <div className="bg-cyan-50/50 border border-cyan-100/70 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-center mb-10 shadow-inner gap-4">
                    <div className="flex items-center gap-3">
                        <ClockIcon />
                        <div>
                            <p className="text-[10px] font-extrabold text-cyan-600 uppercase tracking-widest mb-0.5">{t('timer_title')}</p>
                            <p className="text-xl font-black text-slate-800 tracking-tight">2 {t('days')}, 4 {t('hours')}</p>
                        </div>
                    </div>
                    {/* TRIGGER MODAL RULES */}
                    <button 
                      onClick={() => setIsRulesModalOpen(true)}
                      className="text-xs font-extrabold text-white bg-[#007074] hover:bg-[#005C60] transition-all px-6 py-3 rounded-xl shadow-md active:scale-95 whitespace-nowrap"
                    >
                        {t('view_rules')}
                    </button>
                </div>

                {/* DAFTAR PENGGUNA LAINNYA */}
                <div className="flex flex-col gap-3 relative animate-in fade-in duration-700">
                    {currentData.otherUsers.map((user: any) => (
                    <React.Fragment key={`${activeLeague}-${user.rank}`}>
                        
                        {/* Demotion Line */}
                        {user.rank === 18 && (
                            <div className="flex items-center gap-4 my-4 opacity-80">
                                <div className="h-px bg-rose-200 flex-1"></div>
                                <span className="text-[9px] uppercase font-black tracking-widest text-rose-500 bg-rose-50 px-3 py-1 rounded-full">⚠️ {t('degradation_line')} ⚠️</span>
                                <div className="h-px bg-rose-200 flex-1"></div>
                            </div>
                        )}

                        <div 
                        className={`flex items-center justify-between p-4 rounded-xl transition-all duration-300 border ${
                            user.isCurrentUser 
                            ? 'bg-white border-2 border-cyan-400 shadow-md scale-[1.01]' 
                            : user.status === 'Demotion Risk' || user.status === 'Demotion'
                                ? 'bg-rose-50/40 border-rose-100 opacity-90'
                                : 'bg-slate-50/50 hover:bg-slate-100/70 border-slate-100'
                        }`}
                        >
                        <div className="flex items-center gap-3 sm:gap-5">
                            <span className={`w-8 text-center font-black text-xl leading-none ${
                                user.isCurrentUser ? 'text-[#007074]' : 
                                user.status === 'Demotion Risk' || user.status === 'Demotion' ? 'text-rose-400' : 'text-slate-300'
                            }`}>
                                #{user.rank}
                            </span>
                            
                            <div className="relative w-12 h-12 shrink-0">
                                <div className={`w-full h-full rounded-full border-2 shadow-sm overflow-hidden ${user.isCurrentUser ? 'border-cyan-400' : 'border-white'}`}>
                                    <Avatar name={user.name} colorClass={user.avatarColor} />
                                </div>
                                <span className="absolute -bottom-1 -right-1 bg-slate-800 text-white text-[8px] font-bold rounded px-1 border border-white">
                                    {user.flag}
                                </span>
                            </div>
                            
                            <div>
                            <h4 className={`font-extrabold text-sm ${user.isCurrentUser ? 'text-[#007074]' : 'text-slate-800'}`}>
                                {user.name} 
                                {user.isCurrentUser && <span className="text-[9px] ml-2 bg-cyan-500 text-white font-black px-1.5 py-0.5 rounded uppercase tracking-wider shadow-sm">{t('you_tag')}</span>}
                            </h4>
                            {user.status === 'Demotion Risk' && <p className="text-[10px] font-extrabold text-rose-500 mt-0.5">⚠️ {getStatusTranslation(user.status)}</p>}
                            {user.status === 'Promotion Zone' && <p className="text-[10px] font-extrabold text-emerald-600 mt-0.5">✨ {getStatusTranslation(user.status)}</p>}
                            {user.status === 'Secure' && <p className="text-[10px] font-extrabold text-cyan-600 mt-0.5">{getStatusTranslation(user.status)}</p>}
                            </div>
                        </div>
                        
                        <div className="text-right flex items-center gap-2">
                            <span className={`font-black text-lg ${user.isCurrentUser ? 'text-[#007074]' : user.status === 'Demotion' ? 'text-rose-600' : 'text-slate-600'}`}>
                                {user.xp} <span className={`text-[10px] uppercase tracking-wider ${user.isCurrentUser ? 'text-cyan-600' : 'text-slate-400'}`}>XP</span>
                            </span>
                            {user.status === 'Demotion' && <span className="text-rose-500">▼</span>}
                            {user.status === 'Secure' && <span className="text-cyan-500">━</span>}
                            {user.status === 'Promotion Zone' && <span className="text-emerald-500">▲</span>}
                        </div>
                        </div>
                    </React.Fragment>
                    ))}
                </div>

            </div>
          </main>
        </div>
      </div>

      {/* =========================================
          MODAL ATURAN ARENA NEXUS (POP UP)
          ========================================= */}
      {isRulesModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-[2rem] p-8 shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-300">
            
            {/* Dekorasi Background Modal */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-100 rounded-full blur-2xl opacity-60"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-amber-100 rounded-full blur-2xl opacity-60"></div>
            
            <div className="flex justify-between items-center mb-6 relative z-10">
              <h2 className="text-xl font-extrabold text-[#003B40] flex items-center gap-2">
                <InfoIcon /> {t('rules_title')}
              </h2>
              <button 
                onClick={() => setIsRulesModalOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-500 transition-colors"
              >
                <span className="text-xl font-bold transform">✕</span>
              </button>
            </div>
            
            <div className="space-y-6 relative z-10">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 text-[#007074] flex items-center justify-center shrink-0 border border-cyan-100">
                  <ShieldIcon />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-sm mb-1">{t('rule_1_title')}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    {t('rule_1_desc')}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0 border border-emerald-100">
                  <ArrowUpIcon />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-sm mb-1">{t('rule_2_title')}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    {t('rule_2_desc')}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0 border border-amber-100">
                  <RefreshIcon />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-sm mb-1">{t('rule_3_title')}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    {t('rule_3_desc')}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 relative z-10">
              <button 
                onClick={() => setIsRulesModalOpen(false)} 
                className="w-full px-6 py-3.5 font-extrabold text-white bg-[#007074] hover:bg-[#005C60] rounded-xl transition-all shadow-md shadow-teal-900/20 active:scale-95 text-sm"
              >
                {t('btn_understand')}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default RankPage;