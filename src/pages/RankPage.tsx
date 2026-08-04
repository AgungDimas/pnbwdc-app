import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// --- DUMMY DATA ---
const topThree = [
  { rank: 2, name: "Hiroshi", xp: "14,850", avatar: "11", flag: "🇯🇵", color: "from-slate-300 to-slate-400", height: "h-32" },
  { rank: 1, name: "Maria", xp: "18,500", avatar: "47", flag: "🇧🇷", color: "from-yellow-300 to-yellow-500", height: "h-40" },
  { rank: 3, name: "Chloe", xp: "12,100", avatar: "9", flag: "🇫🇷", color: "from-orange-300 to-orange-500", height: "h-28" }
];

const otherUsers = [
  { rank: 4, name: "Alex Chen", xp: "11,200", avatar: "15", flag: "🇨🇳", isCurrentUser: false },
  { rank: 5, name: "Sarah Connor", xp: "10,800", avatar: "22", flag: "🇺🇸", isCurrentUser: false },
  { rank: 6, name: "Dimas P.", xp: "9,450", avatar: "5", flag: "🇮🇩", isCurrentUser: true }, // Highlight pengguna
  { rank: 7, name: "Liam Smith", xp: "8,900", avatar: "33", flag: "🇬🇧", isCurrentUser: false },
  { rank: 8, name: "Emma Watson", xp: "8,200", avatar: "44", flag: "🇦🇺", isCurrentUser: false },
];

const RankPage: React.FC = () => {
  const [activeLeague, setActiveLeague] = useState('Gold');

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-24 md:pb-0 font-sans">
      
      {/* HEADER & LEAGUE SELECTOR */}
      <div className="bg-[#003B40] pt-12 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Ornamen Latar */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-500 rounded-full blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-3xl mx-auto relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 flex items-center justify-center gap-3">
            🏆 Global Leaderboard
          </h1>
          <p className="text-teal-100 font-medium mb-8">Compete with learners worldwide. Top 20 advance to the Diamond League!</p>
          
          {/* League Tabs */}
          <div className="flex justify-center">
            <div className="bg-white/10 backdrop-blur-md p-1.5 rounded-full inline-flex gap-1 border border-white/20">
              {['Silver', 'Gold', 'Diamond'].map((league) => (
                <button 
                  key={league}
                  onClick={() => setActiveLeague(league)}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                    activeLeague === league 
                      ? 'bg-white text-[#003B40] shadow-md' 
                      : 'text-teal-50 hover:bg-white/10'
                  }`}
                >
                  {league} League
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT (PODIUM & LIST) */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20 mb-12">
        <div className="bg-white rounded-[2rem] p-6 sm:p-10 shadow-xl shadow-teal-900/5 border border-slate-100">
          
          {/* PODIUM SECTION */}
          <div className="flex justify-center items-end gap-2 sm:gap-6 mb-12 pt-8">
            {topThree.map((winner) => (
              <div key={winner.rank} className="flex flex-col items-center w-24 sm:w-32 relative">
                
                {/* Mahkota khusus Juara 1 */}
                {winner.rank === 1 && (
                  <div className="absolute -top-8 text-3xl animate-bounce">👑</div>
                )}
                
                {/* Avatar */}
                <div className={`relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-white shadow-lg overflow-hidden mb-[-1.5rem] bg-slate-100`}>
                  <img src={`https://i.pravatar.cc/150?img=${winner.avatar}`} alt={winner.name} className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 right-0 bg-white text-xs rounded-full w-5 h-5 flex items-center justify-center shadow-sm">
                    {winner.flag}
                  </div>
                </div>

                {/* Balok Podium */}
                <div className={`w-full ${winner.height} bg-gradient-to-t ${winner.color} rounded-t-2xl shadow-inner flex flex-col items-center justify-start pt-8 text-white relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-white opacity-20" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 20%, 0 50%)' }}></div>
                  <span className="font-extrabold text-3xl drop-shadow-md">{winner.rank}</span>
                </div>
                
                {/* Info Pemenang */}
                <div className="text-center mt-3">
                  <h3 className="font-extrabold text-slate-800 text-sm">{winner.name}</h3>
                  <p className="text-xs font-bold text-slate-400">{winner.xp} XP</p>
                </div>
              </div>
            ))}
          </div>

          {/* TIMER COUNTDOWN */}
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <span className="text-xl">⏱️</span>
              <div>
                <p className="text-xs font-bold text-slate-400">League ends in:</p>
                <p className="text-sm font-extrabold text-[#003B40]">2 days, 4 hours</p>
              </div>
            </div>
            <button className="text-xs font-bold text-cyan-500 hover:text-cyan-600">View Rules</button>
          </div>

          {/* LIST PENGGUNA LAINNYA */}
          <div className="flex flex-col gap-3">
            {otherUsers.map((user) => (
              <div 
                key={user.rank} 
                className={`flex items-center justify-between p-4 rounded-2xl transition-all ${
                  user.isCurrentUser 
                    ? 'bg-cyan-50 border-2 border-cyan-400 shadow-md transform scale-[1.02]' 
                    : 'hover:bg-slate-50 border border-slate-100'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className={`w-6 text-center font-extrabold ${user.isCurrentUser ? 'text-cyan-600' : 'text-slate-400'}`}>
                    {user.rank}
                  </span>
                  <div className="relative">
                    <img src={`https://i.pravatar.cc/150?img=${user.avatar}`} alt={user.name} className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
                    <span className="absolute -bottom-1 -right-1 text-xs">{user.flag}</span>
                  </div>
                  <div>
                    <h4 className={`font-extrabold ${user.isCurrentUser ? 'text-[#007074]' : 'text-slate-700'}`}>
                      {user.name} {user.isCurrentUser && <span className="text-xs ml-1 bg-cyan-200 text-cyan-800 px-2 py-0.5 rounded-full">You</span>}
                    </h4>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`font-extrabold ${user.isCurrentUser ? 'text-[#007074]' : 'text-slate-600'}`}>
                    {user.xp} <span className="text-xs text-slate-400">XP</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default RankPage;