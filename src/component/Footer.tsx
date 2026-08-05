import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    {/* pb-24 di mobile diberikan agar tidak tertutup oleh Bottom Navigation */}
    <footer className="bg-white border-t border-slate-100 pt-16 pb-28 md:pb-16 mt-auto">
      
      {/* =========================================
          BAGIAN ATAS: STATISTIK (Sesuai Gambar)
          ========================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="flex flex-col">
            <span className="text-3xl md:text-4xl font-extrabold text-[#007074] mb-1">40+</span>
            <span className="text-[10px] md:text-xs font-bold text-slate-400 tracking-wider uppercase">Languages</span>
          </div>
          <div className="flex flex-col">
            <span className="text-3xl md:text-4xl font-extrabold text-[#007074] mb-1">2M+</span>
            <span className="text-[10px] md:text-xs font-bold text-slate-400 tracking-wider uppercase">Active Learners</span>
          </div>
          <div className="flex flex-col">
            <span className="text-3xl md:text-4xl font-extrabold text-[#007074] mb-1">4.9</span>
            <span className="text-[10px] md:text-xs font-bold text-slate-400 tracking-wider uppercase">App Store Rating</span>
          </div>
          <div className="flex flex-col">
            <span className="text-3xl md:text-4xl font-extrabold text-[#007074] mb-1">1B+</span>
            <span className="text-[10px] md:text-xs font-bold text-slate-400 tracking-wider uppercase">Lessons Done</span>
          </div>
        </div>
      </div>

      {/* Garis Pemisah Halus */}
      <div className="w-full h-px bg-slate-100 mb-12 max-w-7xl mx-auto"></div>

      {/* =========================================
          BAGIAN BAWAH: MAIN FOOTER LINKS
          ========================================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start text-center md:text-left gap-12 md:gap-8">
          
          {/* Brand Info (Kiri di Desktop, Tengah di Mobile) */}
          <div className="max-w-xs">
            <Link to="/" className="text-2xl font-extrabold text-[#007074] tracking-tight block mb-3">
              Global Community
            </Link>
            <p className="text-sm font-medium text-slate-500 mb-6 leading-relaxed">
              Connecting the world through the power of language. Join our digital campus today.
            </p>
            {/* Copyright ini hanya muncul di Desktop */}
            <p className="hidden md:block text-xs font-bold text-slate-400">
              © 2026 Global Community. All rights reserved.
            </p>
          </div>

          {/* Navigasi Links (3 Kolom di Desktop, Vertikal di Mobile) */}
          <div className="w-full md:w-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-16 text-center md:text-left">
            
            {/* Kolom 1: Company */}
            <div className="flex flex-col gap-3 sm:gap-4">
              <h4 className="font-extrabold text-slate-800 text-sm hidden md:block">Company</h4>
              <Link to="#" className="text-sm font-bold text-slate-500 hover:text-[#007074] transition-colors">About Us</Link>
              <Link to="#" className="text-sm font-bold text-slate-500 hover:text-[#007074] transition-colors">Careers</Link>
              <Link to="#" className="text-sm font-bold text-slate-500 hover:text-[#007074] transition-colors">Press</Link>
            </div>
            
            {/* Kolom 2: Product */}
            <div className="flex flex-col gap-3 sm:gap-4">
              <h4 className="font-extrabold text-slate-800 text-sm hidden md:block">Product</h4>
              <Link to="/courses" className="text-sm font-bold text-slate-500 hover:text-[#007074] transition-colors">Courses</Link>
              <Link to="/learning" className="text-sm font-bold text-slate-500 hover:text-[#007074] transition-colors">AI Tutor</Link>
              <Link to="/community" className="text-sm font-bold text-slate-500 hover:text-[#007074] transition-colors">Global Campus</Link>
            </div>
            
            {/* Kolom 3: Support */}
            <div className="flex flex-col gap-3 sm:gap-4">
              <h4 className="font-extrabold text-slate-800 text-sm hidden md:block">Support</h4>
              <Link to="#" className="text-sm font-bold text-slate-500 hover:text-[#007074] transition-colors">Help Center</Link>
              <Link to="#" className="text-sm font-bold text-slate-500 hover:text-[#007074] transition-colors">Privacy Policy</Link>
              <Link to="#" className="text-sm font-bold text-slate-500 hover:text-[#007074] transition-colors">Terms</Link>
            </div>

          </div>

          {/* Copyright khusus Mobile (sesuai gambar referensi) */}
          <div className="md:hidden mt-4 pt-8 border-t border-slate-100 w-full flex flex-col items-center gap-4">
            <p className="text-[10px] font-extrabold text-orange-500 uppercase tracking-wider">
              © 2026 GLOBAL COMMUNITY LEARNING
            </p>
            <div className="flex gap-4 text-slate-400">
              <span className="w-5 h-5 cursor-pointer hover:text-slate-600">🌐</span>
              <span className="w-5 h-5 cursor-pointer hover:text-slate-600">🔗</span>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;