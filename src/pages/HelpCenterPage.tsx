import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

type FaqCategory = 'all' | 'account' | 'ai' | 'community';

interface FaqItem {
  id: number;
  category: Exclude<FaqCategory, 'all'>;
  questionId: string;
  questionEn: string;
  answerId: string;
  answerEn: string;
}

const faqData: FaqItem[] = [
  {
    id: 1,
    category: 'ai',
    questionId: 'Bagaimana cara mulai berbicara atau chat dengan Tutor AI?',
    questionEn: 'How do I start speaking or chatting with the AI Tutor?',
    answerId:
      "Buka menu 'Ruang Belajar', pilih skenario (Obrolan Bebas, Wawancara Kerja, Travel, atau IELTS), lalu tekan tombol Mikrofon atau langsung ketik kalimat Anda di kotak chat. Tutor AI Henny akan membalas, memberi saran grammar, dan menghadiahkan XP!",
    answerEn:
      "Open 'Learning', pick a scenario (Free Chat, Job Interview, Travel, or IELTS), then press the Mic button or type in the chat box. Henny AI replies, offers grammar tips, and awards XP!",
  },
  {
    id: 2,
    category: 'account',
    questionId: 'Apakah platform Hennesey sepenuhnya gratis?',
    questionEn: 'Is the Hennesey platform completely free?',
    answerId:
      'Ya! Seluruh fitur utama termasuk Tutor AI, Tes Penempatan CEFR, Kartu Kata (Flashcards), Tantangan Kilat, Sistem Peringkat Arena, dan Forum Komunitas dapat diakses gratis.',
    answerEn:
      'Yes! All core features including the AI Tutor, CEFR Placement Test, Flashcards, Speed Sprint, Arena Leaderboard, and Community Forum are free to explore.',
  },
  {
    id: 3,
    category: 'account',
    questionId: 'Bagaimana sistem Liga, Level, Misi Harian, dan XP bekerja?',
    questionEn: 'How do Leagues, Levels, Daily Quests, and XP work?',
    answerId:
      'Anda memperoleh XP dari sesi Tutor AI, kuis Membaca/Mendengarkan, Tantangan Kilat, Misi Harian, dan Komunitas. Kumpulkan XP untuk naik ke Liga Emas (10.000+ XP) dan Liga Berlian (40.000+ XP)!',
    answerEn:
      'Earn XP from AI Tutor chats, Reading/Listening quizzes, Speed Sprints, Daily Quests, and Community threads. Climb into Gold League (10,000+ XP) and Diamond League (40,000+ XP)!',
  },
  {
    id: 4,
    category: 'ai',
    questionId: 'Mengapa suara saya tidak terdeteksi oleh sistem?',
    questionEn: 'Why is my microphone voice not detected?',
    answerId:
      'Pastikan Anda telah memberikan izin akses mikrofon pada browser (Google Chrome atau Microsoft Edge). Jika mikrofon belum tersedia, Anda tetap dapat mengetik pesan langsung di kolom chat Tutor AI.',
    answerEn:
      'Make sure microphone permission is allowed in Chrome or Edge. If no mic is connected, you can always type your messages directly into the AI Tutor chat box.',
  },
  {
    id: 5,
    category: 'ai',
    questionId: 'Bagaimana cara mendapatkan Sertifikat Kursus HLE?',
    questionEn: 'How do I unlock an official HLE Course Certificate?',
    answerId:
      'Daftar pada kursus pilihan di halaman Kursus, lalu buka setiap minggu modul silabus dan selesaikan kuis mini di dalamnya hingga progres mencapai 100%. Tombol "Lihat Sertifikat" akan otomatis terbuka!',
    answerEn:
      'Enroll in any course on the Courses page, complete every weekly syllabus lesson and mini-quiz until progress hits 100%, and the "View Certificate" button unlocks!',
  },
  {
    id: 6,
    category: 'community',
    questionId: 'Bagaimana cara bergabung ke Ruang Suara & membuat topik diskusi?',
    questionEn: 'How do I join a Voice Room or create a forum topic?',
    answerId:
      'Masuk ke akun Anda terlebih dahulu, lalu buka menu Komunitas. Klik tombol "Topik Baru" untuk membuat thread diskusi, atau pilih salah satu Ruang Suara aktif di panel kiri untuk latihan ngobrol langsung!',
    answerEn:
      'Sign in first, then visit Community. Click "New Topic" to start a discussion thread, or click any active Voice Room on the left sidebar to join the live audio lounge!',
  },
];

const HelpCenterPage: React.FC = () => {
  const { i18n } = useTranslation();
  const isEn = i18n.language === 'en';

  const [activeFaq, setActiveFaq] = useState<number | null>(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('all');

  const toggleFaq = (id: number) => {
    setActiveFaq((prev) => (prev === id ? null : id));
  };

  const handleCategoryClick = (cat: Exclude<FaqCategory, 'all'>) => {
    setSelectedCategory((prev) => (prev === cat ? 'all' : cat));
  };

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return faqData.filter((item) => {
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      const question = (isEn ? item.questionEn : item.questionId).toLowerCase();
      const answer = (isEn ? item.answerEn : item.answerId).toLowerCase();
      const matchesQuery = !q || question.includes(q) || answer.includes(q);
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, selectedCategory, isEn]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20 pt-24 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-br from-[#003B40] via-[#007074] to-cyan-700 rounded-b-[4rem] md:rounded-b-[6rem] shadow-2xl z-0 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-cyan-400 rounded-full blur-[100px] opacity-40" />
        <div className="absolute top-20 -left-20 w-72 h-72 bg-teal-300 rounded-full blur-[100px] opacity-30" />
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center text-white mb-16 pt-8" data-aos="fade-up">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight drop-shadow-md">
            {isEn ? 'Hello, how can we help?' : 'Halo, ada yang bisa kami bantu?'}
          </h1>
          <p className="text-cyan-100 font-medium text-lg mb-10 max-w-2xl mx-auto">
            {isEn
              ? 'Find complete guides, study tips, and answers for every Hennesey feature.'
              : 'Temukan panduan lengkap, tips belajar, dan solusi untuk setiap kendala yang Anda alami di platform Hennesey.'}
          </p>

          <form onSubmit={(e) => e.preventDefault()} className="max-w-2xl mx-auto relative group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <svg className="h-6 w-6 text-slate-400 group-focus-within:text-[#007074] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEn
                  ? 'Search articles, issues, or features (e.g., mic, XP, certificate)...'
                  : 'Cari artikel, kendala, atau fitur (misal: mikrofon, XP, sertifikat)...'
              }
              className="w-full pl-14 pr-28 py-5 rounded-2xl border-0 shadow-[0_8px_30px_rgb(0,0,0,0.12)] bg-white text-slate-700 font-medium text-base md:text-lg focus:ring-4 focus:ring-cyan-300/50 outline-none transition-all duration-300"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-2 right-24 px-3 text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            )}
            <button
              type="submit"
              className="absolute inset-y-2 right-2 px-6 bg-[#007074] hover:bg-teal-700 text-white font-bold rounded-xl transition-colors"
            >
              {isEn ? 'Search' : 'Cari'}
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <button
            type="button"
            onClick={() => handleCategoryClick('account')}
            className={`text-left rounded-3xl p-8 shadow-lg border transition-all duration-300 cursor-pointer group ${
              selectedCategory === 'account'
                ? 'bg-cyan-50 border-[#007074] ring-2 ring-cyan-300 -translate-y-1'
                : 'bg-white border-slate-100 hover:-translate-y-2 hover:shadow-2xl'
            }`}
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300 ${selectedCategory === 'account' ? 'bg-[#007074] text-white' : 'bg-cyan-50 text-[#007074] group-hover:bg-[#007074] group-hover:text-white'}`}>
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-extrabold text-slate-800 mb-2">
              {isEn ? 'Account, XP & Leagues' : 'Akun, XP & Liga'}
            </h3>
            <p className="text-slate-500 font-medium text-sm leading-relaxed">
              {isEn
                ? 'Account setup, XP system, CEFR levels, and weekly league promotion.'
                : 'Pengaturan akun, sistem XP, level CEFR, dan promosi liga mingguan.'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => handleCategoryClick('ai')}
            className={`text-left rounded-3xl p-8 shadow-lg border transition-all duration-300 cursor-pointer group ${
              selectedCategory === 'ai'
                ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-300 -translate-y-1'
                : 'bg-white border-slate-100 hover:-translate-y-2 hover:shadow-2xl'
            }`}
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300 ${selectedCategory === 'ai' ? 'bg-emerald-500 text-white' : 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white'}`}>
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
              </svg>
            </div>
            <h3 className="text-xl font-extrabold text-slate-800 mb-2">
              {isEn ? 'AI Tutor & Learning Hub' : 'Tutor AI & Ruang Belajar'}
            </h3>
            <p className="text-slate-500 font-medium text-sm leading-relaxed">
              {isEn
                ? 'Voice recognition guide, reading/listening modules, flashcards, and certificates.'
                : 'Panduan sensor suara, modul membaca/mendengarkan, flashcards, dan sertifikat.'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => handleCategoryClick('community')}
            className={`text-left rounded-3xl p-8 shadow-lg border transition-all duration-300 cursor-pointer group ${
              selectedCategory === 'community'
                ? 'bg-amber-50 border-amber-500 ring-2 ring-amber-300 -translate-y-1'
                : 'bg-white border-slate-100 hover:-translate-y-2 hover:shadow-2xl'
            }`}
          >
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300 ${selectedCategory === 'community' ? 'bg-amber-500 text-white' : 'bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white'}`}>
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-extrabold text-slate-800 mb-2">
              {isEn ? 'Global Community' : 'Komunitas Global'}
            </h3>
            <p className="text-slate-500 font-medium text-sm leading-relaxed">
              {isEn
                ? 'Joining Voice Rooms, forum threads, and finding language partners.'
                : 'Bergabung ke Voice Room, diskusi forum, dan mencari partner belajar.'}
            </p>
          </button>
        </div>

        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-xl border border-slate-100 mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-3">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 mb-1">
                {isEn ? 'Frequently Asked Questions' : 'Pertanyaan Populer (FAQ)'}
              </h2>
              <p className="text-slate-500 font-medium text-sm">
                {isEn
                  ? `Showing ${filteredFaqs.length} of ${faqData.length} help articles.`
                  : `Menampilkan ${filteredFaqs.length} dari ${faqData.length} artikel panduan.`}
              </p>
            </div>
            {(selectedCategory !== 'all' || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="text-xs font-extrabold text-[#007074] hover:underline self-start sm:self-auto"
              >
                {isEn ? 'Show All FAQs' : 'Tampilkan Semua FAQ'}
              </button>
            )}
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="text-center py-10 text-slate-400 font-semibold">
              {isEn
                ? `No FAQs found matching "${searchQuery}".`
                : `Tidak ditemukan FAQ yang cocok dengan kata kunci "${searchQuery}".`}
            </div>
          ) : (
            <div className="space-y-4 max-w-3xl mx-auto">
              {filteredFaqs.map((faq) => (
                <div
                  key={faq.id}
                  className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                    activeFaq === faq.id ? 'border-[#007074] shadow-md bg-cyan-50/30' : 'border-slate-200 hover:border-cyan-300 bg-white'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                  >
                    <span className={`font-bold text-base md:text-lg pr-4 transition-colors ${activeFaq === faq.id ? 'text-[#007074]' : 'text-slate-700'}`}>
                      {isEn ? faq.questionEn : faq.questionId}
                    </span>
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${activeFaq === faq.id ? 'bg-[#007074] text-white rotate-180' : 'bg-slate-100 text-slate-500'}`}>
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>

                  <div className={`transition-all duration-300 ease-in-out overflow-hidden px-6 ${activeFaq === faq.id ? 'max-h-56 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}>
                    <p className="text-slate-600 font-medium leading-relaxed border-t border-slate-200/60 pt-4 text-sm md:text-base">
                      {isEn ? faq.answerEn : faq.answerId}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-[#007074] rounded-[2rem] p-10 md:p-14 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500 rounded-full blur-3xl opacity-50 transform translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="relative z-10">
            <div className="text-4xl mb-6">🎧</div>
            <h2 className="text-3xl font-extrabold text-white mb-4">
              {isEn ? 'Still need assistance?' : 'Masih butuh bantuan?'}
            </h2>
            <p className="text-cyan-100 font-medium text-lg mb-8 max-w-xl mx-auto">
              {isEn
                ? 'Hennesey support is ready to help 24/7. Reach out whenever you face technical issues or questions.'
                : 'Tim support Hennesey siap membantu Anda 24/7. Jangan ragu untuk menghubungi kami jika ada masalah teknis atau pertanyaan lebih lanjut.'}
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white text-[#007074] px-8 py-4 rounded-xl font-extrabold hover:bg-cyan-50 hover:scale-105 transition-all shadow-lg active:scale-95"
            >
              {isEn ? 'Contact Support' : 'Hubungi Customer Service'}
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenterPage;
