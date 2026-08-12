import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  const goBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-50 via-slate-50 to-[#EBF4F6] p-4 font-sans overflow-hidden relative">
      
      {/* Ornamen Latar Belakang */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at center, #007074 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-cyan-200 rounded-full blur-[100px] opacity-40 pointer-events-none"></div>
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-teal-200 rounded-full blur-[100px] opacity-40 pointer-events-none"></div>

      <div className="max-w-[480px] w-full text-center bg-white p-10 md:p-12 rounded-[1.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 relative z-10 animate-in fade-in zoom-in duration-500">
        
        {/* --- ILUSTRASI SVG ANIMASI --- */}
        <div className="mx-auto mb-6 w-[220px] h-[185px]">
          <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            
            <style>
              {`
                @keyframes floatSVG { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
                @keyframes pulseSVG { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
                @keyframes blinkSVG { 0%, 42%, 44%, 100% { r: 3; } 43% { r: 0.5; } }
                @keyframes particleFloatSVG { 0%, 100% { transform: translateY(0) scale(1); opacity: 0.7; } 50% { transform: translateY(-12px) scale(1.2); opacity: 1; } }
                
                .svg-bg-circle { animation: pulseSVG 4s ease-in-out infinite; }
                .svg-digit { animation: floatSVG 3s ease-in-out infinite; }
                .svg-digit-left { animation-delay: 0s; }
                .svg-digit-right { animation-delay: 0.5s; }
                .svg-zero { animation: floatSVG 3s ease-in-out infinite; animation-delay: 0.25s; transform-origin: 120px 100px; }
                .svg-eye { animation: blinkSVG 4s ease-in-out infinite; }
                .svg-eye-right { animation-delay: 0.15s; }
                .svg-mouth { animation: floatSVG 3s ease-in-out infinite; animation-delay: 0.25s; }
                
                .svg-particle { animation: particleFloatSVG 5s ease-in-out infinite; }
                .sp1 { animation-delay: 0s; }
                .sp2 { animation-delay: 0.8s; }
                .sp3 { animation-delay: 1.6s; }
                .sp4 { animation-delay: 2.4s; }
                .sp5 { animation-delay: 3.2s; }
                .sp6 { animation-delay: 4s; }
              `}
            </style>

            {/* Lingkaran latar belakang (Warna Cyan Muda) */}
            <circle cx="120" cy="100" r="80" fill="#CFFAFE" className="svg-bg-circle" />
            
            {/* Angka "4" kiri */}
            <text x="42" y="128" fontFamily="sans-serif" fontSize="72" fontWeight="800" fill="#007074" className="svg-digit svg-digit-left">9</text>
            
            {/* Lingkaran tengah (angka "0") dengan Wajah Sedih */}
            <circle cx="120" cy="100" r="32" stroke="#007074" strokeWidth="6" fill="none" className="svg-zero" />
            <circle cx="110" cy="93" r="3" fill="#007074" className="svg-eye" />
            <circle cx="130" cy="93" r="3" fill="#007074" className="svg-eye svg-eye-right" />
            <path d="M108 112 Q120 104 132 112" stroke="#007074" strokeWidth="2.5" strokeLinecap="round" fill="none" className="svg-mouth" />
            
            {/* Angka "4" kanan */}
            <text x="152" y="128" fontFamily="sans-serif" fontSize="72" fontWeight="800" fill="#007074" className="svg-digit svg-digit-right">9</text>
            
            {/* Partikel melayang */}
            <circle cx="60" cy="40" r="4" fill="#67E8F9" className="svg-particle sp1" />
            <circle cx="180" cy="50" r="3" fill="#22D3EE" className="svg-particle sp2" />
            <circle cx="45" cy="150" r="3.5" fill="#67E8F9" className="svg-particle sp3" />
            <circle cx="195" cy="140" r="4.5" fill="#22D3EE" className="svg-particle sp4" />
            <circle cx="100" cy="30" r="2.5" fill="#A5F3FC" className="svg-particle sp5" />
            <circle cx="155" cy="170" r="3" fill="#A5F3FC" className="svg-particle sp6" />
          </svg>
        </div>

        {/* --- KONTEN TEKS --- */}
        <h1 className="text-3xl font-extrabold text-slate-800 mb-2 tracking-tight">Halaman Tidak Ditemukan</h1>
        <p className="text-sm text-slate-500 leading-relaxed mb-8 font-medium px-4">
          Oops! Sepertinya Anda tersesat. Halaman yang Anda tuju tidak tersedia atau mungkin URL yang Anda masukkan salah.
        </p>

        {/* --- TOMBOL AKSI --- */}
        <div className="flex flex-col gap-3">
          <Link 
            to="/" 
            className="flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-[#007074] hover:bg-[#005C60] text-white font-extrabold rounded-xl transition-all shadow-lg shadow-teal-900/20 active:scale-[0.98]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            Kembali ke Beranda
          </Link>

          <button 
            onClick={goBack} 
            className="flex items-center justify-center gap-2 w-full px-6 py-3.5 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-600 font-bold rounded-xl transition-all active:scale-[0.98]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Kembali ke Halaman Sebelumnya
          </button>
        </div>

      </div>
    </div>
  );
};

export default NotFoundPage;