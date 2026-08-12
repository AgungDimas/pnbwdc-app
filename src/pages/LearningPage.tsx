import React, { useState, useEffect, useRef } from 'react';

// 1. Kita daftarkan fitur bawaan browser secara resmi ke TypeScript
declare global {
  interface Window {
    SpeechRecognition: unknown;
    webkitSpeechRecognition: unknown;
  }
}

// 2. Kita panggil tanpa menggunakan kata 'any'
const SpeechRecognition = (window.SpeechRecognition || window.webkitSpeechRecognition) as any;

const LearningPage: React.FC = () => {
  // State Utama
  const [xp, setXp] = useState(1250);
  const [streak] = useState(14);
  const [activeModule, setActiveModule] = useState<'percakapan' | 'membaca' | 'mendengarkan'>('percakapan');

  // State Percakapan
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: "Hello! I am Henny, your AI English Tutor. Let's practice! What would you like to talk about today?" }
  ]);
  const [isAiTyping, setIsAiTyping] = useState(false);

  // State Membaca & Mendengarkan (Interaktif)
  const [readingAnswer, setReadingAnswer] = useState<string | null>(null);
  const [listeningAnswer, setListeningAnswer] = useState<string | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // --- EFEK SCROLL OTOMATIS (PERCAKAPAN) ---
  useEffect(() => {
    if (activeModule === 'percakapan' && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isAiTyping, activeModule]);

  // --- INISIALISASI WEB SPEECH API ---
  useEffect(() => {
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false; 
      recognitionRef.current.interimResults = false; 
      // Mendukung input bilingual agar AI bisa mengerti terjemahan
      recognitionRef.current.lang = 'en-US, id-ID'; 

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        handleUserSpeak(transcript);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsRecording(false);
      };

      recognitionRef.current.onend = () => setIsRecording(false);
    }
  }, []);

  // --- LOGIKA RESPON AI (DUMMY DATA SUPER LENGKAP) ---
  const handleUserSpeak = (text: string) => {
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text }]);
    setXp(prev => prev + 50);
    setIsAiTyping(true);

    setTimeout(() => {
      setIsAiTyping(false);
      const lowerText = text.toLowerCase().trim();
      let aiResponse = "";

      const randomPraises = [
        "That's a great point! Your sentence structure is improving.",
        "Awesome! Your English pronunciation is getting so much better.",
        "I understand exactly what you mean. Keep going!",
        "Very well said! Try to use more vocabulary like that.",
        "Good job! The more you practice, the more fluent you will become."
      ];

      // Kategori Sapaan
      if (lowerText.includes("hello") || lowerText.includes("hi") || lowerText.includes("hai") || lowerText.includes("morning")) {
        aiResponse = "Hello there! I'm glad to hear your voice. Are we focusing on vocabulary, grammar, or just casual chat today?";
      } 
      // Kategori Hobi & Hiburan
      else if (lowerText.includes("hobby") || lowerText.includes("game") || lowerText.includes("music") || lowerText.includes("movie")) {
        aiResponse = "Talking about hobbies is always fun! What is your absolute favorite genre of music or movies?";
      } 
      // Kategori Makanan
      else if (lowerText.includes("food") || lowerText.includes("eat") || lowerText.includes("hungry") || lowerText.includes("makan")) {
        aiResponse = "Oh, food is a great topic! Do you prefer cooking at home or eating out at restaurants?";
      } 
      // Kategori Cuaca & Lingkungan
      else if (lowerText.includes("weather") || lowerText.includes("rain") || lowerText.includes("hot") || lowerText.includes("hujan")) {
        aiResponse = "The weather can really affect our mood. How is the weather in your city right now?";
      } 
      // Kategori Liburan
      else if (lowerText.includes("travel") || lowerText.includes("trip") || lowerText.includes("holiday") || lowerText.includes("liburan")) {
        aiResponse = "Traveling opens up the mind! If you could visit any country in the world, where would you go?";
      } 
      // Kategori Pekerjaan & Belajar
      else if (lowerText.includes("work") || lowerText.includes("job") || lowerText.includes("study") || lowerText.includes("learn")) {
        aiResponse = "That sounds like a productive day! Consistency in learning and working always pays off.";
      } 
      // Kategori Perasaan
      else if (lowerText.includes("happy") || lowerText.includes("sad") || lowerText.includes("tired") || lowerText.includes("capek")) {
        aiResponse = "I hear you. It's totally normal to feel that way. Remember to take a break if you need one!";
      } 
      // Kategori Pendek
      else if (lowerText.length < 15) {
        aiResponse = "That's interesting! Could you tell me a little bit more about that with a longer sentence?";
      } 
      // Fallback
      else {
        const randomIndex = Math.floor(Math.random() * randomPraises.length);
        aiResponse = randomPraises[randomIndex];
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: aiResponse }]);
    }, 1500);
  };

  const toggleRecording = () => {
    if (!SpeechRecognition) return alert("Browser tidak mendukung. Gunakan Chrome terbaru.");
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      try {
        recognitionRef.current?.start();
        setIsRecording(true);
      } catch (error) {
        console.error("Gagal memulai Mikrofon", error);
      }
    }
  };

  // --- KOMPONEN IKON SVG (Pengganti Emoji) ---
  const RobotIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="8" width="16" height="12" rx="2"></rect><path d="M12 8V4H8"></path><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path></svg>
  );
  const MicIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="22"></line></svg>
  );
  const BookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
  );
  const HeadphoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>
  );
  const FireIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z"></path></svg>
  );
  const LightningIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
  );

  return (
    <div className="bg-[#F8FAFC] min-h-screen pt-24 pb-24 lg:pb-12 font-sans selection:bg-cyan-200 selection:text-cyan-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* =========================================
              SIDEBAR DESKTOP ICON & PROGRESS
              ========================================= */}
          <aside className="hidden lg:block lg:col-span-1">
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 sticky top-28">
              <h3 className="font-extrabold text-slate-800 text-lg mb-4">Modul Belajar</h3>
              
              <nav className="flex flex-col gap-2">
                <button 
                  onClick={() => setActiveModule('percakapan')}
                  className={`flex items-center gap-3 px-4 py-3.5 font-bold rounded-xl transition-all text-left border ${
                    activeModule === 'percakapan' ? 'bg-cyan-50 text-[#007074] border-cyan-100 shadow-sm' : 'text-slate-500 hover:bg-slate-50 border-transparent'
                  }`}
                >
                  <MicIcon /> Percakapan
                </button>
                <button 
                  onClick={() => setActiveModule('membaca')}
                  className={`flex items-center gap-3 px-4 py-3.5 font-bold rounded-xl transition-all text-left border ${
                    activeModule === 'membaca' ? 'bg-cyan-50 text-[#007074] border-cyan-100 shadow-sm' : 'text-slate-500 hover:bg-slate-50 border-transparent'
                  }`}
                >
                  <BookIcon /> Membaca
                </button>
                <button 
                  onClick={() => setActiveModule('mendengarkan')}
                  className={`flex items-center gap-3 px-4 py-3.5 font-bold rounded-xl transition-all text-left border ${
                    activeModule === 'mendengarkan' ? 'bg-cyan-50 text-[#007074] border-cyan-100 shadow-sm' : 'text-slate-500 hover:bg-slate-50 border-transparent'
                  }`}
                >
                  <HeadphoneIcon /> Mendengarkan 
                </button>
              </nav>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Progres Anda</h4>
                
                <div className="bg-gradient-to-r from-orange-400 to-rose-500 rounded-xl p-4 text-white shadow-md shadow-orange-500/20 flex items-center justify-between mb-3">
                  <span className="font-bold text-sm flex items-center gap-2"><FireIcon /> Streak Harian</span>
                  <span className="font-extrabold text-xl">{streak}</span>
                </div>
                
                <div className="bg-gradient-to-r from-cyan-400 to-[#007074] rounded-xl p-4 text-white shadow-md shadow-teal-500/20 flex items-center justify-between">
                  <span className="font-bold text-sm flex items-center gap-2"><LightningIcon /> Total XP</span>
                  <span className="font-extrabold text-xl transition-all">{xp}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* =========================================
              MAIN CONTENT AREA
              ========================================= */}
          <main className="col-span-1 lg:col-span-3 flex flex-col h-[calc(100vh-8rem)] lg:h-[calc(100vh-9rem)] bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden relative">
            
            {/* Header Main Content */}
            <div className="bg-white p-4 lg:p-6 flex justify-between items-center z-10 shrink-0 border-b border-slate-50">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-50 to-cyan-100 border border-cyan-200 text-[#007074] rounded-full flex items-center justify-center">
                  {activeModule === 'percakapan' && <RobotIcon />}
                  {activeModule === 'membaca' && <BookIcon />}
                  {activeModule === 'mendengarkan' && <HeadphoneIcon />}
                </div>
                <div>
                  <h2 className="font-extrabold text-slate-800 text-lg leading-tight">
                    {activeModule === 'percakapan' && 'Tutor Percakapan AI'}
                    {activeModule === 'membaca' && 'Pemahaman Membaca'}
                    {activeModule === 'mendengarkan' && 'Latihan Mendengarkan'}
                  </h2>
                  <p className="text-xs font-bold text-slate-400 mt-0.5">
                    {activeModule === 'percakapan' && <span className="text-emerald-500 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> Terhubung & Siap</span>}
                    {activeModule === 'membaca' && 'Artikel: Kebiasaan Sukses'}
                    {activeModule === 'mendengarkan' && 'Audio: Pesan di Stasiun'}
                  </p>
                </div>
              </div>
              
              {/* Stats Mobile View */}
              <div className="lg:hidden flex flex-col items-end gap-1">
                <span className="font-extrabold text-orange-500 text-[10px] bg-orange-50 px-2 py-1 rounded flex items-center gap-1"><FireIcon /> {streak}</span>
                <span className="font-extrabold text-[#007074] text-[10px] bg-cyan-50 px-2 py-1 rounded flex items-center gap-1"><LightningIcon /> {xp}</span>
              </div>
            </div>

            {/* Mobile Tabs */}
            <div className="lg:hidden bg-white flex overflow-x-auto border-b border-slate-100 shrink-0 shadow-sm z-10 custom-scrollbar">
              {['percakapan', 'membaca', 'mendengarkan'].map((mod) => (
                <button 
                  key={mod}
                  onClick={() => setActiveModule(mod as any)}
                  className={`shrink-0 flex items-center gap-2 px-5 py-3.5 text-sm font-bold transition-all border-b-[3px] capitalize ${
                    activeModule === mod ? 'border-[#007074] text-[#007074] bg-cyan-50/50' : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {mod === 'percakapan' && <MicIcon />}
                  {mod === 'membaca' && <BookIcon />}
                  {mod === 'mendengarkan' && <HeadphoneIcon />}
                  {mod}
                </button>
              ))}
            </div>

            {/* ==================================================== */}
            {/* 1. MODULE: PERCAKAPAN (AI CHAT)                      */}
            {/* ==================================================== */}
            {activeModule === 'percakapan' && (
              <>
                <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-4 lg:space-y-6 bg-slate-50/50">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                      {msg.sender === 'ai' && (
                        <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center text-[#007074] shrink-0 mr-3 mt-1">
                          <RobotIcon />
                        </div>
                      )}
                      <div className={`max-w-[85%] md:max-w-[70%] p-4 rounded-2xl ${
                        msg.sender === 'user' 
                          ? 'bg-[#007074] text-white rounded-tr-sm shadow-md' 
                          : 'bg-white border border-slate-200 text-slate-700 rounded-tl-sm shadow-sm'
                      }`}>
                        <p className="text-sm lg:text-base leading-relaxed font-medium">{msg.text}</p>
                      </div>
                    </div>
                  ))}

                  {isAiTyping && (
                    <div className="flex justify-start">
                      <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center text-[#007074] shrink-0 mr-3 mt-1">
                        <RobotIcon />
                      </div>
                      <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-sm shadow-sm flex gap-1.5 items-center">
                        <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-white p-4 lg:p-6 border-t border-slate-100 flex flex-col items-center justify-center relative shrink-0">
                  <p className={`text-xs font-bold transition-colors absolute top-4 ${isRecording ? 'text-red-500 animate-pulse' : 'text-slate-400'}`}>
                    {isRecording ? "Mendengarkan suara Anda..." : "Tekan mikrofon untuk berbicara."}
                  </p>
                  
                  <div className="mt-8 mb-2 relative">
                    {isRecording && <div className="absolute inset-0 bg-red-400 rounded-full animate-ping opacity-60"></div>}
                    <button 
                      onClick={toggleRecording}
                      disabled={isAiTyping}
                      className={`relative z-10 w-16 h-16 lg:w-20 lg:h-20 rounded-full flex items-center justify-center transition-all shadow-xl active:scale-95 ${
                        isRecording 
                          ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/40' 
                          : 'bg-gradient-to-b from-cyan-400 to-[#007074] text-white shadow-teal-900/30 hover:shadow-teal-900/50 hover:-translate-y-1'
                      } ${isAiTyping ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {isRecording ? (
                        <svg className="w-6 h-6 lg:w-8 lg:h-8" fill="currentColor" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"></rect></svg>
                      ) : (
                        <svg className="w-6 h-6 lg:w-8 lg:h-8" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="22"></line></svg>
                      )}
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* ==================================================== */}
            {/* 2. MODULE: MEMBACA (READING)                         */}
            {/* ==================================================== */}
            {activeModule === 'membaca' && (
              <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-slate-50/50">
                <div className="max-w-2xl mx-auto">
                  <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200 mb-8">
                    <span className="bg-cyan-100 text-[#007074] text-[10px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider mb-4 inline-block">Artikel Pemula</span>
                    <h3 className="text-2xl font-extrabold text-slate-800 mb-4">The Morning Routine</h3>
                    <p className="text-slate-600 leading-relaxed font-medium mb-4 text-sm md:text-base">
                      Every <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="pagi">morning</span>, John wakes up at 6 AM. He drinks a glass of <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="air">water</span> and goes for a short run. After his run, he takes a shower and prepares <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="sarapan">breakfast</span>. 
                    </p>
                    <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base">
                      He usually eats eggs and toast. At 8 AM, he takes the <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="kereta">train</span> to work. He likes his routine because it makes him feel <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="segar/berenergi">energized</span> for the rest of the day.
                    </p>
                  </div>

                  {/* Kuis Membaca */}
                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
                    <h4 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2">
                      <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                      Kuis Pemahaman
                    </h4>
                    <p className="text-sm font-bold text-slate-600 mb-4">What does John do immediately after waking up?</p>
                    <div className="space-y-3">
                      {['He takes a shower.', 'He drinks a glass of water.', 'He eats eggs and toast.'].map((option, idx) => (
                        <button 
                          key={idx}
                          onClick={() => {
                            setReadingAnswer(option);
                            if(idx === 1) setXp(prev => prev + 10);
                          }}
                          className={`w-full text-left px-5 py-3 rounded-xl border-2 font-bold transition-all text-sm ${
                            readingAnswer === option 
                              ? (idx === 1 ? 'border-green-500 bg-green-50 text-green-700' : 'border-red-500 bg-red-50 text-red-700')
                              : 'border-slate-100 hover:border-cyan-300 text-slate-600'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    {readingAnswer && (
                      <p className={`mt-4 text-sm font-bold ${readingAnswer === 'He drinks a glass of water.' ? 'text-green-600' : 'text-red-500'}`}>
                        {readingAnswer === 'He drinks a glass of water.' ? 'Jawaban Benar! (+10 XP)' : 'Jawaban Kurang Tepat. Coba lagi!'}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ==================================================== */}
            {/* 3. MODULE: MENDENGARKAN (LISTENING)                  */}
            {/* ==================================================== */}
            {activeModule === 'mendengarkan' && (
              <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-slate-50/50">
                <div className="max-w-xl mx-auto">
                  
                  {/* Audio Player UI */}
                  <div className="bg-[#003B40] rounded-[2rem] p-6 md:p-8 shadow-xl text-white mb-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500 rounded-full blur-[60px] opacity-20 pointer-events-none"></div>
                    <div className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-6 border border-white/20">
                        <HeadphoneIcon />
                      </div>
                      <h3 className="text-xl font-extrabold mb-1">Announcement at the Station</h3>
                      <p className="text-xs font-medium text-cyan-200 mb-8">Audio Duration: 0:45</p>
                      
                      {/* Play Button & Progress */}
                      <div className="w-full flex items-center gap-4">
                        <button 
                          onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                          className="w-12 h-12 bg-cyan-400 hover:bg-cyan-300 text-[#003B40] rounded-full flex items-center justify-center shrink-0 transition-colors shadow-lg active:scale-95"
                        >
                          {isPlayingAudio ? (
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>
                          ) : (
                            <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                          )}
                        </button>
                        <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden relative">
                          <div className={`absolute top-0 left-0 h-full bg-cyan-400 rounded-full transition-all duration-1000 ${isPlayingAudio ? 'w-[40%]' : 'w-[0%]'}`}></div>
                        </div>
                        <span className="text-xs font-bold text-white/70">0:18</span>
                      </div>
                    </div>
                  </div>

                  {/* Transcript Toggle */}
                  <div className="mb-8">
                    <button 
                      onClick={() => setShowTranscript(!showTranscript)}
                      className="text-sm font-bold text-[#007074] hover:underline flex items-center gap-2 mx-auto"
                    >
                      {showTranscript ? 'Sembunyikan Transkrip' : 'Tampilkan Transkrip'}
                    </button>
                    
                    {showTranscript && (
                      <div className="mt-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                        <p className="text-sm text-slate-600 font-medium leading-relaxed italic">
                          "Attention all passengers. The train arriving at Platform 4 is the 10:15 service to London Kings Cross. Please mind the gap between the train and the platform. Have your tickets ready for inspection."
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Kuis Mendengarkan */}
                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
                    <h4 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2">
                      <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                      Kuis Pendengaran
                    </h4>
                    <p className="text-sm font-bold text-slate-600 mb-4">At which platform is the train arriving?</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {['Platform 2', 'Platform 3', 'Platform 4', 'Platform 5'].map((option, idx) => (
                        <button 
                          key={idx}
                          onClick={() => {
                            setListeningAnswer(option);
                            if(idx === 2) setXp(prev => prev + 15);
                          }}
                          className={`w-full text-center px-4 py-3 rounded-xl border-2 font-bold transition-all text-sm ${
                            listeningAnswer === option 
                              ? (idx === 2 ? 'border-green-500 bg-green-50 text-green-700' : 'border-red-500 bg-red-50 text-red-700')
                              : 'border-slate-100 hover:border-cyan-300 text-slate-600'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    {listeningAnswer && (
                      <p className={`mt-4 text-center text-sm font-bold ${listeningAnswer === 'Platform 4' ? 'text-green-600' : 'text-red-500'}`}>
                        {listeningAnswer === 'Platform 4' ? 'Tepat Sekali! (+15 XP)' : 'Kurang Tepat. Coba dengarkan lagi.'}
                      </p>
                    )}
                  </div>

                </div>
              </div>
            )}

          </main>
        </div>
      </div>
    </div>
  );
};

export default LearningPage;