import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useHLE } from '../context/hleContextDef';

const Footer: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language === 'en';
  const { showToast } = useHLE();

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
    showToast(isEn ? 'Subscribed to Hennesey updates!' : 'Berhasil berlangganan info terbaru Hennesey!', 'success');
  };

  return (
    <footer className="bg-gradient-to-br from-[#002b2f] to-[#004d52] pt-20 pb-28 md:pb-12 mt-auto relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500 rounded-full blur-[120px] opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal-500 rounded-full blur-[100px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8">
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <Link to="/" className="inline-block hover:opacity-80 transition-opacity mb-2">
              <img
                src="/images/HLE_Logos-removebg-preview2.png"
                alt="Hennesey Learning Education"
                className="h-16 md:h-20 w-auto object-contain object-left brightness-0 invert opacity-95"
              />
            </Link>

            <p className="text-teal-100/70 text-sm font-medium mb-8 leading-relaxed max-w-sm mt-2">
              {t('brand_info')}
            </p>

            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com/gungdms_"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-500 hover:border-cyan-400 transition-all shadow-lg hover:-translate-y-1"
                title="Instagram"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://wa.me/6281339866127?text=Halo%20Admin%20Hennesey%20Learning%20Education,%20saya%20ingin%20bertanya%20tentang%20platform%20Hennesey%20Learning%20Education."
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-500 hover:border-cyan-400 transition-all shadow-lg hover:-translate-y-1"
                title="WhatsApp"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/agung-dimas"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-500 hover:border-cyan-400 transition-all shadow-lg hover:-translate-y-1"
                title="LinkedIn"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8 text-center sm:text-left md:pt-8">
            <div className="flex flex-col gap-4">
              <h4 className="font-extrabold text-white text-sm tracking-wider uppercase mb-1">{t('academy_title')}</h4>
              <Link to="/courses" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">{t('academy_courses')}</Link>
              <Link to="/learning" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">{t('academy_ai_tutor')}</Link>
              <Link to="/community" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">{t('academy_campus')}</Link>
              <Link to="/rank" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">{t('academy_leaderboard')}</Link>
            </div>

            <div className="flex flex-col gap-4">
              <h4 className="font-extrabold text-white text-sm tracking-wider uppercase mb-1">{t('company_title')}</h4>
              <Link to="/about" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">{t('company_about')}</Link>
              <Link to="/learning" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">{t('company_careers')}</Link>
              <Link to="/help" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">{t('company_help')}</Link>
              <Link to="/contact" className="text-sm font-medium text-teal-100/60 hover:text-cyan-400 transition-colors">{t('company_contact')}</Link>
            </div>

            <div className="col-span-2 sm:col-span-1 flex flex-col gap-4 items-center sm:items-start mt-4 sm:mt-0">
              <h4 className="font-extrabold text-white text-sm tracking-wider uppercase mb-1">{t('updates_title')}</h4>
              <p className="text-sm font-medium text-teal-100/60 max-w-[200px]">{t('updates_subscribe')}</p>

              {subscribed ? (
                <div className="mt-2 px-4 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-extrabold">
                  ✓ {isEn ? 'Subscribed!' : 'Berhasil Berlangganan!'}
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-2 flex w-full max-w-xs">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('email_placeholder')}
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-l-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 placeholder-teal-100/30"
                  />
                  <button
                    type="submit"
                    className="bg-cyan-500 hover:bg-cyan-400 text-white px-4 py-2.5 rounded-r-xl text-sm font-bold transition-colors"
                  >
                    ▶
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <p className="text-xs font-semibold text-teal-100/40">{t('copyright')}</p>
          <div className="flex gap-6">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="text-xs font-semibold text-teal-100/40 hover:text-cyan-400 transition-colors"
            >
              {t('privacy_policy')}
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="text-xs font-semibold text-teal-100/40 hover:text-cyan-400 transition-colors"
            >
              {t('terms_conditions')}
            </button>
          </div>
        </div>
      </div>

      {legalModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[120] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-[2rem] p-8 shadow-2xl text-slate-700">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-extrabold text-[#003B40]">
                {legalModal === 'privacy' ? t('privacy_policy') : t('terms_conditions')}
              </h3>
              <button
                onClick={() => setLegalModal(null)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-500 font-bold"
              >
                ✕
              </button>
            </div>
            <p className="text-sm leading-relaxed text-slate-600 mb-6">
              {legalModal === 'privacy'
                ? isEn
                  ? 'Hennesey Learning Education stores your learning progress, flashcards, and community preferences locally in your browser. Voice inputs processed via Web Speech API are never sold or shared with third-party advertisers.'
                  : 'Hennesey Learning Education menyimpan progres belajar, kartu kosakata, dan preferensi Anda secara aman di perangkat lokal. Data suara pada sesi AI Tutor hanya digunakan untuk evaluasi belajar secara real-time.'
                : isEn
                  ? 'By joining the Hennesey Global Campus, learners agree to engage respectfully in Voice Rooms and discussion forums. Weekly Arena seasons reset every Sunday at 23:59 local time while keeping lifetime XP intact.'
                  : 'Dengan bergabung di Kampus Global Hennesey, pengguna sepakat menjaga etika berdiskusi di forum dan ruang suara. Musim Arena HLE di-reset setiap Minggu pukul 23:59 tanpa menghapus total XP akun.'}
            </p>
            <button
              onClick={() => setLegalModal(null)}
              className="w-full py-3 rounded-xl bg-[#007074] hover:bg-[#005C60] text-white font-extrabold text-sm"
            >
              {t('btn_understand')}
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};

export default Footer;
