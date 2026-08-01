import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

// Mendeklarasikan tipe window agar TypeScript tidak error saat memanggil Web Speech API
const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

const LearningPage: React.FC = () => {
  // --- STATE MANAJEMEN ---
  const [xp, setXp] = useState(1250);
  const [streak] = useState(14);
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: 'Bonjour, Explorer! 🚀 Saya adalah AI Tutor Anda. Tekan tombol mikrofon di bawah dan ceritakan apa target belajar Anda hari ini dalam bahasa Inggris!' }
  ]);
  const [isAiTyping, setIsAiTyping] = useState(false);

  const recognitionRef = useRef<any>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // --- EFEK SCROLL OTOMATIS ---
  // Agar chat selalu scroll ke bawah saat ada pesan baru
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isAiTyping]);

  // --- INISIALISASI WEB SPEECH API ---
  useEffect(() => {
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false; // Berhenti otomatis setelah selesai bicara
      recognitionRef.current.interimResults = false; // Hanya ambil hasil akhir
      recognitionRef.current.lang = 'en-US'; // Bahasa yang dideteksi (bisa diubah ke 'fr-FR', 'id-ID', dll)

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

  // --- LOGIKA SIMULASI AI CHAT ---
  const handleUserSpeak = (text: string) => {
    // 1. Tampilkan ucapan pengguna ke layar
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text }]);
    
    // 2. Beri reward gamifikasi (XP bertambah)
    setXp(prev => prev + 50);

    // 3. Simulasikan AI sedang mengetik
    setIsAiTyping(true);

    // 4. Balasan otomatis AI (Delay 2 detik agar realistis)
    setTimeout(() => {
      setIsAiTyping(false);
      
      // Balasan dummy pintar berdasarkan kata kunci
      let aiResponse = "Luar biasa! Pengucapan Anda sangat jelas. Teruslah berlatih!";
      const lowerText = text.toLowerCase();
      
      if (lowerText.includes("hello") || lowerText.includes("hi")) {
        aiResponse = "Hello! Senang mendengar suara Anda. Bagaimana kabarnya hari ini?";
      } else if (lowerText.includes("learn") || lowerText.includes("target")) {
        aiResponse = "Target yang bagus! Konsistensi adalah kunci. Mari praktikkan kosakata baru.";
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
    <div className="bg-[#F8FAFC] min-h-screen pb-24 md:pb-0 font-sans">
      {/* --- NAVBAR SEDERHANA KHUSUS LEARNING PAGE --- */}
      <nav className="bg-white border-b border-slate-100 sticky top-0 z-50 h-16 flex items-center px-4 sm:px-6 lg:px-8">
        <Link to="/" className="text-xl font-extrabold text-[#007074] flex items-center gap-2 mr-auto">
          🌍 <span className="hidden sm:block">Global Community</span>
        </Link>
        <Link to="/community" className="text-sm font-bold text-slate-500 hover:text-[#007074] transition-colors mr-6">
          ← Back to Community
        </Link>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* =========================================
              LEFT SIDEBAR (MODULE NAVIGATION)
              ========================================= */}
          <aside className="hidden lg:block lg:col-span-1">
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 sticky top-24">
              <h3 className="font-extrabold text-slate-800 text-lg mb-4">Modules</h3>
              <nav className="flex flex-col gap-2">
                <button className="flex items-center gap-3 px-4 py-3 font-bold bg-cyan-50 text-[#007074] rounded-xl transition-colors border border-cyan-100">
                  <span className="text-xl">🎙️</span> Conversation
                </button>
                <button className="flex items-center gap-3 px-4 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors text-left">
                  <span className="text-xl">📖</span> Reading
                </button>
                <button className="flex items-center gap-3 px-4 py-3 font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors text-left">
                  <span className="text-xl">🎧</span> Listening
                </button>
              </nav>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Your Progress</h4>
                <div className="bg-gradient-to-r from-orange-400 to-orange-500 rounded-xl p-4 text-white shadow-md shadow-orange-500/20 flex items-center justify-between mb-3">
                  <span className="font-bold text-sm flex items-center gap-2">🔥 Day Streak</span>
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
              MAIN CHAT SIMULATION AREA
              ========================================= */}
          <main className="col-span-1 lg:col-span-3 flex flex-col h-[calc(100vh-10rem)] bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
            
            {/* Header Chat */}
            <div className="bg-white border-b border-slate-100 p-6 flex justify-between items-center z-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center text-2xl">
                  🤖
                </div>
                <div>
                  <h2 className="font-extrabold text-slate-800 text-lg leading-tight">AI Language Tutor</h2>
                  <p className="text-xs font-bold text-green-500 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Online
                  </p>
                </div>
              </div>
              <div className="lg:hidden flex items-center gap-3">
                <span className="font-bold text-orange-500 text-sm">🔥 {streak}</span>
                <span className="font-bold text-[#007074] text-sm">⚡ {xp} XP</span>
              </div>
            </div>

            {/* Area Pesan (Scrollable) */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] md:max-w-[70%] p-4 rounded-2xl ${
                    msg.sender === 'user' 
                      ? 'bg-[#007074] text-white rounded-tr-sm shadow-md shadow-teal-900/10' 
                      : 'bg-white border border-slate-100 text-slate-700 rounded-tl-sm shadow-sm'
                  }`}>
                    <p className="text-sm md:text-base leading-relaxed font-medium">{msg.text}</p>
                  </div>
                </div>
              ))}

              {/* Indikator Typing AI */}
              {isAiTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-100 p-4 rounded-2xl rounded-tl-sm shadow-sm flex gap-1.5 items-center">
                    <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* =========================================
                BOTTOM CONTROL PANEL (MICROPHONE)
                ========================================= */}
            <div className="bg-white p-6 border-t border-slate-100 flex flex-col items-center justify-center relative">
              <p className="text-xs font-bold text-slate-400 mb-4 absolute top-4">
                {isRecording ? "Sedang mendengarkan..." : "Tekan untuk berbicara (Bahasa Inggris)"}
              </p>
              
              <div className="relative mt-6">
                {/* Efek Gelombang Suara (Muncul saat merekam) */}
                {isRecording && (
                  <div className="absolute inset-0 bg-red-400 rounded-full animate-ping opacity-75"></div>
                )}
                
                {/* Tombol Mikrofon Utama */}
                <button 
                  onClick={toggleRecording}
                  disabled={isAiTyping}
                  className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center text-3xl transition-all shadow-xl active:scale-95 ${
                    isRecording 
                      ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/40' 
                      : 'bg-[#007074] hover:bg-[#005C60] text-white shadow-teal-900/30'
                  } ${isAiTyping ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isRecording ? '⏹' : '🎙️'}
                </button>
              </div>
            </div>

          </main>
        </div>
      </div>
    </div>
  );
};

export default LearningPage;