import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// 1. Siapkan Kamus Bahasa (Dictionary)
const resources = {
  // Kamus Bahasa Indonesia (Default)
  id: {
    translation: {
      "nav_home": "Beranda",
      "nav_learning": "Ruang Belajar",
      "nav_community": "Komunitas",
      "nav_rank": "Peringkat",
      "hero_title": "Terhubung Dengan Dunia Lewat Bahasa.",
      "hero_subtitle": "Dapatkan akses ke instruktur asli, kursus terstruktur, dan bimbingan Tutor AI interaktif kami selama 24/7.",
      "btn_login": "Masuk Sekarang",
      "akun_login": "Siswa Level 12",
      "akun_login2": "Profil Saya",
      "akun_login3": "Pengaturan",
      "akun_login4": "Keluar",
      "link_login": "Masuk",
      "link_login2": "Buat Akun",
      "p_akun": "Akun Tamu",
      "p_akun2": "Belum Masuk",
      "h2p_akun": "Fitur Segera Hadir!",
      "h2p_akun2": "Halaman profil dan pengaturan sedang dalam tahap pengembangan oleh tim Hennesey. Nantikan pembaruan keren kami selanjutnya!",
      "h2p_akun3": "Baik, Mengerti",
      // Hero Section
      "hero_title_1": "Kuasai Berbagai",
      "hero_title_span": "Bahasa",
      "hero_title_2": ", Terhubung dengan Dunia.",
      "hero_desc": "Mulai perjalanan belajar bahasa Anda bersama Platform Hennesey, yang terpercaya dirancang untuk melatih percakapan, tata bahasa, dan pelafalan menjadi jauh lebih mudah.",
      "btn_start_free": "Mulai Belajar Gratis",
      "btn_explore_courses": "Jelajahi Kursus",
      "trusted_global": "Dipercaya oleh pengguna global.",
      "smart_ai_edu": "Edukasi AI Pintar",
      "smart_ai_desc": "Membantu Anda terhubung lancar layaknya penutur asli.",

      // Stats Section
      "stats_title": "Platform terpercaya Anda untuk belajar bahasa.",
      "stats_desc": "Dari pemula hingga mahir, belajarlah membaca, merangkai kalimat, dan memahami budaya dengan panduan AI.",
      "stat_learners": "Pelajar Seluruh Dunia",
      "stat_sessions": "Sesi Aktif Setiap Hari",
      "stat_languages": "Pilihan Bahasa",

      // Features Section
      "features_title": "Layanan Unggulan Kami",
      "features_desc": "Ekosistem pembelajaran terintegrasi yang dirancang khusus untuk mempercepat penguasaan bahasa Anda melalui teknologi dan interaksi sosial.",
      "feat_ai_title": "Tutor AI Cerdas",
      "feat_ai_desc": "Simulasi percakapan dunia nyata dengan umpan balik instan untuk tata bahasa dan pelafalan tanpa rasa canggung.",
      "btn_try_now": "Coba Sekarang",
      "feat_comm_title": "Komunitas Global",
      "feat_comm_desc": "Bergabung dengan forum diskusi interaktif dan praktik langsung bersama partner belajar dari berbagai negara.",
      "btn_explore_comm": "Jelajahi Komunitas",
      "feat_rank_title": "Sistem Peringkat",
      "feat_rank_desc_1": "Pertahankan",
      "feat_rank_desc_2": "harian, kumpulkan Poin Energi, dan bersaing di papan peringkat global untuk memacu motivasi.",
      "btn_see_rank": "Lihat Peringkat",

      // About Us Section
      "about_tag": "Tentang Hennesey",
      "about_title_1": "Membentuk Masa Depan",
      "about_title_span": "Pendidikan Bahasa",
      "about_desc_1": "Hennesey Learning Education (HLE) dibangun untuk kenyamanan pengguna dengan sebuah visi besar: Menghancurkan batasan bahasa melalui perpaduan teknologi",
      "about_desc_2": "dan interaksi manusia. Kami merancang sebuah kampus digital di mana proses belajar tidak lagi membosankan.",
      "btn_join_now": "Bergabung Sekarang",

      // Learning Page UI
      "module_title": "Modul Belajar",
      "mod_conversation": "Percakapan",
      "mod_reading": "Membaca",
      "mod_listening": "Mendengarkan",
      "progress_title": "Progres Anda",
      "streak_daily": "Streak Harian",
      "total_xp": "Total XP",
      
      // Header & Status
      "ai_tutor_header": "Tutor Percakapan AI",
      "reading_header": "Pemahaman Membaca",
      "listening_header": "Latihan Mendengarkan",
      "status_ready": "Terhubung & Siap",
      "mic_listening": "Mendengarkan suara Anda...",
      "mic_idle": "Tekan mikrofon untuk berbicara.",
      
      // Reading Quiz
      "reading_tag": "Artikel Pemula",
      "quiz_reading_title": "Kuis Pemahaman",
      "quiz_reading_correct": "Jawaban Benar! (+10 XP)",
      "quiz_reading_wrong": "Jawaban Kurang Tepat. Coba lagi!",
      
      // Listening Quiz
      "audio_duration": "Durasi Audio",
      "btn_show_transcript": "Tampilkan Transkrip",
      "btn_hide_transcript": "Sembunyikan Transkrip",
      "quiz_listening_title": "Kuis Pendengaran",
      "quiz_listening_correct": "Tepat Sekali! (+15 XP)",
      "quiz_listening_wrong": "Kurang Tepat. Coba dengarkan lagi.",
      
      // Community Page
      "comm_title": "Ruang Diskusi",
      "comm_subtitle": "Terkoneksi dan belajar bersama pelajar global.",
      "btn_new_topic": "Topik Baru",
      "voice_room": "Ruang Suara",
      "btn_join": "Gabung",
      "top_contributors": "Top Kontributor",
      "view_leaderboard": "Lihat Papan Peringkat",
      "promo_title": "Jadwal Mabar Audio!",
      "promo_desc": "Bergabung di sesi diskusi live dengan penutur asli setiap Sabtu pukul 19:00 WIB. Tingkatkan rasa percaya diri Anda sekarang.",
      "btn_remind": "Pasang Pengingat",
      "pinned": "DISEMATKAN",
      "by": "Oleh",
      "replies": "Balasan",
      "views": "Dilihat",
      "no_discussion": "Belum ada diskusi di sini",
      "be_the_first": "Jadilah yang pertama memulai percakapan baru!",
      "modal_new_topic": "Buat Topik Baru",
      "label_title": "Judul Diskusi",
      "placeholder_title": "Apa yang ingin Anda tanyakan atau bagikan?",
      "label_category": "Kategori",
      "placeholder_category": "Pilih kategori diskusi...",
      "label_message": "Pesan Anda",
      "placeholder_message": "Ketik rincian pesan Anda di sini...",
      "btn_cancel": "Batal",
      "btn_submit": "Kirim Topik",
      "btn_upvote": "Dukung",
      "latest_replies": "Balasan Terbaru",
      "placeholder_reply": "Tulis balasan Anda...",
        
        //Rank Page
      "sidebar_title": "HLE Arena Liga",
        "league_suffix": "Liga",
        "silver_title": "Arena Perak Asia",
        "silver_desc": "Langkah pertamamu menuju dominasi global. Finis di 10 besar untuk promosi ke Liga Emas!",
        "gold_title": "HLE Emas Asia",
        "gold_desc": "Medan pertempuran semakin sengit. Tembus 10 besar untuk promosi ke Berlian!",
        "diamond_title": "HLE Berlian Global",
        "diamond_desc": "Puncak pembelajaran internasional. Hanya master sejati yang bertahan di sini.",
        "master_tag": "HLE MASTER",
        "you_tag": "Anda",
        "timer_title": "Musim Arena HLE Berakhir Dalam",
        "days": "Hari",
        "hours": "Jam",
        "view_rules": "Lihat Aturan Arena HLE",
        "degradation_line": "Di Bawah Garis Degradasi",
        "status_secure": "Masuk Arena Terjamin",
        "status_promotion_zone": "Aman di Zona Promosi",
        "status_demotion_risk": "Berisiko Degradasi",
        "status_demotion": "Degradasi",
        "rules_title": "Aturan Liga Arena HLE",
        "rule_1_title": "1. Kumpulkan Poin Energi (XP)",
        "rule_1_desc": "Dapatkan XP dengan menyelesaikan kuis, membaca artikel, atau mengobrol dengan Tutor AI Hennesey.",
        "rule_2_title": "2. Promosi & Degradasi",
        "rule_2_desc": "10 pemain teratas akan dipromosikan ke liga berikutnya. 5 pemain terbawah akan terdegradasi.",
        "rule_3_title": "3. Reset Musiman",
        "rule_3_desc": "Setiap musim berlangsung selama 7 hari. XP kompetisi akan di-reset, tapi total XP akun Anda tetap aman.",
        "btn_understand": "Saya Mengerti"
    }
  },
  // Kamus Bahasa Inggris
  en: {
    translation: {
      "nav_home": "Home",
      "nav_learning": "Learning",
      "nav_community": "Community",
      "nav_rank": "Rank",
      "hero_title": "Connect With The World Through Language.",
      "hero_subtitle": "Get access to native instructors, structured courses, and our interactive AI Tutor guidance 24/7.",
      "btn_login": "Sign In Now",
      "akun_login": "Level 12 Student",
      "akun_login2": "My Profile",
      "akun_login3": "Settings",
      "akun_login4": "LogOut",
      "link_login": "LogIn",
      "link_login2": "Create Account",
      "p_akun": "Guest Account",
      "p_akun2": "Not yet in",
      "h2p_akun": "Features Coming Soon!",
      "h2p_akun2": "The profile and settings pages are currently under development by the Hennesey team. Stay tuned for our next exciting update!",
      "h2p_akun3": "Okay, Got It",
      // Hero Section
      "hero_title_1": "Master Multiple",
      "hero_title_span": "Languages",
      "hero_title_2": ", Connect with the World.",
      "hero_desc": "Start your language learning journey with the Hennesey Platform, trustedly designed to make practicing conversation, grammar, and pronunciation much easier.",
      "btn_start_free": "Start Learning Free",
      "btn_explore_courses": "Explore Courses",
      "trusted_global": "Trusted by global users.",
      "smart_ai_edu": "Smart AI Education",
      "smart_ai_desc": "Helping you connect fluently like a native speaker.",

      // Stats Section
      "stats_title": "Your trusted platform for language learning.",
      "stats_desc": "From beginner to advanced, learn to read, construct sentences, and understand culture with AI guidance.",
      "stat_learners": "Worldwide Learners",
      "stat_sessions": "Active Daily Sessions",
      "stat_languages": "Language Options",

      // Features Section
      "features_title": "Our Excellent Services",
      "features_desc": "An integrated learning ecosystem specially designed to accelerate your language mastery through technology and social interaction.",
      "feat_ai_title": "Smart AI Tutor",
      "feat_ai_desc": "Real-world conversation simulation with instant feedback for grammar and pronunciation without awkwardness.",
      "btn_try_now": "Try It Now",
      "feat_comm_title": "Global Community",
      "feat_comm_desc": "Join interactive discussion forums and practice directly with learning partners from various countries.",
      "btn_explore_comm": "Explore Community",
      "feat_rank_title": "Ranking System",
      "feat_rank_desc_1": "Maintain your daily",
      "feat_rank_desc_2": ", collect Energy Points, and compete on the global leaderboard to boost your motivation.",
      "btn_see_rank": "See Leaderboard",

      // About Us Section
      "about_tag": "About Hennesey",
      "about_title_1": "Shaping the Future of",
      "about_title_span": "Language Education",
      "about_desc_1": "Hennesey Learning Education (HLE) is built for user convenience with a grand vision: Breaking language barriers through a blend of",
      "about_desc_2": "technology and human interaction. We designed a digital campus where the learning process is no longer boring.",
      "btn_join_now": "Join Now",

      // Learning Page UI
      "module_title": "Learning Modules",
      "mod_conversation": "Conversation",
      "mod_reading": "Reading",
      "mod_listening": "Listening",
      "progress_title": "Your Progress",
      "streak_daily": "Daily Streak",
      "total_xp": "Total XP",
      
      // Header & Status
      "ai_tutor_header": "AI Conversation Tutor",
      "reading_header": "Reading Comprehension",
      "listening_header": "Listening Practice",
      "status_ready": "Connected & Ready",
      "mic_listening": "Listening to your voice...",
      "mic_idle": "Press the microphone to speak.",
      
      // Reading Quiz
      "reading_tag": "Beginner Article",
      "quiz_reading_title": "Comprehension Quiz",
      "quiz_reading_correct": "Correct Answer! (+10 XP)",
      "quiz_reading_wrong": "Incorrect Answer. Try again!",
      
      // Listening Quiz
      "audio_duration": "Audio Duration",
      "btn_show_transcript": "Show Transcript",
      "btn_hide_transcript": "Hide Transcript",
      "quiz_listening_title": "Listening Quiz",
      "quiz_listening_correct": "Spot On! (+15 XP)",
      "quiz_listening_wrong": "Incorrect. Try listening again.",

      // Community Page
      "comm_title": "Discussion Room",
      "comm_subtitle": "Connect and learn with global students.",
      "btn_new_topic": "New Topic",
      "voice_room": "Voice Rooms",
      "btn_join": "Join",
      "top_contributors": "Top Contributors",
      "view_leaderboard": "View Leaderboard",
      "promo_title": "Live Audio Schedule!",
      "promo_desc": "Join live discussion sessions with native speakers every Saturday at 19:00 WIB. Boost your confidence now.",
      "btn_remind": "Set Reminder",
      "pinned": "PINNED",
      "by": "By",
      "replies": "Replies",
      "views": "Views",
      "no_discussion": "No discussions here yet",
      "be_the_first": "Be the first to start a new conversation!",
      "modal_new_topic": "Create New Topic",
      "label_title": "Discussion Title",
      "placeholder_title": "What would you like to ask or share?",
      "label_category": "Category",
      "placeholder_category": "Select discussion category...",
      "label_message": "Your Message",
      "placeholder_message": "Type your message details here...",
      "btn_cancel": "Cancel",
      "btn_submit": "Submit Topic",
      "btn_upvote": "Upvote",
      "latest_replies": "Latest Replies",
      "placeholder_reply": "Write your reply...",

        //Rank Page
        "sidebar_title": "HLE League Arena",
        "league_suffix": "League",
        "silver_title": "Asia Silver Arena",
        "silver_desc": "Your first step to global dominance. Finish in top 10 for Gold League promotion!",
        "gold_title": "Asia Gold HLE",
        "gold_desc": "The battleground intensifies. Break into top 10 for Diamond promotion!",
        "diamond_title": "Global Diamond HLE",
        "diamond_desc": "The peak of international learning. Only true masters survive here.",
        "master_tag": "HLE MASTER",
        "you_tag": "You",
        "timer_title": "Current HLE Arena Season Ends In",
        "days": "Days",
        "hours": "Hours",
        "view_rules": "View HLE League Rules",
        "degradation_line": "Below the Degradation Line",
        "status_secure": "Arena Entry Secured",
        "status_promotion_zone": "Safe in Promotion Zone",
        "status_demotion_risk": "At Risk of Degradation",
        "status_demotion": "Degradation",
        "rules_title": "HLE Arena Rules",
        "rule_1_title": "1. Gather Energy Points (XP)",
        "rule_1_desc": "Earn XP by completing quizzes, reading articles, or chatting with the Hennesey AI Tutor.",
        "rule_2_title": "2. Promotion & Demotion",
        "rule_2_desc": "The top 10 players will be promoted to the next league. The bottom 5 players will be demoted.",
        "rule_3_title": "3. Seasonal Reset",
        "rule_3_desc": "Each season lasts for 7 days. Competitive XP is reset, but your total account XP remains safe.",
        "btn_understand": "I Understand"
    }
  }
};

// 2. Inisialisasi i18next
i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // Bahasa bawaan saat website pertama kali dibuka
    fallbackLng: "en",
    interpolation: {
      escapeValue: false // React sudah aman dari XSS
    }
  });

export default i18n;