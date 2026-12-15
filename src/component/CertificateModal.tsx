import React from 'react';

interface CertificateModalProps {
  studentName: string;
  courseTitle: string;
  instructor: string;
  language: string;
  certificateId: string;
  isEn: boolean;
  onClose: () => void;
}

const CertificateModal: React.FC<CertificateModalProps> = ({
  studentName,
  courseTitle,
  instructor,
  language,
  certificateId,
  isEn,
  onClose,
}) => {
  const todayFormatted = new Date().toLocaleDateString(isEn ? 'en-US' : 'id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="fixed inset-0 bg-slate-900/75 backdrop-blur-md z-[130] flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-[2rem] p-6 sm:p-10 shadow-2xl relative border-8 border-double border-[#007074]/30 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-52 h-52 bg-cyan-100 rounded-full blur-3xl opacity-60 pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-52 h-52 bg-amber-100 rounded-full blur-3xl opacity-60 pointer-events-none" />

        <div className="relative z-10 text-center">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-2.5">
              <img src="/images/HLE_Logo.png" alt="HLE" className="w-10 h-10 object-contain" />
              <div className="text-left">
                <p className="text-xs font-black tracking-widest uppercase text-[#007074]">Hennesey Learning</p>
                <p className="text-[10px] font-bold text-slate-400">Digital Language Academy</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-500 font-bold"
            >
              ✕
            </button>
          </div>

          <span className="inline-block px-4 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
            {isEn ? 'Certificate of Completion' : 'Sertifikat Kelulusan Resmi'}
          </span>

          <p className="text-xs font-semibold text-slate-500 mb-2">
            {isEn ? 'This certifies that' : 'Diberikan dengan bangga kepada'}
          </p>
          <h2 className="text-3xl sm:text-4xl font-black text-[#003B40] tracking-tight mb-4">{studentName}</h2>

          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-lg mx-auto mb-4 leading-relaxed">
            {isEn
              ? 'has successfully mastered all interactive modules and assessments for the course:'
              : 'telah menuntaskan seluruh modul interaktif dan evaluasi kelulusan untuk kursus:'}
          </p>

          <div className="bg-gradient-to-r from-cyan-50 via-white to-teal-50 border border-cyan-200 rounded-2xl py-4 px-6 mb-6">
            <h3 className="text-lg sm:text-xl font-extrabold text-[#007074]">{courseTitle}</h3>
            <p className="text-xs font-bold text-slate-500 mt-1">
              {language} • {isEn ? 'Lead Instructor:' : 'Instruktur:'} {instructor}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-left border-t border-slate-100 pt-5 mb-6 text-xs">
            <div>
              <p className="text-slate-400 font-bold uppercase text-[10px]">
                {isEn ? 'Date Issued' : 'Tanggal Terbit'}
              </p>
              <p className="font-extrabold text-slate-700 mt-0.5">{todayFormatted}</p>
            </div>
            <div className="text-right">
              <p className="text-slate-400 font-bold uppercase text-[10px]">
                {isEn ? 'Verification Code' : 'Kode Verifikasi'}
              </p>
              <p className="font-mono font-extrabold text-[#007074] mt-0.5">{certificateId}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => window.print()}
              className="px-6 py-3 rounded-xl bg-[#007074] hover:bg-[#005C60] text-white font-extrabold text-xs shadow-md transition-colors"
            >
              🖨️ {isEn ? 'Print / Save as PDF' : 'Cetak / Simpan PDF'}
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-colors"
            >
              {isEn ? 'Close' : 'Tutup'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateModal;
