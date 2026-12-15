import React from 'react';
import { useTranslation } from 'react-i18next';

const AboutPage: React.FC = () => {
  const { i18n } = useTranslation();
  const isEn = i18n.language === 'en';

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50/50 via-white to-slate-50 font-sans overflow-hidden pt-20 pb-16">
      <style>
        {`
          @keyframes floatBlob {
            0%, 100% { transform: translateY(0) scale(1); }
            50% { transform: translateY(-20px) scale(1.05); }
          }
          @keyframes spinSlow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes particleDrift {
            0%, 100% { transform: translate(0, 0); opacity: 0.5; }
            25% { transform: translate(15px, -15px); opacity: 1; }
            50% { transform: translate(0, -30px); opacity: 0.8; }
            75% { transform: translate(-15px, -15px); opacity: 0.6; }
          }
          .animate-blob { animation: floatBlob 8s ease-in-out infinite; }
          .animate-spin-slow { animation: spinSlow 20s linear infinite; }
          .particle { animation: particleDrift 6s ease-in-out infinite; }
          .p-delay-1 { animation-delay: 1s; }
          .p-delay-2 { animation-delay: 2s; }
          .p-delay-3 { animation-delay: 3s; }
        `}
      </style>

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-20 -left-32 w-96 h-96 bg-cyan-200 rounded-full blur-[100px] opacity-30 animate-blob" />
        <div className="absolute top-60 -right-32 w-96 h-96 bg-teal-200 rounded-full blur-[100px] opacity-30 animate-blob" style={{ animationDelay: '2s' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* SECTION 1: HERO */}
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 mb-24 mt-10">
          <div className="w-full lg:w-1/2 text-center lg:text-left" data-aos="fade-right" data-aos-duration="1000">
            <h1 className="text-xs font-extrabold text-cyan-600 tracking-widest uppercase mb-3">
              {isEn ? 'About Hennesey' : 'Tentang Hennesey'}
            </h1>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 leading-tight mb-6">
              {isEn ? 'Breaking Barriers' : 'Mendobrak Batasan'} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007074] to-cyan-500">
                {isEn ? 'Through Language.' : 'Lewat Bahasa.'}
              </span>
            </h2>
            <p className="text-slate-600 text-lg font-medium leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              {isEn
                ? 'We believe language barriers should never limit human connection. Hennesey integrates Artificial Intelligence with gamified communities to build a pressure-free global learning campus.'
                : 'Kami percaya bahwa kendala bahasa tidak seharusnya menjadi penghalang untuk terhubung dengan dunia. Hennesey mengintegrasikan kecerdasan buatan (AI) untuk menciptakan lingkungan belajar yang aman, interaktif, dan tanpa tekanan.'}
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <div className="px-6 py-3 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-bold text-slate-700 flex items-center gap-2">
                <span className="text-emerald-500 text-lg">✓</span> {isEn ? 'Innovative' : 'Inovatif'}
              </div>
              <div className="px-6 py-3 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-bold text-slate-700 flex items-center gap-2">
                <span className="text-emerald-500 text-lg">✓</span> {isEn ? 'Interactive' : 'Interaktif'}
              </div>
              <div className="px-6 py-3 bg-white border border-slate-200 rounded-xl shadow-sm text-sm font-bold text-slate-700 flex items-center gap-2">
                <span className="text-emerald-500 text-lg">✓</span> {isEn ? 'Global Community' : 'Komunitas Global'}
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center" data-aos="zoom-in-up" data-aos-duration="1200">
            <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px]">
              <svg className="absolute inset-0 w-full h-full z-0" viewBox="0 0 400 400">
                <circle cx="50" cy="50" r="6" fill="#67E8F9" className="particle" />
                <circle cx="350" cy="80" r="4" fill="#22D3EE" className="particle p-delay-1" />
                <circle cx="80" cy="350" r="5" fill="#5EEAD4" className="particle p-delay-2" />
                <circle cx="320" cy="320" r="7" fill="#67E8F9" className="particle p-delay-3" />
              </svg>

              <div className="absolute inset-0 flex items-center justify-center animate-blob">
                <div className="w-48 h-48 md:w-64 md:h-64 bg-white/40 backdrop-blur-xl rounded-full border border-white/60 shadow-2xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-teal-400/20 animate-spin-slow" />
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-24 h-24 text-[#007074] relative z-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </div>
              </div>

              <div className="absolute top-10 left-10 w-12 h-12 bg-white rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center animate-blob" style={{ animationDelay: '1s' }}>
                <span className="text-2xl">🤖</span>
              </div>
              <div className="absolute bottom-10 right-10 w-14 h-14 bg-white rounded-2xl shadow-lg border border-slate-100 flex items-center justify-center animate-blob" style={{ animationDelay: '2.5s' }}>
                <span className="text-2xl">⚡</span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: DEVELOPER PROFILE */}
        <div className="mt-32 mb-20">
          <div className="text-center mb-12" data-aos="fade-up">
            <h2 className="text-3xl font-extrabold text-slate-800 mb-4">
              {isEn ? 'Behind the Platform' : 'Di Balik Layar'}
            </h2>
            <p className="text-slate-500 font-medium max-w-2xl mx-auto">
              {isEn
                ? 'Hennesey Learning Education is crafted with dedication to build impactful, interactive, modern educational software.'
                : 'Proyek Hennesey Learning Education dikembangkan dan dirancang sebagai bentuk dedikasi dalam membangun perangkat lunak modern yang solutif.'}
            </p>
          </div>

          <div className="flex justify-center" data-aos="fade-up" data-aos-delay="200">
            <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-xl border border-slate-100 max-w-3xl w-full flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group hover:shadow-2xl transition-shadow duration-500">
              <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 bg-gradient-to-br from-cyan-100 to-[#007074] rounded-[1.5rem] p-1 shadow-inner relative rotate-3 group-hover:rotate-0 transition-transform duration-500">
                <div className="w-full h-full bg-white rounded-[1.3rem] overflow-hidden flex items-center justify-center">
                  <img src="https://i.pravatar.cc/300?img=11" alt="Developer" className="w-full h-full object-cover" />
                </div>
              </div>

              <div className="text-center md:text-left relative z-10">
                <div className="inline-block px-3 py-1 bg-cyan-50 border border-cyan-100 text-cyan-700 text-xs font-bold rounded-lg mb-3">
                  Lead Developer
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold text-slate-800 mb-1">
                  I Gusti Agung Dimas Pradnyana
                </h3>
                <p className="text-[#007074] font-bold text-sm mb-1">
                  Software Engineering &amp; UI/UX Designer
                </p>
                <p className="text-xs text-slate-500 font-semibold mb-4 bg-slate-50 inline-block px-2 py-1 rounded-md">
                  Kelas 4B RPL | NIM: 2315354022
                </p>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  {isEn ? (
                    <>
                      Passionate about modern web engineering and human-centered UI/UX. <b>Hennesey</b> brings together interactive design, AI coaching, and gamified software architecture to solve real language-learning barriers.
                    </>
                  ) : (
                    <>
                      Memiliki ketertarikan mendalam pada teknologi antarmuka pengguna (UI/UX) dan pengembangan website modern. Aplikasi <b>Hennesey</b> ini dirancang sebagai implementasi nyata dari konsep <i>Project-Based Learning</i>, menggabungkan desain interaktif dan logika pemrograman untuk memecahkan masalah pembelajaran bahasa.
                    </>
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
