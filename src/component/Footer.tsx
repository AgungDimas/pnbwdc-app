import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    {/* Menggunakan background Teal Gelap yang mewah */},
    <footer className="bg-gradient-to-br from-[#002b2f] to-[#004d52] pt-20 pb-28 md:pb-12 mt-auto relative overflow-hidden">
      
      {/* Efek Cahaya Abstrak di Latar Belakang */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500 rounded-full blur-[120px] opacity-10 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal-500 rounded-full blur-[100px] opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
          
          {/* =========================================
              KOLOM 1: BRAND INFO & LOGO
              ========================================= */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <Link to="/" className="inline-block hover:opacity-80 transition-opacity mb-6">
              {/* TAG IMG LOGO HENNESEY YANG DIMINTA */}
              <img 
                src="./src/assets/images/HLE_Textpreview.png" 
                alt="Hennesey Learning Education" 
                // brightness-0 invert akan mengubah gambar menjadi putih bersih!
                className="h-10 md:h-12 w-auto object-contain brightness-0 invert opacity-95" 
              />
            </Link>
            
            <p className="text-teal-100/70 text-sm font-medium mb-8 leading-relaxed max-w-sm">
              Membentuk masa depan pendidikan bahasa dengan teknologi Kecerdasan Buatan dan kampus digital yang terhubung secara global.
            </p>

            {/* Social Media Icons (Minimalist) */}
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-500 hover:border-cyan-400 transition-all shadow-lg">
                <span className="font-bold text-sm">Ig</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-500 hover:border-cyan-400 transition-all shadow-lg">
                <span className="font-bold text-sm">X</span>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-500 hover:border-cyan-400 transition-all shadow-lg">
                <span className="font-bold text-sm">In</span>
              </a>
            </div>
          </div>

          {/* =========================================
              KOLOM 2: NAVIGASI LINKS (3 Bagian)
              ========================================= */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8 text-center sm:text-left">
            
            {/* Navigasi: Akademi */}
            <div className="flex flex-col gap-4">
              <h4 className="font-extrabold text-white text-sm tracking-wider uppercase mb-2">Akademi</h4>
              <Link to="/courses" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">Daftar Kursus</Link>
              <Link to="/learning" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">Tutor AI (Beta)</Link>
              <Link to="/community" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">Kampus Global</Link>
              <Link to="/rank" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">Papan Peringkat</Link>
            </div>
            
            {/* Navigasi: Perusahaan */}
            <div className="flex flex-col gap-4">
              <h4 className="font-extrabold text-white text-sm tracking-wider uppercase mb-2">Perusahaan</h4>
              <Link to="#" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">Tentang Kami</Link>
              <Link to="#" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">Karir & Tutor</Link>
              <Link to="#" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">Pusat Bantuan</Link>
              <Link to="#" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">Hubungi Kami</Link>
            </div>
            
            {/* Navigasi: Berlangganan (Newsletter) */}
            <div className="col-span-2 sm:col-span-1 flex flex-col gap-4 items-center sm:items-start mt-4 sm:mt-0">
              <h4 className="font-extrabold text-white text-sm tracking-wider uppercase mb-2">Pembaruan</h4>
              <p className="text-sm font-medium text-teal-100/60 max-w-[200px]">Dapatkan tips belajar dan fitur AI terbaru dari Hennesey.</p>
              
              <div className="mt-2 flex w-full max-w-xs">
                <input 
                  type="email" 
                  placeholder="mailto:agungdimas2714@gmail.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-l-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 placeholder-teal-100/30"
                />
                <button className="bg-cyan-500 hover:bg-cyan-400 text-white px-4 py-2.5 rounded-r-xl text-sm font-bold transition-colors">
                  ▶
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* =========================================
            BAGIAN PALING BAWAH: COPYRIGHT
            ========================================= */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <p className="text-xs font-semibold text-teal-100/40">
            © 2026 Hennesey Learning Education. Hak Cipta Dilindungi.
          </p>
          <div className="flex gap-6">
            <Link to="#" className="text-xs font-semibold text-teal-100/40 hover:text-cyan-400 transition-colors">Kebijakan Privasi</Link>
            <Link to="#" className="text-xs font-semibold text-teal-100/40 hover:text-cyan-400 transition-colors">Syarat & Ketentuan</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;