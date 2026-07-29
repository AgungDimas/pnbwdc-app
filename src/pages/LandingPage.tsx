import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] text-center px-4">
      <div className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary-dark font-semibold text-sm mb-6 border border-blue-200">
        ✨ Kompetisi Web Design Intechfest 2026
      </div>
      
      <h1 className="text-5xl md:text-6xl font-extrabold text-slate-800 tracking-tight leading-tight max-w-4xl mb-6">
        Kuasai Bahasa, <span className="text-primary">Hubungkan Dunia.</span>
      </h1>
      
      <p className="text-lg md:text-xl text-slate-500 max-w-2xl mb-10">
        Platform pembelajaran bahasa interaktif dengan teknologi AI dan komunitas global. Tingkatkan kemampuan Reading, Listening, dan Speaking Anda dengan cara yang menyenangkan.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Link to="/learning" className="bg-secondary hover:bg-secondary-dark text-white px-8 py-3 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
          Mulai Simulasi Belajar
        </Link>
        <Link to="/community" className="bg-white border-2 border-slate-200 text-slate-700 hover:border-primary hover:text-primary px-8 py-3 rounded-full font-bold text-lg transition-all">
          Lihat Papan Peringkat
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;