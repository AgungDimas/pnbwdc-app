import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next'; // LOGIKA BARU: Import Hook

declare global {
  interface Window {
    SpeechRecognition: unknown;
    webkitSpeechRecognition: unknown;
  }
}

// --- KOMPONEN IKON SVG ---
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

// --- DATA MEMBACA (READING) ---
const readingArticles = [
  {
    title: "The Morning Routine",
    tag: "Beginner Article",
    content: (
      <>
        <p className="text-slate-600 leading-relaxed font-medium mb-4 text-sm md:text-base">
          Every <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="pagi">morning</span>, John wakes up at 6 AM. He drinks a glass of <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="air">water</span> and goes for a short run. After his run, he takes a shower and prepares <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="sarapan">breakfast</span>. 
        </p>
        <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base">
          He usually eats eggs and toast. At 8 AM, he takes the <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="kereta">train</span> to work. He likes his routine because it makes him feel <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="segar/berenergi">energized</span> for the rest of the day.
        </p>
      </>
    ),
    question: "What does John do immediately after waking up?",
    options: ['He takes a shower.', 'He drinks a glass of water.', 'He eats eggs and toast.'],
    correctAnswerIndex: 1,
  },
  {
    title: "A Trip to the Beach",
    tag: "Intermediate Article",
    content: (
      <>
        <p className="text-slate-600 leading-relaxed font-medium mb-4 text-sm md:text-base">
          Last <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="akhir pekan">weekend</span>, Maria and her friends went to the <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="pantai">beach</span>. The <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="cuaca">weather</span> was perfect, sunny with a gentle breeze. They brought a picnic basket full of <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="makanan lezat">delicious food</span>.
        </p>
        <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base">
          They spent the whole day <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="berenang">swimming</span> in the ocean and building sandcastles. In the evening, they watched the <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="matahari terbenam">sunset</span> before heading back home.
        </p>
      </>
    ),
    question: "What did Maria and her friends do in the evening?",
    options: ['They swam in the ocean.', 'They ate their picnic food.', 'They watched the sunset.'],
    correctAnswerIndex: 2,
  },
  {
    title: "My Favorite Hobby",
    tag: "Beginner Article",
    content: (
      <>
        <p className="text-slate-600 leading-relaxed font-medium mb-4 text-sm md:text-base">
          My name is David, and my favorite <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="hobi">hobby</span> is <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="fotografi">photography</span>. I like taking pictures of <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="alam">nature</span>, especially birds and flowers.
        </p>
        <p className="text-slate-600 leading-relaxed font-medium text-sm md:text-base">
          I got my first <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="kamera">camera</span> when I was ten years old. Now, I try to go to the <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="taman">park</span> every Sunday to practice taking photos. It helps me to relax and <span className="font-bold text-[#007074] cursor-pointer hover:underline" title="menikmati">enjoy</span> the outdoors.
        </p>
      </>
    ),
    question: "When does David usually go to the park to practice photography?",
    options: ['Every Saturday', 'Every Sunday', 'Every evening'],
    correctAnswerIndex: 1,
  }
];

// --- DATA MENDENGARKAN (LISTENING) ---
const listeningExercises = [
  {
    title: "Announcement at the Station",
    duration: "0:45",
    transcript: "Attention all passengers. The train arriving at Platform 4 is the 10:15 service to London Kings Cross. Please mind the gap between the train and the platform. Have your tickets ready for inspection.",
    question: "At which platform is the train arriving?",
    options: ['Platform 2', 'Platform 3', 'Platform 4', 'Platform 5'],
    correctAnswerIndex: 2,
  },
  {
    title: "Weather Forecast",
    duration: "0:30",
    transcript: "Good morning! Here is the weather forecast for today. Expect a sunny morning with a high of 25 degrees. However, there is a chance of thunderstorms in the late afternoon, so don't forget to bring an umbrella.",
    question: "What should people bring for the late afternoon?",
    options: ['A jacket', 'An umbrella', 'Sunglasses', 'A hat'],
    correctAnswerIndex: 1,
  },
  {
    title: "Restaurant Order",
    duration: "0:50",
    transcript: "Hi, are you ready to order? Yes, I'd like the grilled salmon with a side salad, please. And for my drink, I'll have an iced tea. Would you like any dessert with that? Not today, thank you.",
    question: "What did the customer order to drink?",
    options: ['Water', 'Hot tea', 'Iced tea', 'Coffee'],
    correctAnswerIndex: 2,
  }
];


const SpeechRecognition = (window.SpeechRecognition || window.webkitSpeechRecognition) as any;

const LearningPage: React.FC = () => {
  const { t, i18n } = useTranslation(); // LOGIKA BARU: Inisialisasi terjemahan
  
  // State Utama
  const [xp, setXp] = useState(1250);
  const [streak] = useState(14);
  const [activeModule, setActiveModule] = useState<'percakapan' | 'membaca' | 'mendengarkan'>('percakapan');

  // State Percakapan
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: i18n.language === 'id' ? "Halo! Saya Henny, Tutor AI Hennesey. Ketuk mikrofon dan tanyakan kosakata padaku!" : "Hello! I am Henny, your AI Tutor. Tap the mic and ask me for Indonesian vocabulary!" }
  ]);
  const [isAiTyping, setIsAiTyping] = useState(false);

  // Perbarui pesan selamat datang jika bahasa berubah
  useEffect(() => {
    setMessages([{ id: 1, sender: 'ai', text: i18n.language === 'id' ? "Halo! Saya Henny, Tutor AI Hennesey. Ketuk mikrofon dan tanyakan kosakata padaku!" : "Hello! I am Henny, your AI Tutor. Tap the mic and ask me for Indonesian vocabulary!" }]);
  }, [i18n.language]);

  // State Membaca & Mendengarkan (Interaktif)
  const [currentReadingIndex, setCurrentReadingIndex] = useState(0);
  const [readingAnswer, setReadingAnswer] = useState<number | null>(null);
  
  const [currentListeningIndex, setCurrentListeningIndex] = useState(0);
  const [listeningAnswer, setListeningAnswer] = useState<number | null>(null);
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

  // --- LOGIKA RESPON AI (DENGAN KEYWORDS DARI USER) ---
  const handleUserSpeak = (text: string) => {
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text }]);
    setXp(prev => prev + 50);
    setIsAiTyping(true);

    setTimeout(() => {
      setIsAiTyping(false);
      const lowerText = text.toLowerCase().trim();
      let aiResponse = "";

      if (i18n.language === 'id') {
        // ==========================================
        // MODE ID: Pengguna berbahasa Indonesia, mencari kata Inggris
        // ==========================================
        if (lowerText.includes("halo")) {
          aiResponse = "Halo! Saya Tutor AI Henny. Kosakata bahasa Inggris apa yang ingin kamu pelajari hari ini?";
        } else if (lowerText.includes("nama")) {
          aiResponse = "Bahasa Inggris dari 'nama' adalah 'Name'. Contoh kalimat: My name is Dimas.";
        } else if (lowerText.includes("belajar")) {
          aiResponse = "Bahasa Inggris dari 'belajar' adalah 'Study' atau 'Learn'. Coba ucapkan: I want to study.";
        } else if (lowerText.includes("makan")) {
          aiResponse = "Bahasa Inggris untuk 'makan' adalah 'Eat', dan makanan adalah 'Food'.";
        } else if (lowerText.includes("musik")) {
          aiResponse = "Bahasa Inggrisnya 'musik' adalah 'Music'. Pelafalannya mirip, hanya berbeda penulisan!";
        } else if (lowerText.includes("liburan")) {
          aiResponse = "Liburan dalam bahasa Inggris bisa disebut 'Holiday' atau 'Vacation'.";
        } else if (lowerText.includes("senang")) {
          aiResponse = "Bahasa Inggris dari 'senang' adalah 'Happy'. Contoh: I am happy today!";
        } else if (lowerText.includes("sedih")) {
          aiResponse = "Bahasa Inggris dari 'sedih' adalah 'Sad'. Jangan sedih, mari terus belajar!";
        } else if (lowerText.includes("sekolah")) {
          aiResponse = "'Sekolah' dalam bahasa Inggris adalah 'School'. Coba ucapkan: S-k-u-l.";
        } else if (lowerText.includes("kerja")) {
          aiResponse = "Bahasa Inggrisnya 'kerja' adalah 'Work'. Contoh: I go to work.";
        } else if (lowerText.includes("keluarga")) {
          aiResponse = "Bahasa Inggris dari 'keluarga' adalah 'Family'. Contoh: I love my family.";
        } else if (lowerText.includes("waktu")) {
          aiResponse = "Bahasa Inggris dari 'waktu' adalah 'Time'. Contoh: What time is it?";
        } else if (lowerText.includes("hari")) {
          aiResponse = "Bahasa Inggris dari 'hari' adalah 'Day'. Contoh: Have a good day!";
        } else if (lowerText.includes("cuaca")) {
          aiResponse = "Bahasa Inggris dari 'cuaca' adalah 'Weather'. Contoh: The weather is nice.";
        } else if (lowerText.includes("warna")) {
          aiResponse = "Bahasa Inggris dari 'warna' adalah 'Color'. Contoh: My favorite color is blue.";
        } else if (lowerText.includes("hewan") || lowerText.includes("binatang")) {
          aiResponse = "Bahasa Inggris dari 'hewan' adalah 'Animal'. Kucing adalah 'Cat' dan anjing adalah 'Dog'.";
        } else if (lowerText.includes("tidur")) {
          aiResponse = "Bahasa Inggris dari 'tidur' adalah 'Sleep'. Contoh: I want to sleep.";
        } else if (lowerText.includes("buku")) {
          aiResponse = "Bahasa Inggris dari 'buku' adalah 'Book'. Contoh: I am reading a book.";
        } else if (lowerText.includes("air")) {
          aiResponse = "Bahasa Inggris dari 'air' adalah 'Water'. Contoh: I drink water.";
        } else if (lowerText.includes("jalan")) {
          aiResponse = "Bahasa Inggris dari 'jalan' adalah 'Walk' (berjalan) atau 'Street' (nama jalan).";
        } else {
          aiResponse = "Maaf, aku belum menangkap kata tersebut. Coba tanyakan kata dasar seperti 'makan', 'keluarga', 'cuaca', atau 'hewan'.";
        }
      } else {
        // ==========================================
        // MODE EN: Pengguna berbahasa Inggris, mencari kata Indonesia
        // ==========================================
        if (lowerText.includes("hello") || lowerText.includes("hi")) {
          aiResponse = "Hello! I am Henny, your AI Tutor. What Indonesian vocabulary would you like to learn today?";
        } else if (lowerText.includes("name")) {
          aiResponse = "The Indonesian word for 'name' is 'Nama'. Example: Nama saya Dimas.";
        } else if (lowerText.includes("study")) {
          aiResponse = "The Indonesian word for 'study' is 'Belajar'. Try saying: Saya ingin belajar.";
        } else if (lowerText.includes("food")) {
          aiResponse = "The Indonesian word for 'food' is 'Makanan', and to eat is 'Makan'.";
        } else if (lowerText.includes("music")) {
          aiResponse = "The Indonesian word for 'music' is 'Musik'. It sounds very similar!";
        } else if (lowerText.includes("travel")) {
          aiResponse = "To travel or go on a holiday in Indonesian is 'Liburan'.";
        } else if (lowerText.includes("happy")) {
          aiResponse = "The Indonesian word for 'happy' is 'Senang'. Example: Saya merasa senang!";
        } else if (lowerText.includes("sad")) {
          aiResponse = "The Indonesian word for 'sad' is 'Sedih'. Don't be sad, let's keep learning!";
        } else if (lowerText.includes("school")) {
          aiResponse = "The Indonesian word for 'school' is 'Sekolah'. Try saying: Se-ko-lah.";
        } else if (lowerText.includes("work")) {
          aiResponse = "The Indonesian word for 'work' is 'Kerja'. Example: Saya pergi kerja.";
        } else if (lowerText.includes("family")) {
          aiResponse = "The Indonesian word for 'family' is 'Keluarga'. Example: Saya sayang keluarga saya.";
        } else if (lowerText.includes("time")) {
          aiResponse = "The Indonesian word for 'time' is 'Waktu'. Example: Jam berapa sekarang? (What time is it?)";
        } else if (lowerText.includes("day")) {
          aiResponse = "The Indonesian word for 'day' is 'Hari'. Example: Semoga harimu menyenangkan! (Have a good day!)";
        } else if (lowerText.includes("weather")) {
          aiResponse = "The Indonesian word for 'weather' is 'Cuaca'. Example: Cuacanya cerah. (The weather is clear.)";
        } else if (lowerText.includes("color")) {
          aiResponse = "The Indonesian word for 'color' is 'Warna'. Example: Warna kesukaan saya biru. (My favorite color is blue.)";
        } else if (lowerText.includes("animal")) {
          aiResponse = "The Indonesian word for 'animal' is 'Hewan' or 'Binatang'. Cat is 'Kucing' and dog is 'Anjing'.";
        } else if (lowerText.includes("sleep")) {
          aiResponse = "The Indonesian word for 'sleep' is 'Tidur'. Example: Saya ingin tidur. (I want to sleep.)";
        } else if (lowerText.includes("book")) {
          aiResponse = "The Indonesian word for 'book' is 'Buku'. Example: Saya membaca buku. (I read a book.)";
        } else if (lowerText.includes("water")) {
          aiResponse = "The Indonesian word for 'water' is 'Air'. Example: Saya minum air. (I drink water.)";
        } else if (lowerText.includes("walk")) {
          aiResponse = "The Indonesian word for 'walk' is 'Jalan'. Example: Saya jalan kaki. (I am walking.)";
        } else {
          aiResponse = "Sorry, I didn't quite catch that. Try asking for basic words like 'study', 'family', 'weather', or 'sleep'.";
        }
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

  return (
    <div className="bg-[#F8FAFC] min-h-screen pt-24 pb-24 lg:pb-12 font-sans selection:bg-cyan-200 selection:text-cyan-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* =========================================
              SIDEBAR DESKTOP ICON & PROGRESS
              ========================================= */}
          <aside className="hidden lg:block lg:col-span-1">
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 sticky top-28">
              <h3 className="font-extrabold text-slate-800 text-lg mb-4">{t('module_title')}</h3>
              
              <nav className="flex flex-col gap-2">
                <button 
                  onClick={() => setActiveModule('percakapan')}
                  className={`flex items-center gap-3 px-4 py-3.5 font-bold rounded-xl transition-all text-left border ${
                    activeModule === 'percakapan' ? 'bg-cyan-50 text-[#007074] border-cyan-100 shadow-sm' : 'text-slate-500 hover:bg-slate-50 border-transparent'
                  }`}
                >
                  <MicIcon /> {t('mod_conversation')}
                </button>
                <button 
                  onClick={() => setActiveModule('membaca')}
                  className={`flex items-center gap-3 px-4 py-3.5 font-bold rounded-xl transition-all text-left border ${
                    activeModule === 'membaca' ? 'bg-cyan-50 text-[#007074] border-cyan-100 shadow-sm' : 'text-slate-500 hover:bg-slate-50 border-transparent'
                  }`}
                >
                  <BookIcon /> {t('mod_reading')}
                </button>
                <button 
                  onClick={() => setActiveModule('mendengarkan')}
                  className={`flex items-center gap-3 px-4 py-3.5 font-bold rounded-xl transition-all text-left border ${
                    activeModule === 'mendengarkan' ? 'bg-cyan-50 text-[#007074] border-cyan-100 shadow-sm' : 'text-slate-500 hover:bg-slate-50 border-transparent'
                  }`}
                >
                  <HeadphoneIcon /> {t('mod_listening')} 
                </button>
              </nav>

              <div className="mt-8 pt-6 border-t border-slate-100">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">{t('progress_title')}</h4>
                
                <div className="bg-gradient-to-r from-orange-400 to-rose-500 rounded-xl p-4 text-white shadow-md shadow-orange-500/20 flex items-center justify-between mb-3">
                  <span className="font-bold text-sm flex items-center gap-2"><FireIcon /> {t('streak_daily')}</span>
                  <span className="font-extrabold text-xl">{streak}</span>
                </div>
                
                <div className="bg-gradient-to-r from-cyan-400 to-[#007074] rounded-xl p-4 text-white shadow-md shadow-teal-500/20 flex items-center justify-between">
                  <span className="font-bold text-sm flex items-center gap-2"><LightningIcon /> {t('total_xp')}</span>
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
                    {activeModule === 'percakapan' && t('ai_tutor_header')}
                    {activeModule === 'membaca' && t('reading_header')}
                    {activeModule === 'mendengarkan' && t('listening_header')}
                  </h2>
                  <p className="text-xs font-bold text-slate-400 mt-0.5">
                    {activeModule === 'percakapan' && <span className="text-emerald-500 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span> {t('status_ready')}</span>}
                    {activeModule === 'membaca' && `Article: ${readingArticles[currentReadingIndex].title}`}
                    {activeModule === 'mendengarkan' && `Audio: ${listeningExercises[currentListeningIndex].title}`}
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
                  className={`shrink-0 flex items-center gap-2 px-5 py-3.5 text-sm font-bold transition-all border-b-[3px] ${
                    activeModule === mod ? 'border-[#007074] text-[#007074] bg-cyan-50/50' : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {mod === 'percakapan' && <MicIcon />}
                  {mod === 'membaca' && <BookIcon />}
                  {mod === 'mendengarkan' && <HeadphoneIcon />}
                  {mod === 'percakapan' ? t('mod_conversation') : (mod === 'membaca' ? t('mod_reading') : t('mod_listening'))}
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
                    {isRecording ? t('mic_listening') : t('mic_idle')}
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
                    <span className="bg-cyan-100 text-[#007074] text-[10px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider mb-4 inline-block">{readingArticles[currentReadingIndex].tag}</span>
                    <h3 className="text-2xl font-extrabold text-slate-800 mb-4">{readingArticles[currentReadingIndex].title}</h3>
                    {readingArticles[currentReadingIndex].content}
                  </div>

                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
                    <h4 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2">
                      <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                      {t('quiz_reading_title')}
                    </h4>
                    <p className="text-sm font-bold text-slate-600 mb-4">{readingArticles[currentReadingIndex].question}</p>
                    <div className="space-y-3">
                      {readingArticles[currentReadingIndex].options.map((option, idx) => (
                        <button 
                          key={idx}
                          onClick={() => {
                            if (readingAnswer === null) {
                              setReadingAnswer(idx);
                              if(idx === readingArticles[currentReadingIndex].correctAnswerIndex) setXp(prev => prev + 10);
                            }
                          }}
                          className={`w-full text-left px-5 py-3 rounded-xl border-2 font-bold transition-all text-sm ${
                            readingAnswer !== null
                              ? (idx === readingArticles[currentReadingIndex].correctAnswerIndex 
                                  ? 'border-green-500 bg-green-50 text-green-700' 
                                  : (readingAnswer === idx ? 'border-red-500 bg-red-50 text-red-700' : 'border-slate-100 text-slate-400'))
                              : 'border-slate-100 hover:border-cyan-300 text-slate-600'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    {readingAnswer !== null && (
                      <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className={`text-sm font-bold ${readingAnswer === readingArticles[currentReadingIndex].correctAnswerIndex ? 'text-green-600' : 'text-red-500'}`}>
                          {readingAnswer === readingArticles[currentReadingIndex].correctAnswerIndex ? t('quiz_reading_correct') : t('quiz_reading_wrong')}
                        </p>
                        <button 
                          onClick={() => {
                            setReadingAnswer(null);
                            setCurrentReadingIndex((prev) => (prev + 1) % readingArticles.length);
                            const container = scrollContainerRef.current;
                            if(container) container.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="px-6 py-2 bg-[#007074] hover:bg-teal-700 text-white font-bold rounded-lg text-sm transition-colors shadow-sm w-full sm:w-auto"
                        >
                          {currentReadingIndex === readingArticles.length - 1 ? 'Ulangi' : 'Selanjutnya'}
                        </button>
                      </div>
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
                  
                  <div className="bg-[#003B40] rounded-[2rem] p-6 md:p-8 shadow-xl text-white mb-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500 rounded-full blur-[60px] opacity-20 pointer-events-none"></div>
                    <div className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-6 border border-white/20">
                        <HeadphoneIcon />
                      </div>
                      <h3 className="text-xl font-extrabold mb-1">{listeningExercises[currentListeningIndex].title}</h3>
                      <p className="text-xs font-medium text-cyan-200 mb-8">{t('audio_duration')}: {listeningExercises[currentListeningIndex].duration}</p>
                      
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
                        <span className="text-xs font-bold text-white/70">
                          {isPlayingAudio ? "0:18" : "0:00"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-8">
                    <button 
                      onClick={() => setShowTranscript(!showTranscript)}
                      className="text-sm font-bold text-[#007074] hover:underline flex items-center gap-2 mx-auto"
                    >
                      {showTranscript ? t('btn_hide_transcript') : t('btn_show_transcript')}
                    </button>
                    
                    {showTranscript && (
                      <div className="mt-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                        <p className="text-sm text-slate-600 font-medium leading-relaxed italic">
                          "{listeningExercises[currentListeningIndex].transcript}"
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
                    <h4 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2">
                      <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                      {t('quiz_listening_title')}
                    </h4>
                    <p className="text-sm font-bold text-slate-600 mb-4">{listeningExercises[currentListeningIndex].question}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {listeningExercises[currentListeningIndex].options.map((option, idx) => (
                        <button 
                          key={idx}
                          onClick={() => {
                            if (listeningAnswer === null) {
                              setListeningAnswer(idx);
                              if(idx === listeningExercises[currentListeningIndex].correctAnswerIndex) setXp(prev => prev + 15);
                            }
                          }}
                          className={`w-full text-center px-4 py-3 rounded-xl border-2 font-bold transition-all text-sm ${
                            listeningAnswer !== null 
                              ? (idx === listeningExercises[currentListeningIndex].correctAnswerIndex 
                                  ? 'border-green-500 bg-green-50 text-green-700' 
                                  : (listeningAnswer === idx ? 'border-red-500 bg-red-50 text-red-700' : 'border-slate-100 text-slate-400'))
                              : 'border-slate-100 hover:border-cyan-300 text-slate-600'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    {listeningAnswer !== null && (
                      <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <p className={`text-center text-sm font-bold ${listeningAnswer === listeningExercises[currentListeningIndex].correctAnswerIndex ? 'text-green-600' : 'text-red-500'}`}>
                          {listeningAnswer === listeningExercises[currentListeningIndex].correctAnswerIndex ? t('quiz_listening_correct') : t('quiz_listening_wrong')}
                        </p>
                        <button 
                          onClick={() => {
                            setListeningAnswer(null);
                            setCurrentListeningIndex((prev) => (prev + 1) % listeningExercises.length);
                            setShowTranscript(false);
                            setIsPlayingAudio(false);
                            const container = scrollContainerRef.current;
                            if(container) container.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="px-6 py-2 bg-[#007074] hover:bg-teal-700 text-white font-bold rounded-lg text-sm transition-colors shadow-sm w-full sm:w-auto"
                        >
                          {currentListeningIndex === listeningExercises.length - 1 ? 'Ulangi' : 'Selanjutnya'}
                        </button>
                      </div>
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