import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// --- DATA FAQ (Frequently Asked Questions) ---
const faqData = [
  {
    id: 1,
    question: "Bagaimana cara mulai berbicara dengan Tutor AI?",
    answer: "Sangat mudah! Buka menu 'Ruang Belajar', pilih modul 'Percakapan AI', lalu klik dan tahan tombol Mikrofon. Mulailah berbicara dalam bahasa asing yang sedang Anda pelajari, dan Tutor AI kami akan langsung merespons serta mengoreksi tata bahasa Anda secara real-time."
  },
  {
    id: 2,
    question: "Apakah platform Hennesey sepenuhnya gratis?",
    answer: "Ya! Selama fase pengembangan (BETA) ini, seluruh fitur utama termasuk Tutor AI, Sistem Peringkat, dan Forum Komunitas dapat diakses secara gratis. Kami percaya pendidikan bahasa harus dapat dijangkau oleh semua orang."
  },
  {
    id: 3,
    question: "Bagaimana sistem Liga dan XP bekerja?",
    answer: "Anda akan mendapatkan XP (Experience Points) setiap kali menyelesaikan kuis, latihan mendengarkan, atau melakukan percakapan dengan AI. Kumpulkan XP sebanyak mungkin dalam satu minggu untuk dipromosikan ke Liga Emas atau Berlian!"
  },
  {
    id: 4,
    question: "Mengapa suara saya tidak terdeteksi oleh sistem?",
    answer: "Pastikan Anda telah memberikan izin (allow) akses mikrofon pada browser Anda. Jika menggunakan Google Chrome, periksa ikon gembok di sebelah URL (kiri atas) dan pastikan opsi Mikrofon dalam keadaan aktif."
  }
];

const HelpCenterPage: React.FC = () => {
  // State untuk mengontrol Accordion FAQ mana yang terbuka
  const [activeFaq, setActiveFaq] = useState<number | null>(1); // Default FAQ 1 terbuka

  const toggleFaq = (id: number) => {
    if (activeFaq === id) {
      setActiveFaq(null); // Tutup jika diklik lagi
    } else {
      setActiveFaq(id); // Buka yang baru
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20 pt-24 overflow-hidden relative">
      
      {/* --- BACKGROUND ORNAMENTS --- */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-br from-[#003B40] via-[#007074] to-cyan-700 rounded-b-[4rem] md:rounded-b-[6rem] shadow-2xl z-0 overflow-hidden">
        {/* Pola Grid Halus */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        {/* Cahaya Mengambang */}
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-cyan-400 rounded-full blur-[100px] opacity-40"></div>
        <div className="absolute top-20 -left-20 w-72 h-72 bg-teal-300 rounded-full blur-[100px] opacity-30"></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* =========================================
            SECTION 1: HERO & SEARCH BAR
            ========================================= */}
        <div className="text-center text-white mb-16 pt-8" data-aos="fade-up">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight drop-shadow-md">
            Halo, ada yang bisa kami bantu?
          </h1>
          <p className="text-cyan-100 font-medium text-lg mb-10 max-w-2xl mx-auto">
            Temukan panduan lengkap, tips belajar, dan solusi untuk setiap kendala yang Anda alami di platform Hennesey.
          </p>

          {/* Kotak Pencarian */}
          <div className="max-w-2xl mx-auto relative group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <svg className="h-6 w-6 text-slate-400 group-focus-within:text-[#007074] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input 
              type="text" 
              placeholder="Cari artikel, kendala, atau fitur..." 
              className="w-full pl-14 pr-6 py-5 rounded-2xl border-0 shadow-[0_8px_30px_rgb(0,0,0,0.12)] text-slate-700 font-medium text-lg focus:ring-4 focus:ring-cyan-300/50 outline-none transition-all duration-300 group-focus-within:scale-[1.02]"
            />
            <button className="absolute inset-y-2 right-2 px-6 bg-[#007074] hover:bg-teal-700 text-white font-bold rounded-xl transition-colors">
              Cari
            </button>
          </div>
        </div>

        {/* =========================================
            SECTION 2: KATEGORI TOPIK BANTUAN
            ========================================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-pointer group" data-aos="fade-up" data-aos-delay="100">
            <div className="w-14 h-14 bg-cyan-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[#007074] transition-colors duration-300">
              <svg className="w-7 h-7 text-[#007074] group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </div>
            <h3 className="text-xl font-extrabold text-slate-800 mb-2">Akun & Profil</h3>
            <p className="text-slate-500 font-medium text-sm leading-relaxed">Pengaturan akun, kata sandi, ubah profil, dan manajemen data privasi.</p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-pointer group" data-aos="fade-up" data-aos-delay="200">
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-500 transition-colors duration-300">
              <svg className="w-7 h-7 text-emerald-600 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
            </div>
            <h3 className="text-xl font-extrabold text-slate-800 mb-2">Tutor AI & Ruang Belajar</h3>
            <p className="text-slate-500 font-medium text-sm leading-relaxed">Panduan menggunakan sensor suara, kuis interaktif, dan cara belajar efektif.</p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 cursor-pointer group" data-aos="fade-up" data-aos-delay="300">
            <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors duration-300">
              <svg className="w-7 h-7 text-amber-600 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            </div>
            <h3 className="text-xl font-extrabold text-slate-800 mb-2">Komunitas Global</h3>
            <p className="text-slate-500 font-medium text-sm leading-relaxed">Bergabung ke Voice Room, diskusi forum, dan mencari partner pertukaran bahasa.</p>
          </div>

        </div>

        {/* =========================================
            SECTION 3: FAQ (ACCORDION)
            ========================================= */}
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl border border-slate-100 mb-16" data-aos="fade-up">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-slate-800 mb-3">Pertanyaan Populer (FAQ)</h2>
            <p className="text-slate-500 font-medium">Jawaban cepat untuk pertanyaan yang paling sering diajukan pengguna.</p>
          </div>

          <div className="space-y-4 max-w-3xl mx-auto">
            {faqData.map((faq) => (
              <div 
                key={faq.id} 
                className={`border rounded-2xl transition-all duration-300 overflow-hidden ${activeFaq === faq.id ? 'border-[#007074] shadow-md bg-cyan-50/30' : 'border-slate-200 hover:border-cyan-300 bg-white'}`}
              >
                <button 
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                >
                  <span className={`font-bold text-lg pr-4 transition-colors ${activeFaq === faq.id ? 'text-[#007074]' : 'text-slate-700'}`}>
                    {faq.question}
                  </span>
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${activeFaq === faq.id ? 'bg-[#007074] text-white rotate-180' : 'bg-slate-100 text-slate-500'}`}>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                  </span>
                </button>
                
                {/* Isi Jawaban dengan transisi max-height (CSS Trick) */}
                <div 
                  className={`transition-all duration-300 ease-in-out overflow-hidden px-6 ${activeFaq === faq.id ? 'max-h-48 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-slate-600 font-medium leading-relaxed border-t border-slate-200/60 pt-4">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================
            SECTION 4: CONTACT CTA
            ========================================= */}
        <div className="bg-[#007074] rounded-[2rem] p-10 md:p-14 text-center relative overflow-hidden shadow-2xl" data-aos="zoom-in">
          {/* Ornamen dalam kotak */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500 rounded-full blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="text-4xl mb-6">🎧</div>
            <h2 className="text-3xl font-extrabold text-white mb-4">Masih butuh bantuan?</h2>
            <p className="text-cyan-100 font-medium text-lg mb-8 max-w-xl mx-auto">
              Tim support Hennesey siap membantu Anda 24/7. Jangan ragu untuk menghubungi kami jika ada masalah teknis atau pertanyaan lebih lanjut.
            </p>
            <Link 
              to="/contact" 
              onClick={(e) => e.preventDefault()} // Mencegah pindah halaman untuk demo
              className="inline-flex items-center gap-2 bg-white text-[#007074] px-8 py-4 rounded-xl font-extrabold hover:bg-cyan-50 hover:scale-105 transition-all shadow-lg active:scale-95"
            >
              Hubungi Customer Service
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HelpCenterPage;