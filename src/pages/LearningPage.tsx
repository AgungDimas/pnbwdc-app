import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const LearningPage: React.FC = () => {
  // State sederhana untuk gamifikasi statis di sidebar
  const [xp] = useState(1250);
  const [streak] = useState(14);

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-24 md:pb-0 font-sans">
      {/* --- NAVBAR SEDERHANA KHUSUS LEARNING PAGE --- */}
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-50 h-16 flex items-center px-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-xl font-extrabold text-[#007074] flex items-center gap-2 mr-auto">
          🌍 <span className="hidden sm:block">Global Community</span>
        </Link>
        <Link to="/community" className="text-sm font-bold text-slate-500 hover:text-[#007074] transition-colors mr-6">
          ← Back to Community
        </Link>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* =========================================
              LEFT SIDEBAR (MODULE NAVIGATION)
              ========================================= */}
          <aside className="hidden lg:block lg:col-span-1">
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 sticky top-24">
              <h3 className="font-extrabold text-slate-800 text-lg mb-4">Modules</h3>
              <nav className="flex flex-col gap-2">
                <button className="flex items-center gap-3 px-4 py-3 font-bold bg-cyan-50 text-[#007074] rounded-xl transition-colors border border-cyan-100 text-left">
                  <span className="text-xl">🎙️</span> Conversation AI
                </button>
                <button className="flex items-center gap-3 px-4 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors text-left">
                  <span className="text-xl">📖</span> Reading
                </button>
                <button className="flex items-center gap-3 px-4 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors text-left">
                  <span className="text-xl">🎧</span> Listening
                </button>
              </nav>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Your Progress</h4>
                <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-xl p-4 text-white shadow-md shadow-orange-500/20 flex items-center justify-between mb-3">
                  <span className="font-bold text-sm flex items-center gap-2">🔥 Day Streak</span>
                  <span className="font-extrabold text-lg">{streak}</span>
                </div>
                <div className="bg-gradient-to-r from-[#007074] to-cyan-600 rounded-xl p-4 text-white shadow-md shadow-teal-500/20 flex items-center justify-between">
                  <span className="font-bold text-sm flex items-center gap-2">⚡ Total XP</span>
                  <span className="font-extrabold text-lg">{xp}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* =========================================
              MAIN CHAT AREA (CHATBASE EMBED)
              ========================================= */}
          <main className="col-span-1 lg:col-span-3 flex flex-col h-[calc(100vh-10rem)] bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden relative">
            
            {/* Header Khusus agar menyatu dengan desain aplikasi */}
            <div className="bg-white border-b border-slate-100 p-4 sm:p-6 flex justify-between items-center z-10 absolute top-0 left-0 right-0 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-cyan-100 rounded-full flex items-center justify-center text-xl sm:text-2xl">
                  🤖
                </div>
                <div>
                  <h2 className="font-extrabold text-slate-800 text-base sm:text-lg leading-tight">AI Language Tutor</h2>
                  <p className="text-[10px] sm:text-xs font-bold text-green-500 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Powered by Chatbase
                  </p>
                </div>
              </div>
              
              {/* Indikator XP & Streak untuk versi Mobile */}
              <div className="lg:hidden flex items-center gap-3">
                <span className="font-bold text-orange-500 text-sm bg-orange-50 px-2 py-1 rounded-lg">🔥 {streak}</span>
                <span className="font-bold text-[#007074] text-sm bg-cyan-50 px-2 py-1 rounded-lg">⚡ {xp}</span>
              </div>
            </div>

            {/* IFRAME CHATBASE */}
            {/* Margin Top (mt-20 sm:mt-24) diberikan agar tidak tertutup oleh header absolute di atas */}
            <div className="flex-1 w-full mt-20 sm:mt-24">
              <iframe
                src="https://www.chatbase.co/chatbot-iframe/MoAvKYq8qj0934q1uXyYe"
                width="100%"
                height="100%"
                frameBorder="0"
                title="Chatbase AI Bot"
                className="min-h-[500px]"
              ></iframe>
            </div>
          </main>
          
        </div>
      </div>
    </div>
  );
};

export default LearningPage;