import React, { useState } from 'react';

// --- DATA DINAMIS UNTUK SETIAP LIGA ---
const leagueData: any = {
  'Perak': {
    bgTheme: "bg-slate-700",
    glowColor: "bg-slate-300",
    title: "Liga Perak Asia",
    desc: "Langkah awalmu menuju kejayaan. Tembus top 10 untuk promosi ke Liga Emas!",
    topThree: [
      { rank: 2, name: "Budi Santoso", xp: "4.850", avatar: "12", flag: "🇮🇩", color: "from-slate-300 to-slate-400", height: "h-32" },
      { rank: 1, name: "Dimas P.", xp: "5.500", avatar: "5", flag: "🇮🇩", color: "from-amber-300 to-amber-500", height: "h-40" }, // Anda juara 1 di sini!
      { rank: 3, name: "Arif M.", xp: "4.100", avatar: "33", flag: "🇲🇾", color: "from-orange-400 to-orange-600", height: "h-28" }
    ],
    otherUsers: [
      { rank: 4, name: "Kyaw Tun", xp: "3.200", avatar: "15", flag: "🇲🇲", isCurrentUser: false, status: "safe" },
      { rank: 5, name: "Sokha", xp: "2.800", avatar: "22", flag: "🇰🇭", isCurrentUser: false, status: "safe" },
      { rank: 18, name: "Ali", xp: "900", avatar: "44", flag: "🇧🇳", isCurrentUser: false, status: "demotion" },
      { rank: 19, name: "Rina A.", xp: "750", avatar: "9", flag: "🇮🇩", isCurrentUser: false, status: "demotion" },
    ]
  },
  'Emas': {
    bgTheme: "bg-[#003B40]",
    glowColor: "bg-amber-500",
    title: "Liga Emas Asia",
    desc: "Bersainglah dengan pelajar di seluruh Asia. Top 10 akan promosi ke Liga Berlian minggu depan!",
    topThree: [
      { rank: 2, name: "Kenji M.", xp: "14.850", avatar: "11", flag: "🇯🇵", color: "from-slate-300 to-slate-400", height: "h-32" },
      { rank: 1, name: "Nadia Ayu", xp: "18.500", avatar: "47", flag: "🇮🇩", color: "from-amber-300 to-amber-500", height: "h-40" },
      { rank: 3, name: "Chen Wei", xp: "12.100", avatar: "9", flag: "🇸🇬", color: "from-orange-400 to-orange-600", height: "h-28" }
    ],
    otherUsers: [
      { rank: 4, name: "Siti Nurhaliza", xp: "11.200", avatar: "15", flag: "🇲🇾", isCurrentUser: false, status: "safe" },
      { rank: 5, name: "Lee Joon", xp: "10.800", avatar: "22", flag: "🇰🇷", isCurrentUser: false, status: "safe" },
      { rank: 6, name: "Dimas P.", xp: "9.450", avatar: "5", flag: "🇮🇩", isCurrentUser: true, status: "promotion" }, // Anda di zona promosi
      { rank: 7, name: "Nawat K.", xp: "8.900", avatar: "33", flag: "🇹🇭", isCurrentUser: false, status: "safe" },
      { rank: 18, name: "Tran Van", xp: "4.200", avatar: "44", flag: "🇻🇳", isCurrentUser: false, status: "demotion" },
      { rank: 19, name: "John Doe", xp: "3.100", avatar: "12", flag: "🇵🇭", isCurrentUser: false, status: "demotion" },
    ]
  },
  'Berlian': {
    bgTheme: "bg-[#1e1b4b]", // Ungu/Biru Gelap super eksklusif
    glowColor: "bg-cyan-400",
    title: "Liga Berlian Global",
    desc: "Puncak klasemen! Hanya master bahasa sejati yang mampu bertahan di zona tanpa ampun ini.",
    topThree: [
      { rank: 2, name: "Alexei V.", xp: "89.200", avatar: "55", flag: "🇷🇺", color: "from-slate-300 to-slate-400", height: "h-32" },
      { rank: 1, name: "Yuki T.", xp: "94.500", avatar: "32", flag: "🇯🇵", color: "from-amber-300 to-amber-500", height: "h-40" },
      { rank: 3, name: "Maria C.", xp: "82.100", avatar: "10", flag: "🇧🇷", color: "from-orange-400 to-orange-600", height: "h-28" }
    ],
    otherUsers: [
      { rank: 4, name: "David S.", xp: "78.400", avatar: "8", flag: "🇺🇸", isCurrentUser: false, status: "safe" },
      { rank: 5, name: "Jin Woo", xp: "75.000", avatar: "14", flag: "🇰🇷", isCurrentUser: false, status: "safe" },
      { rank: 18, name: "Emma W.", xp: "45.200", avatar: "21", flag: "🇬🇧", isCurrentUser: false, status: "demotion" },
      { rank: 19, name: "Dimas P.", xp: "42.100", avatar: "5", flag: "🇮🇩", isCurrentUser: true, status: "demotion" }, // Anda kesulitan di liga ini
    ]
  }
};

const RankPage: React.FC = () => {
  // State untuk melacak liga yang aktif (Default: Emas)
  const [activeLeague, setActiveLeague] = useState('Emas');
  
  // Mengambil data berdasarkan liga yang diklik
  const currentData = leagueData[activeLeague];

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-24 md:pb-0 font-sans selection:bg-cyan-200 selection:text-cyan-900">
      
      {/* HEADER BANNER TINGKAT LIGA (Tema Berubah Dinamis) */}
      <div className={`pt-12 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-700 ease-in-out ${currentData.bgTheme}`}>
        
        {/* Dekorasi Efek Cahaya */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-400 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className={`absolute bottom-0 left-0 w-48 h-48 rounded-full blur-3xl opacity-25 translate-y-1/2 -translate-x-1/2 transition-colors duration-700 ${currentData.glowColor}`}></div>

        <div className="max-w-3xl mx-auto relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 flex items-center justify-center gap-3 transition-all">
            <span className="text-4xl drop-shadow-lg">🏆</span> {currentData.title}
          </h1>
          <p className="text-white/80 font-medium mb-8 max-w-lg mx-auto leading-relaxed h-12">
            {currentData.desc}
          </p>
          
          <div className="flex justify-center">
            <div className="bg-white/10 backdrop-blur-md p-1.5 rounded-full inline-flex gap-1 border border-white/20 shadow-xl">
              {['Perak', 'Emas', 'Berlian'].map((league) => (
                <button 
                  key={league}
                  onClick={() => setActiveLeague(league)}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                    activeLeague === league 
                      ? 'bg-white text-slate-800 shadow-md scale-105' 
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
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
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20 mb-12">
        <div className="bg-white rounded-[2rem] p-6 sm:p-10 shadow-xl shadow-slate-900/5 border border-slate-100 min-h-[500px]">
          
          {/* BAGIAN PODIUM */}
          <div className="flex justify-center items-end gap-2 sm:gap-6 mb-12 pt-8">
            {currentData.topThree.map((winner: any) => (
              <div key={winner.rank} className="flex flex-col items-center w-24 sm:w-32 relative group animate-in fade-in slide-in-from-bottom-8 duration-500">
                
                {/* Mahkota Juara 1 */}
                {winner.rank === 1 && (
                  <div className="absolute -top-10 text-4xl animate-bounce drop-shadow-md z-20">👑</div>
                )}
                
                {/* Avatar Pemenang */}
                <div className={`relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 ${winner.rank === 1 ? 'border-amber-400' : 'border-white'} shadow-lg overflow-hidden mb-[-1.5rem] bg-slate-100 group-hover:-translate-y-2 transition-transform duration-300`}>
                  <img src={`https://i.pravatar.cc/150?img=${winner.avatar}`} alt={winner.name} className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 right-0 bg-white text-xs rounded-full w-6 h-6 flex items-center justify-center shadow-md border border-slate-100">
                    {winner.flag}
                  </div>
                </div>

                {/* Balok Podium 3D */}
                <div className={`w-full ${winner.height} bg-gradient-to-t ${winner.color} rounded-t-2xl shadow-[inset_0px_4px_10px_rgba(255,255,255,0.4)] flex flex-col items-center justify-start pt-8 text-white relative overflow-hidden transition-all duration-500`}>
                  <div className="absolute inset-0 bg-white opacity-20" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 30%, 0 70%)' }}></div>
                  <span className="font-black text-4xl drop-shadow-md relative z-10">{winner.rank}</span>
                </div>
                
                {/* Info Detail Pemenang */}
                <div className="text-center mt-4">
                  <h3 className="font-extrabold text-slate-800 text-sm">
                    {winner.name} {winner.name === "Dimas P." && <span className="text-[10px] ml-1 bg-cyan-500 text-white px-1.5 py-0.5 rounded uppercase">Anda</span>}
                  </h3>
                  <p className={`text-xs font-black mt-0.5 ${winner.rank === 1 ? 'text-amber-500' : 'text-slate-400'}`}>
                    {winner.xp} XP
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* TIMER COUNTDOWN LIGA */}
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 flex justify-between items-center mb-8 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm text-xl border border-slate-100">
                ⏱️
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">Liga Berakhir Dalam:</p>
                <p className="text-sm font-black text-slate-800">2 Hari, 4 Jam</p>
              </div>
            </div>
            <button className="text-sm font-extrabold text-cyan-500 hover:text-cyan-700 transition-colors bg-cyan-50 hover:bg-cyan-100 px-4 py-2 rounded-xl">Aturan</button>
          </div>

          {/* DAFTAR PENGGUNA LAINNYA */}
          <div className="flex flex-col gap-3 relative animate-in fade-in duration-700">
            {currentData.otherUsers.map((user: any, index: number) => (
              <React.Fragment key={`${activeLeague}-${user.rank}`}>
                
                {/* Garis Pembatas Zona Degradasi */}
                {user.rank === 18 && (
                  <div className="flex items-center gap-3 my-2 opacity-70">
                    <div className="h-px bg-rose-300 flex-1 border-dashed border-b border-rose-300"></div>
                    <span className="text-[10px] uppercase font-black tracking-widest text-rose-400">Zona Degradasi ↓</span>
                    <div className="h-px bg-rose-300 flex-1 border-dashed border-b border-rose-300"></div>
                  </div>
                )}

                <div 
                  className={`flex items-center justify-between p-4 rounded-2xl transition-all duration-300 ${
                    user.isCurrentUser 
                      ? 'bg-gradient-to-r from-cyan-50 to-white border-2 border-cyan-400 shadow-md transform scale-[1.02] z-10' 
                      : user.status === 'demotion' 
                        ? 'bg-rose-50/30 border border-rose-100 opacity-80'
                        : 'hover:bg-slate-50 border border-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`w-6 text-center font-black ${
                      user.isCurrentUser ? 'text-cyan-600' : 
                      user.status === 'demotion' ? 'text-rose-400' : 'text-slate-400'
                    }`}>
                      {user.rank}
                    </span>
                    
                    <div className="relative">
                      <img src={`https://i.pravatar.cc/150?img=${user.avatar}`} alt={user.name} className={`w-12 h-12 rounded-full border-2 ${user.isCurrentUser ? 'border-cyan-200' : 'border-white'} shadow-sm object-cover`} />
                      <span className="absolute -bottom-1 -right-1 text-xs">{user.flag}</span>
                    </div>
                    
                    <div>
                      <h4 className={`font-extrabold ${user.isCurrentUser ? 'text-cyan-700' : 'text-slate-700'}`}>
                        {user.name} 
                        {user.isCurrentUser && <span className="text-[10px] ml-2 bg-cyan-500 text-white font-black px-2 py-0.5 rounded-full uppercase tracking-wide">Anda</span>}
                      </h4>
                      {user.status === 'demotion' && <p className="text-[10px] font-bold text-rose-500 mt-0.5">Berisiko Turun Liga</p>}
                      {user.isCurrentUser && user.status === 'promotion' && <p className="text-[10px] font-bold text-cyan-600 mt-0.5">Aman di Zona Promosi ⬆</p>}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <span className={`font-black ${user.isCurrentUser ? 'text-cyan-700' : user.status === 'demotion' ? 'text-rose-500' : 'text-slate-600'}`}>
                      {user.xp} <span className={`text-[10px] ${user.isCurrentUser ? 'text-cyan-600/70' : 'text-slate-400'}`}>XP</span>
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