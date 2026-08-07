import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

const LearningPage: React.FC = () => {
  const [xp, setXp] = useState(1250);
  const [streak] = useState(14);
  
  const [activeModule, setActiveModule] = useState<'conversation' | 'reading' | 'listening'>('conversation');

  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: 'Halo! 🚀 Saya tutor AI Anda. Tekan tombol mikrofon di bawah dan beri tahu kami apa tujuan belajar bahasa Inggris Anda hari ini!' }
  ]);
  const [isAiTyping, setIsAiTyping] = useState(false);

  const recognitionRef = useRef<any>(null);
  
  // PERBAIKAN SCROLL: Kita pantau wadah/containernya, bukan ujung bawahnya
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // --- EFEK SCROLL OTOMATIS (TANPA BIKIN LAYAR LOMPAT) ---
  useEffect(() => {
    if (activeModule === 'conversation' && scrollContainerRef.current) {
      // Hanya scroll wadah internal chat-nya saja, sehingga layar utama HP tidak ikut terseret
      const container = scrollContainerRef.current;
      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages, isAiTyping, activeModule]);

  // --- INISIALISASI WEB SPEECH API ---
  useEffect(() => {
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false; 
      recognitionRef.current.interimResults = true; 
      recognitionRef.current.lang = 'en-US, fr-FR, id-ID'; 

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        handleUserSpeak(transcript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsRecording(false);
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };
    }
  }, []);

  const handleUserSpeak = (text: string) => {
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text }]);
    setXp(prev => prev + 50);
    setIsAiTyping(true);

    setTimeout(() => {
      setIsAiTyping(false);
      
      const lowerText = text.toLowerCase().trim();
      let aiResponse = "";
      const randomPraises = [
        "Luar biasa! Pengucapan Anda semakin membaik.",
        "Good job! Struktur kalimat yang bagus.",
        "Saya paham maksud Anda. Terus pertahankan!",
        "Wow, pelafalan Anda terdengar sangat natural.",
        "Nice! Semakin sering berlatih, semakin lancar Anda berbicara.",
        "Itu kalimat yang bagus! Coba gunakan kosakata baru di sesi berikutnya."
      ];

      if (lowerText.includes("hello") || lowerText.includes("hi") || lowerText.includes("hai")) {
        aiResponse = "Hello! Senang mendengar suara Anda. Topik apa yang ingin kita bahas hari ini? ada yang ingin Anda pelajari atau praktikkan?";
      } 
      else if (lowerText.includes("learn") || lowerText.includes("target")) {
        aiResponse = "Target yang sangat bagus! Konsistensi adalah kunci keberhasilan belajar bahasa.";
      } 
      else if (lowerText.includes("job") || lowerText.includes("work") || lowerText.includes("letsgobro")) {
        aiResponse = "Berbicara tentang pekerjaan dan lokasi adalah latihan yang bagus! Apakah Anda berencana bekerja di sana?";
      } 
      else if (lowerText.includes("go") || lowerText.includes("come on") || lowerText.includes("lets go bro")) {
        aiResponse = "That's the spirit! Mari kita lanjutkan simulasi ini dengan penuh semangat! 🔥";
      } 
      else if (lowerText.length < 15) {
        aiResponse = "Hmm, terdengar menarik, tapi bisakah Anda menjelaskannya dengan kalimat yang sedikit lebih panjang?";
      } 
      else {
        const randomIndex = Math.floor(Math.random() * randomPraises.length);
        aiResponse = randomPraises[randomIndex];
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: aiResponse }]);
    }, 2000);
  };

  const toggleRecording = () => {
    if (!SpeechRecognition) {
      alert("Maaf, browser Anda tidak mendukung fitur ini. Gunakan Google Chrome versi terbaru.");
      return;
    }

    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      try {
        recognitionRef.current?.start();
        setIsRecording(true);
      } catch (error) {
        console.error("Gagal memulai mikrofon", error);
      }
    }
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-6 lg:pb-0 font-sans">
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 lg:pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* =========================================
              SIDEBAR DESKTOP
              ========================================= */}
          <aside className="hidden lg:block lg:col-span-1">
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 sticky top-24">
              <h3 className="font-extrabold text-slate-800 text-lg mb-4">Modules</h3>
              
              <nav className="flex flex-col gap-2">
                <button 
                  onClick={() => setActiveModule('conversation')}
                  className={`flex items-center gap-3 px-4 py-3 font-bold rounded-xl transition-colors text-left border ${
                    activeModule === 'conversation' 
                      ? 'bg-cyan-50 text-[#007074] border-cyan-100' 
                      : 'text-slate-500 hover:bg-slate-50 border-transparent'
                  }`}
                >
                  <span className="text-xl">🎙️</span> Conversation
                </button>
                <button 
                  onClick={() => setActiveModule('reading')}
                  className={`flex items-center gap-3 px-4 py-3 font-bold rounded-xl transition-colors text-left border ${
                    activeModule === 'reading' 
                      ? 'bg-cyan-50 text-[#007074] border-cyan-100' 
                      : 'text-slate-500 hover:bg-slate-50 border-transparent'
                  }`}
                >
                  <span className="text-xl">📖</span> Reading
                </button>
                <button 
                  onClick={() => setActiveModule('listening')}
                  className={`flex items-center gap-3 px-4 py-3 font-bold rounded-xl transition-colors text-left border ${
                    activeModule === 'listening' 
                      ? 'bg-cyan-50 text-[#007074] border-cyan-100' 
                      : 'text-slate-500 hover:bg-slate-50 border-transparent'
                  }`}
                >
                  <span className="text-xl">🎧</span> Listening 
                </button>
              </nav>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Your Progress</h4>
                <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-xl p-4 text-white shadow-md shadow-orange-500/20 flex items-center justify-between mb-3">
                  <span className="font-bold text-sm flex items-center gap-2">🔥 Daily Streak</span>
                  <span className="font-extrabold text-lg">{streak}</span>
                </div>
                <div className="bg-gradient-to-r from-[#007074] to-cyan-600 rounded-xl p-4 text-white shadow-md shadow-teal-500/20 flex items-center justify-between">
                  <span className="font-bold text-sm flex items-center gap-2">⚡ Total XP</span>
                  <span className="font-extrabold text-lg transition-all transform">{xp}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* =========================================
              MAIN CONTENT AREA
              ========================================= */}
          <main className="col-span-1 lg:col-span-3 flex flex-col h-[calc(100vh-8rem)] lg:h-[calc(100vh-10rem)] bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden relative">
            
            {/* Header Main Content */}
            <div className="bg-white p-4 lg:p-6 flex justify-between items-center z-10 shrink-0">
              <div className="flex items-center gap-3 lg:gap-4">
                <div className="w-10 h-10 lg:w-12 lg:h-12 bg-cyan-100 rounded-full flex items-center justify-center text-xl lg:text-2xl">
                  {activeModule === 'conversation' && '🤖'}
                  {activeModule === 'reading' && '📚'}
                  {activeModule === 'listening' && '🎵'}
                </div>
                <div>
                  <h2 className="font-extrabold text-slate-800 text-base lg:text-lg leading-tight">
                    {activeModule === 'conversation' && 'AI Language Tutor'}
                    {activeModule === 'reading' && 'Reading Comprehension'}
                    {activeModule === 'listening' && 'Listening Practice'}
                  </h2>
                  <p className="text-[10px] lg:text-xs font-bold text-slate-400">
                    {activeModule === 'conversation' && <span className="text-green-500 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Online</span>}
                    {activeModule === 'reading' && 'Level: Intermediate (B1)'}
                    {activeModule === 'listening' && 'Audio Podcast Series'}
                  </p>
                </div>
              </div>
              
              <div className="lg:hidden flex flex-col items-end gap-0.5">
                <span className="font-extrabold text-orange-500 text-xs bg-orange-50 px-2 py-0.5 rounded-md">🔥 {streak}</span>
                <span className="font-extrabold text-[#007074] text-xs bg-cyan-50 px-2 py-0.5 rounded-md">⚡ {xp}</span>
              </div>
            </div>

            {/* =========================================
                MOBILE TABS (NEMPEL DI BORDER HEADER)
                ========================================= */}
            <div className="lg:hidden bg-white flex overflow-x-auto border-b border-slate-100 shrink-0 shadow-sm z-10" style={{ scrollbarWidth: 'none' }}>
              
              <button 
                onClick={() => setActiveModule('conversation')}
                className={`shrink-0 flex items-center gap-1.5 px-5 py-3 text-sm font-bold transition-all border-b-[3px] ${
                  activeModule === 'conversation' 
                    ? 'border-[#007074] text-[#007074]' 
                    : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                <span className="text-base">🎙️</span> Conversation
              </button>

              <button 
                onClick={() => setActiveModule('reading')}
                className={`shrink-0 flex items-center gap-1.5 px-5 py-3 text-sm font-bold transition-all border-b-[3px] ${
                  activeModule === 'reading' 
                    ? 'border-[#007074] text-[#007074]' 
                    : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                <span className="text-base">📖</span> Reading
              </button>

              <button 
                onClick={() => setActiveModule('listening')}
                className={`shrink-0 flex items-center gap-1.5 px-5 py-3 text-sm font-bold transition-all border-b-[3px] ${
                  activeModule === 'listening' 
                    ? 'border-[#007074] text-[#007074]' 
                    : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                <span className="text-base">🎧</span> Listening
              </button>
              
            </div>
            {/* Garis batas Desktop */}
            <div className="hidden lg:block w-full h-px bg-slate-100 shrink-0"></div>

            {/* --- 1. TAMPILAN MODULE CONVERSATION (CHAT AI) --- */}
            {activeModule === 'conversation' && (
              <>
                {/* ref={scrollContainerRef} dipasang di sini! */}
                <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4 lg:space-y-6 bg-slate-50/50">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] md:max-w-[70%] p-3.5 lg:p-4 rounded-2xl ${
                        msg.sender === 'user' 
                          ? 'bg-[#007074] text-white rounded-tr-sm shadow-md shadow-teal-900/10' 
                          : 'bg-white border border-slate-100 text-slate-700 rounded-tl-sm shadow-sm'
                      }`}>
                        <p className="text-[13px] lg:text-base leading-relaxed font-medium">{msg.text}</p>
                      </div>
                    </div>
                  ))}

                  {isAiTyping && (
                    <div className="flex justify-start">
                      <div className="bg-white border border-slate-100 p-3 lg:p-4 rounded-2xl rounded-tl-sm shadow-sm flex gap-1.5 items-center">
                        <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-white p-4 lg:p-6 border-t border-slate-100 flex flex-col items-center justify-center relative shrink-0">
                  <p className="text-[10px] lg:text-xs font-bold text-slate-400 mb-2 lg:mb-4 absolute top-2 lg:top-4">
                    {isRecording ? "Sedang mendengarkan..." : "Tekan untuk berbicara (Inggris)"}
                  </p>
                  
                  <div className="relative mt-4 lg:mt-6">
                    {isRecording && (
                      <div className="absolute inset-0 bg-red-400 rounded-full animate-ping opacity-75"></div>
                    )}
                    
                    <button 
                      onClick={toggleRecording}
                      disabled={isAiTyping}
                      className={`relative z-10 w-16 h-16 lg:w-20 lg:h-20 rounded-full flex items-center justify-center text-2xl lg:text-3xl transition-all shadow-xl active:scale-95 ${
                        isRecording 
                          ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/40' 
                          : 'bg-[#007074] hover:bg-[#005C60] text-white shadow-teal-900/30'
                      } ${isAiTyping ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {isRecording ? '⏹' : '🎙️'}
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* --- 2. TAMPILAN MODULE READING --- */}
            {activeModule === 'reading' && (
              <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-8 bg-slate-50/50 text-center h-full">
                <div className="w-20 h-20 lg:w-24 lg:h-24 bg-white border border-slate-200 rounded-3xl flex items-center justify-center text-4xl lg:text-5xl mb-6 shadow-sm transform -rotate-6">
                  📖
                </div>
                <h3 className="text-xl lg:text-2xl font-extrabold text-slate-800 mb-2 lg:mb-3">Modul Membaca Belum Tersedia</h3>
                <p className="text-sm lg:text-base text-slate-500 max-w-md mx-auto mb-6 lg:mb-8 font-medium">
                  Modul ini sedang dalam tahap pengembangan. Segera Anda akan dapat membaca artikel bahasa Inggris interaktif dengan fitur kamus pop-up!
                </p>
                <button 
                  onClick={() => setActiveModule('conversation')}
                  className="bg-white border border-slate-200 text-slate-600 hover:text-[#007074] hover:border-cyan-200 font-bold px-5 lg:px-6 py-2.5 lg:py-3 rounded-xl transition-all shadow-sm text-sm lg:text-base"
                >
                  Kembali ke Conversation
                </button>
              </div>
            )}

            {/* --- 3. TAMPILAN MODULE LISTENING --- */}
            {activeModule === 'listening' && (
              <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-8 bg-slate-50/50 text-center h-full">
                <div className="w-20 h-20 lg:w-24 lg:h-24 bg-white border border-slate-200 rounded-full flex items-center justify-center text-4xl lg:text-5xl mb-6 shadow-sm animate-pulse">
                  🎧
                </div>
                <h3 className="text-xl lg:text-2xl font-extrabold text-slate-800 mb-2 lg:mb-3">Latihan Mendengarkan</h3>
                <p className="text-sm lg:text-base text-slate-500 max-w-md mx-auto mb-6 lg:mb-8 font-medium">
                  Fitur ini akan segera hadir. Anda akan dapat mendengarkan percakapan dari penutur asli (Native Speaker) dengan berbagai aksen.
                </p>
                <button 
                  onClick={() => setActiveModule('conversation')}
                  className="bg-white border border-slate-200 text-slate-600 hover:text-[#007074] hover:border-cyan-200 font-bold px-5 lg:px-6 py-2.5 lg:py-3 rounded-xl transition-all shadow-sm text-sm lg:text-base"
                >
                  Kembali ke Conversation
                </button>
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
};

export default LearningPage;