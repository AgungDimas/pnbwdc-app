import { useState } from 'react';

const LearningPage = () => {
  // State sederhana untuk simulasi
  const [xp, setXp] = useState(1250);
  const [streak, setStreak] = useState(14);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex bg-background">
      {/* Sidebar Navigasi Kiri */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col p-6">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Modul Belajar</h2>
        <nav className="flex flex-col gap-2">
          <button className="flex items-center gap-3 text-left p-3 rounded-xl bg-primary-light text-primary-dark font-semibold transition-colors">
            <span>🗣️</span> Speaking Simulation
          </button>
          <button className="flex items-center gap-3 text-left p-3 rounded-xl text-slate-600 hover:bg-slate-50 font-medium transition-colors">
            <span>📖</span> Reading Comprehension
          </button>
          <button className="flex items-center gap-3 text-left p-3 rounded-xl text-slate-600 hover:bg-slate-50 font-medium transition-colors">
            <span>🎧</span> Listening Practice
          </button>
        </nav>
      </aside>

      {/* Area Konten Utama */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        {/* Header Gamifikasi */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Bonjour, Explorer! 🚀</h1>
            <p className="text-slate-500 mt-1">Lanjutkan simulasi percakapan bahasa Prancis Anda.</p>
          </div>
          
          <div className="flex items-center gap-4 bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 px-3 py-1 bg-orange-50 rounded-lg">
              <span className="text-secondary text-xl">🔥</span>
              <span className="font-bold text-secondary-dark">{streak} Hari</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-blue-50 rounded-lg">
              <span className="text-primary text-xl">⚡</span>
              <span className="font-bold text-primary-dark">{xp} XP</span>
            </div>
          </div>
        </header>

        {/* Ruang Simulasi (Placeholder) */}
        <section className="bg-white border border-slate-200 rounded-3xl p-8 min-h-[400px] flex flex-col items-center justify-center text-center shadow-sm">
          <div className="w-20 h-20 bg-primary-light rounded-full flex items-center justify-center mb-6 animate-pulse">
            <span className="text-4xl">🎙️</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Simulasi Percakapan</h3>
          <p className="text-slate-500 max-w-md mx-auto mb-8">
            Tekan tombol mikrofon di bawah untuk mulai mempraktikkan pengucapan Anda dengan AI.
          </p>
          <button className="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
            Mulai Rekam Suara
          </button>
        </section>
      </main>
    </div>
  );
};

export default LearningPage;