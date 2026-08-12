import React, { useState } from 'react';

// --- KOMPONEN IKON SVG (Pengganti Emoji) ---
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

// --- KOMPONEN AVATAR INISIAL (Bebas Dicebear) ---
const Avatar = ({ name, colorClass }: { name: string, colorClass: string }) => {
  const initial = name.charAt(0).toUpperCase();
  return (
    <div className={`w-full h-full rounded-full flex items-center justify-center font-extrabold text-white text-lg ${colorClass}`}>
      {initial}
    </div>
  );
};

// --- DATA DINAMIS UNTUK SETIAP LIGA ---
const leagueData: any = {
  'Perak': {
    bgTheme: "bg-gradient-to-b from-slate-700 to-slate-800",
    glowColor: "bg-slate-300",
    title: "Liga Perak Asia",
    desc: "Langkah awalmu menuju kejayaan. Tembus top 10 untuk promosi ke Liga Emas!",
    topThree: [
      { rank: 2, name: "Budi Santoso", xp: "4.850", avatarColor: "bg-cyan-500", flag: "ID", color: "from-slate-300 to-slate-400", height: "h-32" },
      { rank: 1, name: "Agung Dimas", xp: "5.500", avatarColor: "bg-amber-500", flag: "ID", color: "from-slate-100 to-slate-300", height: "h-40" },
      { rank: 3, name: "Arif M.", xp: "4.100", avatarColor: "bg-emerald-500", flag: "MY", color: "from-slate-400 to-slate-500", height: "h-28" }
    ],
    otherUsers: [
      { rank: 4, name: "Kyaw Tun", xp: "3.200", avatarColor: "bg-indigo-400", flag: "MM", isCurrentUser: false, status: "safe" },
      { rank: 5, name: "Sokha", xp: "2.800", avatarColor: "bg-pink-400", flag: "KH", isCurrentUser: false, status: "safe" },
      { rank: 18, name: "Ali", xp: "900", avatarColor: "bg-slate-400", flag: "BN", isCurrentUser: false, status: "demotion" },
      { rank: 19, name: "Rina A.", xp: "750", avatarColor: "bg-orange-400", flag: "ID", isCurrentUser: false, status: "demotion" },
    ]
  },
  'Emas': {
    bgTheme: "bg-gradient-to-b from-[#003B40] to-[#001F22]",
    glowColor: "bg-amber-500",
    title: "Liga Emas Asia",
    desc: "Persaingan semakin ketat. Pertahankan posisimu untuk promosi ke Berlian!",
    topThree: [
      { rank: 2, name: "Kenji M.", xp: "14.850", avatarColor: "bg-red-500", flag: "JP", color: "from-slate-200 to-slate-400", height: "h-32" },
      { rank: 1, name: "Nadia Ayu", xp: "18.500", avatarColor: "bg-amber-500", flag: "ID", color: "from-amber-300 to-amber-500", height: "h-40" },
      { rank: 3, name: "Chen Wei", xp: "12.100", avatarColor: "bg-red-600", flag: "SG", color: "from-orange-400 to-orange-600", height: "h-28" }
    ],
    otherUsers: [
      { rank: 4, name: "Siti N.", xp: "11.200", avatarColor: "bg-blue-500", flag: "MY", isCurrentUser: false, status: "safe" },
      { rank: 5, name: "Lee Joon", xp: "10.800", avatarColor: "bg-cyan-600", flag: "KR", isCurrentUser: false, status: "safe" },
      { rank: 6, name: "Agung Dimas", xp: "9.450", avatarColor: "bg-[#007074]", flag: "ID", isCurrentUser: true, status: "promotion" },
      { rank: 7, name: "Nawat K.", xp: "8.900", avatarColor: "bg-purple-500", flag: "TH", isCurrentUser: false, status: "safe" },
      { rank: 18, name: "Tran Van", xp: "4.200", avatarColor: "bg-red-400", flag: "VN", isCurrentUser: false, status: "demotion" },
      { rank: 19, name: "John Doe", xp: "3.100", avatarColor: "bg-slate-500", flag: "PH", isCurrentUser: false, status: "demotion" },
    ]
  },
  'Berlian': {
    bgTheme: "bg-gradient-to-b from-[#1e1b4b] to-black",
    glowColor: "bg-cyan-400",
    title: "Liga Berlian Global",
    desc: "Puncak klasemen! Hanya master bahasa sejati yang mampu bertahan di zona ini.",
    topThree: [
      { rank: 2, name: "Alexei V.", xp: "89.200", avatarColor: "bg-blue-600", flag: "RU", color: "from-slate-200 to-slate-400", height: "h-32" },
      { rank: 1, name: "Yuki T.", xp: "94.500", avatarColor: "bg-rose-500", flag: "JP", color: "from-cyan-300 to-blue-400", height: "h-40" },
      { rank: 3, name: "Maria C.", xp: "82.100", avatarColor: "bg-emerald-600", flag: "BR", color: "from-orange-400 to-orange-600", height: "h-28" }
    ],
    otherUsers: [
      { rank: 4, name: "David S.", xp: "78.400", avatarColor: "bg-indigo-500", flag: "US", isCurrentUser: false, status: "safe" },
      { rank: 5, name: "Jin Woo", xp: "75.000", avatarColor: "bg-slate-700", flag: "KR", isCurrentUser: false, status: "safe" },
      { rank: 18, name: "Emma W.", xp: "45.200", avatarColor: "bg-pink-500", flag: "UK", isCurrentUser: false, status: "demotion" },
      { rank: 19, name: "Agung Dimas", xp: "42.100", avatarColor: "bg-[#007074]", flag: "ID", isCurrentUser: true, status: "demotion" },
    ]
  }
};

const RankPage: React.FC = () => {
  const [activeLeague, setActiveLeague] = useState('Emas');
  const currentData = leagueData[activeLeague];

  return (
    <div className="bg-[#F8FAFC] min-h-screen pt-20 pb-20 md:pb-12 font-sans selection:bg-cyan-200 selection:text-cyan-900">
      
      {/* HEADER BANNER TINGKAT LIGA (Tema Berubah Dinamis) */}
      <div className={`pt-12 pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-700 ease-in-out ${currentData.bgTheme}`}>
        
        {/* Dekorasi Efek Cahaya */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className={`absolute bottom-0 left-0 w-48 h-48 rounded-full blur-3xl opacity-25 translate-y-1/2 -translate-x-1/2 transition-colors duration-700 ${currentData.glowColor}`}></div>

        <div className="max-w-3xl mx-auto relative z-10 text-center">
          <div className="flex justify-center mb-4 text-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.5)]">
            <TrophyIcon />
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-4 tracking-tight">
            {currentData.title}
          </h1>
          <p className="text-white/80 font-medium mb-10 max-w-lg mx-auto leading-relaxed h-12 text-sm sm:text-base">
            {currentData.desc}
          </p>
          
          <div className="flex justify-center">
            <div className="bg-white/10 backdrop-blur-md p-1.5 rounded-2xl inline-flex gap-1 border border-white/20 shadow-2xl">
              {['Perak', 'Emas', 'Berlian'].map((league) => (
                <button 
                  key={league}
                  onClick={() => setActiveLeague(league)}
                  className={`px-8 py-3 rounded-xl text-sm font-extrabold transition-all duration-300 ${
                    activeLeague === league 
                      ? 'bg-white text-[#003B40] shadow-lg scale-105' 
                      : 'text-white/70 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  Liga {league}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* KONTEN UTAMA */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 mb-12">
        <div className="bg-white rounded-[2.5rem] p-6 sm:p-10 shadow-2xl shadow-slate-900/10 border border-slate-100 min-h-[500px]">
          
          {/* BAGIAN PODIUM */}
          <div className="flex justify-center items-end gap-2 sm:gap-6 mb-16 pt-8">
            {currentData.topThree.map((winner: any) => (
              <div key={winner.rank} className="flex flex-col items-center w-24 sm:w-32 relative group animate-in fade-in slide-in-from-bottom-8 duration-500">
                
                {/* Mahkota Juara 1 */}
                {winner.rank === 1 && (
                  <div className="absolute -top-12 animate-bounce z-20">
                    <CrownIcon />
                  </div>
                )}
                
                {/* Avatar Pemenang */}
                <div className={`relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 ${winner.rank === 1 ? 'border-amber-400' : 'border-white'} shadow-xl overflow-hidden mb-[-1.5rem] bg-slate-100 group-hover:-translate-y-2 transition-transform duration-300`}>
                  <Avatar name={winner.name} colorClass={winner.avatarColor} />
                  <div className="absolute bottom-0 right-0 bg-slate-800 text-white text-[9px] font-bold rounded-tl-lg px-1.5 py-0.5">
                    {winner.flag}
                  </div>
                </div>

                {/* Balok Podium 3D (Glassmorphism Style) */}
                <div className={`w-full ${winner.height} bg-gradient-to-t ${winner.color} rounded-t-3xl shadow-[inset_0px_4px_15px_rgba(255,255,255,0.6)] flex flex-col items-center justify-start pt-8 text-white relative overflow-hidden transition-all duration-500 border-x border-t border-white/40 backdrop-blur-sm`}>
                  <div className="absolute inset-0 bg-white/30" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 30%, 0 60%)' }}></div>
                  <span className="font-black text-5xl drop-shadow-md relative z-10 opacity-90">{winner.rank}</span>
                </div>
                
                {/* Info Detail Pemenang */}
                <div className="text-center mt-5">
                  <h3 className="font-extrabold text-slate-800 text-sm flex items-center justify-center flex-wrap gap-1">
                    {winner.name} 
                    {winner.name === "Agung Dimas" && <span className="text-[9px] bg-cyan-500 text-white px-1.5 py-0.5 rounded uppercase tracking-wider">Anda</span>}
                  </h3>
                  <p className={`text-xs font-black mt-1 ${winner.rank === 1 ? 'text-amber-500' : 'text-slate-400'}`}>
                    {winner.xp} XP
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* TIMER COUNTDOWN LIGA */}
          <div className="bg-cyan-50/50 border border-cyan-100 rounded-2xl p-5 flex justify-between items-center mb-10 shadow-inner relative overflow-hidden">
            <div className="absolute right-0 top-0 w-32 h-32 bg-cyan-200 blur-3xl opacity-30"></div>
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm border border-cyan-50">
                <ClockIcon />
              </div>
              <div>
                <p className="text-[10px] font-extrabold text-cyan-600 uppercase tracking-widest mb-0.5">Musim Liga Berakhir Dalam</p>
                <p className="text-lg font-black text-slate-800">2 Hari, 4 Jam</p>
              </div>
            </div>
            <button className="text-xs font-extrabold text-white bg-[#007074] hover:bg-teal-700 transition-colors px-5 py-2.5 rounded-xl shadow-md active:scale-95 relative z-10">
              Lihat Aturan
            </button>
          </div>

          {/* DAFTAR PENGGUNA LAINNYA */}
          <div className="flex flex-col gap-3 relative animate-in fade-in duration-700">
            {currentData.otherUsers.map((user: any) => (
              <React.Fragment key={`${activeLeague}-${user.rank}`}>
                
                {/* Garis Pembatas Zona Degradasi */}
                {user.rank === 18 && (
                  <div className="flex items-center gap-4 my-4 opacity-80">
                    <div className="h-px bg-rose-200 flex-1 border-dashed border-b-2 border-rose-300"></div>
                    <span className="text-[9px] uppercase font-black tracking-widest text-rose-500 bg-rose-50 px-3 py-1 rounded-full border border-rose-100">↓ Zona Degradasi ↓</span>
                    <div className="h-px bg-rose-200 flex-1 border-dashed border-b-2 border-rose-300"></div>
                  </div>
                )}

                <div 
                  className={`flex items-center justify-between p-4 rounded-2xl transition-all duration-300 ${
                    user.isCurrentUser 
                      ? 'bg-gradient-to-r from-cyan-50 to-white border-2 border-cyan-400 shadow-md transform scale-[1.02] z-10' 
                      : user.status === 'demotion' 
                        ? 'bg-rose-50/40 border border-rose-100 opacity-90'
                        : 'hover:bg-slate-50 border border-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-5">
                    <span className={`w-6 text-center font-black text-lg ${
                      user.isCurrentUser ? 'text-[#007074]' : 
                      user.status === 'demotion' ? 'text-rose-400' : 'text-slate-300'
                    }`}>
                      {user.rank}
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
                        {user.isCurrentUser && <span className="text-[9px] ml-2 bg-cyan-500 text-white font-black px-1.5 py-0.5 rounded uppercase tracking-wider shadow-sm">Anda</span>}
                      </h4>
                      {user.status === 'demotion' && <p className="text-[10px] font-extrabold text-rose-500 mt-1">⚠️ Berisiko Turun Liga</p>}
                      {user.isCurrentUser && user.status === 'promotion' && <p className="text-[10px] font-extrabold text-emerald-600 mt-1">✨ Aman di Zona Promosi</p>}
                      {user.isCurrentUser && user.status === 'safe' && <p className="text-[10px] font-extrabold text-cyan-600 mt-1">Terus kumpulkan XP!</p>}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <span className={`font-black text-lg ${user.isCurrentUser ? 'text-[#007074]' : user.status === 'demotion' ? 'text-rose-600' : 'text-slate-600'}`}>
                      {user.xp} <span className={`text-[10px] uppercase tracking-wider ${user.isCurrentUser ? 'text-cyan-600' : 'text-slate-400'}`}>XP</span>
                    </span>
                  </div>
                </div>
              </React.Fragment>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default RankPage;