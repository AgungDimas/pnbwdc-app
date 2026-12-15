import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useHLE } from '../context/hleContextDef';

const MailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const PhoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const LocationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-emerald-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const ContactPage: React.FC = () => {
  const { i18n } = useTranslation();
  const isEn = i18n.language === 'en';
  const { showToast } = useHLE();

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [ticketId, setTicketId] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    const newTicket = `HLE-${Math.floor(1000 + Math.random() * 9000)}`;

    window.setTimeout(() => {
      setTicketId(newTicket);
      setFormStatus('success');
      showToast(isEn ? `Message sent (#${newTicket})!` : `Pesan terkirim (#${newTicket})!`, 'success');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 900);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-24 pt-28 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-200 rounded-full blur-[120px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-teal-200 rounded-full blur-[120px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16" data-aos="fade-up">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4 tracking-tight">
            {isEn ? 'Contact the Hennesey Team' : 'Hubungi Tim Hennesey'}
          </h1>
          <p className="text-slate-500 font-medium text-lg max-w-2xl mx-auto">
            {isEn
              ? 'Have questions, feedback, or partnership ideas? Send us a note and our team will respond promptly.'
              : 'Punya pertanyaan, masukan, atau tawaran kerja sama? Jangan ragu untuk mengirimkan pesan kepada kami. Kami akan membalasnya secepat mungkin!'}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-8">
          <div className="w-full lg:w-5/12 space-y-6" data-aos="fade-right" data-aos-delay="100">
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 flex items-start gap-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-14 h-14 bg-cyan-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#007074] group-hover:text-white text-[#007074] transition-colors duration-300">
                <MailIcon />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-800 mb-1">
                  {isEn ? 'Email Address' : 'Alamat Email'}
                </h3>
                <p className="text-sm font-medium text-slate-500 mb-2">
                  {isEn ? 'Our support team replies within 24 hours.' : 'Tim support kami siap membalas dalam 1x24 jam.'}
                </p>
                <a href="mailto:support@hennesey.com" className="text-[#007074] font-bold hover:underline">
                  support@hennesey.com
                </a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 flex items-start gap-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#007074] group-hover:text-white text-[#007074] transition-colors duration-300">
                <PhoneIcon />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-800 mb-1">
                  {isEn ? 'Phone & WhatsApp' : 'Telepon & WhatsApp'}
                </h3>
                <p className="text-sm font-medium text-slate-500 mb-2">
                  {isEn ? 'Available Monday – Friday, 09:00 – 17:00 WITA.' : 'Tersedia pada hari kerja (Senin - Jumat, 09:00 - 17:00).'}
                </p>
                <a href="tel:+6281339866127" className="text-[#007074] font-bold hover:underline">
                  +62 813-3986-6127
                </a>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 flex items-start gap-5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-[#007074] group-hover:text-white text-[#007074] transition-colors duration-300">
                <LocationIcon />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-slate-800 mb-1">
                  {isEn ? 'Headquarters' : 'Kantor Pusat'}
                </h3>
                <p className="text-sm font-medium text-slate-500 leading-relaxed">
                  Hennesey Tech Hub,
                  <br />
                  {isEn ? 'Digital Business District, Bali - Indonesia' : 'Kawasan Bisnis Digital, Bali - Indonesia'}
                </p>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-7/12" data-aos="fade-left" data-aos-delay="200">
            <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-xl border border-slate-100 relative overflow-hidden h-full">
              {formStatus === 'success' ? (
                <div className="flex flex-col items-center justify-center text-center py-12">
                  <CheckIcon />
                  <span className="text-xs font-black uppercase tracking-widest bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full mb-3">
                    {isEn ? 'Ticket' : 'Tiket'} #{ticketId}
                  </span>
                  <h3 className="text-2xl font-extrabold text-slate-800 mb-2">
                    {isEn ? 'Message Sent!' : 'Pesan Terkirim!'}
                  </h3>
                  <p className="text-slate-500 font-medium mb-6 max-w-md">
                    {isEn
                      ? 'Thank you for reaching out. Our Hennesey team will reply via email shortly.'
                      : 'Terima kasih telah menghubungi kami. Tim Hennesey akan segera merespons pesan Anda melalui email.'}
                  </p>
                  <button
                    onClick={() => setFormStatus('idle')}
                    className="px-6 py-3 rounded-xl bg-[#007074] hover:bg-[#005C60] text-white font-extrabold text-sm transition-colors"
                  >
                    {isEn ? 'Send Another Message' : 'Kirim Pesan Lain'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-2 uppercase tracking-wide">
                        {isEn ? 'Full Name' : 'Nama Lengkap'}
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={isEn ? 'Enter your name' : 'Masukkan nama Anda'}
                        className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-[#007074] focus:ring-4 focus:ring-cyan-900/10 outline-none transition-all bg-slate-50 focus:bg-white text-sm font-medium text-slate-800"
                        required
                        disabled={formStatus === 'submitting'}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-extrabold text-slate-700 mb-2 uppercase tracking-wide">
                        {isEn ? 'Email Address' : 'Alamat Email'}
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={isEn ? 'name@email.com' : 'nama@email.com'}
                        className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-[#007074] focus:ring-4 focus:ring-cyan-900/10 outline-none transition-all bg-slate-50 focus:bg-white text-sm font-medium text-slate-800"
                        required
                        disabled={formStatus === 'submitting'}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-2 uppercase tracking-wide">
                      {isEn ? 'Subject' : 'Subjek Pesan'}
                    </label>
                    <input
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={isEn ? 'What would you like to ask?' : 'Apa yang ingin Anda tanyakan?'}
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-[#007074] focus:ring-4 focus:ring-cyan-900/10 outline-none transition-all bg-slate-50 focus:bg-white text-sm font-medium text-slate-800"
                      required
                      disabled={formStatus === 'submitting'}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-700 mb-2 uppercase tracking-wide">
                      {isEn ? 'Message' : 'Isi Pesan'}
                    </label>
                    <textarea
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={isEn ? 'Write your message in detail here...' : 'Tuliskan pesan Anda secara detail di sini...'}
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 focus:border-[#007074] focus:ring-4 focus:ring-cyan-900/10 outline-none transition-all bg-slate-50 focus:bg-white text-sm font-medium text-slate-800 resize-none"
                      required
                      disabled={formStatus === 'submitting'}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className={`w-full font-extrabold py-4 rounded-2xl transition-all shadow-lg flex justify-center items-center gap-2 ${
                      formStatus === 'submitting'
                        ? 'bg-slate-300 text-slate-500 cursor-not-allowed shadow-none'
                        : 'bg-[#007074] hover:bg-[#005C60] text-white shadow-teal-900/20 active:scale-[0.98]'
                    }`}
                  >
                    {formStatus === 'submitting' ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        {isEn ? 'Sending...' : 'Mengirim...'}
                      </>
                    ) : (
                      <>
                        {isEn ? 'Send Message Now' : 'Kirim Pesan Sekarang'} <span>→</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
