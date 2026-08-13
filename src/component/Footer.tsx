import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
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
            <Link to="/" className="inline-block hover:opacity-80 transition-opacity mb-2">
              {/* Logo Hennesey */}
              <img 
                src="./images/HLE_Logos-removebg-preview2.png" 
                alt="Hennesey Learning Education" 
                className="h-16 md:h-20 w-auto object-contain object-left brightness-0 invert opacity-95" 
              />
            </Link>
            
            <p className="text-teal-100/70 text-sm font-medium mb-8 leading-relaxed max-w-sm mt-2">
              Membentuk masa depan pendidikan bahasa dengan teknologi Kecerdasan Buatan dan kampus digital yang terhubung secara global.
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-4">
              
              {/* Instagram */}
              <a 
                href="https://instagram.com/gungdms_" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-500 hover:border-cyan-400 transition-all shadow-lg hover:-translate-y-1"
                title="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>

              {/* WhatsApp */}
              <a 
                href="https://wa.me/6281339866127?text=Halo%20Admin%20Hennesey%20Learning%20Education,%20saya%20ingin%20bertanya%20tentang%20platform%20Hennesey%20Learning%20Education." 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-500 hover:border-cyan-400 transition-all shadow-lg hover:-translate-y-1"
                title="WhatsApp"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </a>

              {/* LinkedIn (Silakan ganti tanda # dengan link Anda nanti) */}
              <a 
                href="https://www.linkedin.com/in/agung-dimas" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-500 hover:border-cyan-400 transition-all shadow-lg hover:-translate-y-1"
                title="LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>

            </div>
          </div>

          {/* =========================================
              KOLOM 2: NAVIGASI LINKS (3 Bagian)
              ========================================= */}
          {/* PERUBAHAN: Ditambahkan md:pt-8 di sini untuk mendorong seluruh menu ke bawah agar sejajar dengan logo */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8 text-center sm:text-left md:pt-8">
            
            {/* Navigasi: Akademi */}
            <div className="flex flex-col gap-4">
              <h4 className="font-extrabold text-white text-sm tracking-wider uppercase mb-1">Akademi</h4>
              <Link to="/courses" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">Daftar Kursus</Link>
              <Link to="/learning" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">Tutor AI (Beta)</Link>
              <Link to="/community" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">Kampus Global</Link>
              <Link to="/rank" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">Papan Peringkat</Link>
            </div>
            
            {/* Navigasi: Perusahaan */}
            <div className="flex flex-col gap-4">
              <h4 className="font-extrabold text-white text-sm tracking-wider uppercase mb-1">Perusahaan</h4>
              <Link to="/about" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">Tentang Kami</Link>
              <Link to="/learning" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">Karir & Tutor</Link>
              <Link to="/help" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">Pusat Bantuan</Link>
              <Link to="/contact" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">Hubungi Kami</Link>
            </div>
            
            {/* Navigasi: Berlangganan (Newsletter) */}
            <div className="col-span-2 sm:col-span-1 flex flex-col gap-4 items-center sm:items-start mt-4 sm:mt-0">
              <h4 className="font-extrabold text-white text-sm tracking-wider uppercase mb-1">Pembaruan</h4>
              <p className="text-sm font-medium text-teal-100/60 max-w-[200px]">Dapatkan tips belajar dan fitur AI terbaru dari Hennesey.</p>
              
              <div className="mt-2 flex w-full max-w-xs">
                <input 
                  type="email" 
                  placeholder="agungdimas2714@gmail.com" 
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