import type { CourseItem, CEFRLevel } from '../types/hle';

export const courseCategories = [
  { id: 'all', labelId: 'Semua', labelEn: 'All' },
  { id: 'Populer', labelId: 'Populer', labelEn: 'Popular' },
  { id: 'Rilis Baru', labelId: 'Rilis Baru', labelEn: 'New Releases' },
  { id: 'Bisnis & Karir', labelId: 'Bisnis & Karir', labelEn: 'Business & Career' },
  { id: 'Travel & Budaya', labelId: 'Travel & Budaya', labelEn: 'Travel & Culture' },
  { id: 'Fokus Tata Bahasa', labelId: 'Fokus Tata Bahasa', labelEn: 'Grammar Focus' },
];

export const coursesCatalog: CourseItem[] = [
  {
    id: 1,
    titleId: 'Percakapan Bahasa Inggris Sehari-hari (Pemula)',
    titleEn: 'Everyday English Conversation (Beginner)',
    instructor: 'Budi Santoso, M.Pd.',
    rating: 4.8,
    reviewsCount: '10.4k',
    price: 'Rp 149.000',
    priceNumeric: 149000,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
    badgeId: 'Terlaris',
    badgeEn: 'Bestseller',
    badgeColor: 'bg-cyan-100 text-cyan-800',
    category: 'Populer',
    level: 'beginner',
    language: 'English',
    duration: '6 Minggu',
    lessonsCount: 24,
    descriptionId:
      'Kuasai dasar-dasar percakapan bahasa Inggris untuk situasi sehari-hari. Mulai dari perkenalan, berbelanja, hingga menanyakan arah jalan tanpa takut salah grammar.',
    descriptionEn:
      'Master essential everyday English conversation for introductions, shopping, and asking for directions without fear of grammar mistakes.',
    syllabus: [
      { week: '01', topicId: 'Perkenalan & Small Talk Natural', topicEn: 'Natural Introductions & Small Talk' },
      { week: '02', topicId: 'Memesan Makanan & Transaksi Toko', topicEn: 'Ordering Food & Shopping Dialogues' },
      { week: '03', topicId: 'Menanyakan Arah & Transportasi', topicEn: 'Asking Directions & Public Transit' },
    ],
  },
  {
    id: 2,
    titleId: 'Bahasa Jepang Bisnis Lanjutan (N2/N3)',
    titleEn: 'Advanced Business Japanese (N2/N3)',
    instructor: 'Kenji Tanaka',
    rating: 5.0,
    reviewsCount: '3.1k',
    price: 'Rp 299.000',
    priceNumeric: 299000,
    image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=600&q=80',
    badgeId: 'Top Rating',
    badgeEn: 'Top Rated',
    badgeColor: 'bg-amber-100 text-amber-800',
    category: 'Bisnis & Karir',
    level: 'advanced',
    language: 'Japanese',
    duration: '8 Minggu',
    lessonsCount: 32,
    descriptionId:
      'Tingkatkan profesionalisme Anda dalam lingkungan kerja Jepang. Pelajari keigo (bahasa sopan), etika email bisnis, dan presentasi efektif dalam bahasa Jepang.',
    descriptionEn:
      'Elevate your workplace communication in Japan by mastering Keigo (honorifics), business email etiquette, and persuasive presentations.',
    syllabus: [
      { week: '01', topicId: 'Sonkeigo & Kenjougo di Kantor', topicEn: 'Workplace Sonkeigo & Kenjougo' },
      { week: '02', topicId: 'Menulis Email Bisnis Profesional', topicEn: 'Formal Japanese Email Writing' },
      { week: '03', topicId: 'Simulasi Rapat & Negosiasi Klien', topicEn: 'Client Meetings & Negotiation Drills' },
    ],
  },
  {
    id: 3,
    titleId: 'Persiapan Liburan ke Korea Selatan',
    titleEn: 'South Korea Travel Survival Kit',
    instructor: 'Nadia Kim',
    rating: 4.7,
    reviewsCount: '18k',
    price: 'Gratis',
    priceNumeric: 0,
    image: 'https://images.unsplash.com/photo-1539037116277-4db20202d03e?auto=format&fit=crop&w=600&q=80',
    badgeId: 'Gratis',
    badgeEn: 'Free',
    badgeColor: 'bg-orange-100 text-orange-800',
    category: 'Travel & Budaya',
    level: 'beginner',
    language: 'Korean',
    duration: '3 Minggu',
    lessonsCount: 12,
    descriptionId:
      'Modul kilat untuk Anda yang berencana liburan ke Korea! Pelajari cara memesan makanan, menawar barang di Myeongdong, dan membaca papan petunjuk subway.',
    descriptionEn:
      'Fast-track survival Korean for travelers! Order authentic street food, shop in Myeongdong, and navigate Seoul subway stations effortlessly.',
    syllabus: [
      { week: '01', topicId: 'Membaca Hangul Dasar dalam 3 Jam', topicEn: 'Read Basic Hangul in 3 Hours' },
      { week: '02', topicId: 'Kuliner & Belanja di Pasar Lokal', topicEn: 'Dining & Local Market Shopping' },
      { week: '03', topicId: 'Navigasi Subway & Check-In Hotel', topicEn: 'Subway Navigation & Hotel Check-In' },
    ],
  },
  {
    id: 4,
    titleId: 'Masterclass IELTS (Target Skor 7.5+)',
    titleEn: 'IELTS Masterclass (Target Band 7.5+)',
    instructor: 'Dr. Sarah Jenkins',
    rating: 4.9,
    reviewsCount: '6.2k',
    price: 'Rp 350.000',
    priceNumeric: 350000,
    image: 'https://images.unsplash.com/photo-1527866959252-deab85ef7d1b?auto=format&fit=crop&w=600&q=80',
    badgeId: 'Populer',
    badgeEn: 'Popular',
    badgeColor: 'bg-emerald-100 text-emerald-800',
    category: 'Bisnis & Karir',
    level: 'advanced',
    language: 'English',
    duration: '10 Minggu',
    lessonsCount: 40,
    descriptionId:
      'Persiapkan diri menembus beasiswa universitas luar negeri! Bedah strategi rahasia Writing Task 2 dan Speaking Part 3 bersama penguji berpengalaman.',
    descriptionEn:
      'Prepare for global university scholarships with proven frameworks for IELTS Writing Task 2 and spontaneous Speaking Part 3.',
    syllabus: [
      { week: '01', topicId: 'Struktur Esai Kohesif Band 8.0', topicEn: 'Band 8.0 Cohesive Essay Structure' },
      { week: '02', topicId: 'Speaking Fluency & Lexical Resource', topicEn: 'Speaking Fluency & Lexical Upgrades' },
      { week: '03', topicId: 'Simulasi Listening & Reading Berwaktu', topicEn: 'Timed Academic Reading & Listening' },
    ],
  },
  {
    id: 5,
    titleId: 'Bahasa Mandarin Dasar untuk Perdagangan',
    titleEn: 'Mandarin Essentials for Global Trade',
    instructor: 'Li Wei',
    rating: 4.9,
    reviewsCount: '16.7k',
    price: 'Rp 199.000',
    priceNumeric: 199000,
    image: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=600&q=80',
    badgeId: 'Tren',
    badgeEn: 'Trending',
    badgeColor: 'bg-rose-100 text-rose-800',
    category: 'Populer',
    level: 'intermediate',
    language: 'Mandarin',
    duration: '6 Minggu',
    lessonsCount: 20,
    descriptionId:
      'Fokus pada kosakata dan frasa esensial untuk berbisnis serta bernegosiasi harga dengan pemasok di Tiongkok. Ideal untuk eksportir dan entrepreneur.',
    descriptionEn:
      'Focused Mandarin vocabulary and negotiation phrases for entrepreneurs communicating directly with manufacturers and trade partners.',
    syllabus: [
      { week: '01', topicId: 'Nada Mandarin & Angka Bisnis', topicEn: 'Mandarin Tones & Pricing Numbers' },
      { week: '02', topicId: 'Negosiasi MOQ & Pengiriman', topicEn: 'Negotiating MOQ & Shipping Terms' },
      { week: '03', topicId: 'Etika Membangun Relasi (Guanxi)', topicEn: 'Business Rapport & Guanxi Culture' },
    ],
  },
  {
    id: 6,
    titleId: 'Kuasai 16 Tenses Inggris Tanpa Menghafal',
    titleEn: 'Master 16 English Tenses Visually',
    instructor: 'Clara Wijaya, M.A.',
    rating: 4.8,
    reviewsCount: '9.5k',
    price: 'Gratis',
    priceNumeric: 0,
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80',
    badgeId: 'Gratis',
    badgeEn: 'Free',
    badgeColor: 'bg-orange-100 text-orange-800',
    category: 'Fokus Tata Bahasa',
    level: 'intermediate',
    language: 'English',
    duration: '4 Minggu',
    lessonsCount: 16,
    descriptionId:
      'Pahami logika garis waktu di balik seluruh tenses bahasa Inggris secara visual sehingga Anda otomatis memilih bentuk kata kerja yang tepat.',
    descriptionEn:
      'Understand the visual timeline logic behind all English tenses so you naturally pick the right verb form while speaking.',
    syllabus: [
      { week: '01', topicId: 'Peta Garis Waktu Present vs Past', topicEn: 'Timeline Mapping: Present vs Past' },
      { week: '02', topicId: 'Rahasia Present Perfect & Continuous', topicEn: 'Unlocking Perfect & Continuous Aspects' },
      { week: '03', topicId: 'Kalimat Pengandaian (Conditionals)', topicEn: 'Real & Unreal Conditional Sentences' },
    ],
  },
  {
    id: 7,
    titleId: 'Bahasa Prancis Romantis & Kafe Paris',
    titleEn: 'French Culture & Parisian Café Talk',
    instructor: 'Chloe Dupont',
    rating: 4.7,
    reviewsCount: '4.3k',
    price: 'Rp 179.000',
    priceNumeric: 179000,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80',
    badgeId: 'Rilis Baru',
    badgeEn: 'New',
    badgeColor: 'bg-indigo-100 text-indigo-800',
    category: 'Rilis Baru',
    level: 'beginner',
    language: 'French',
    duration: '5 Minggu',
    lessonsCount: 18,
    descriptionId:
      'Belajar pelafalan khas Prancis dengan lembut, cara memesan pastry di boulangerie, hingga berbincang santai soal seni dan film.',
    descriptionEn:
      'Learn authentic French pronunciation, order effortlessly at Parisian cafés, and chat naturally about art, cinema, and travel.',
    syllabus: [
      { week: '01', topicId: 'Pelafalan Vokal & Liaison Prancis', topicEn: 'French Vowels & Smooth Liaisons' },
      { week: '02', topicId: 'Etika Kafe & Boulangerie', topicEn: 'Café & Boulangerie Etiquette' },
      { week: '03', topicId: 'Menjelajahi Museum & Transportasi', topicEn: 'Museums, Metro & City Walks' },
    ],
  },
  {
    id: 8,
    titleId: 'Wawancara Kerja Bahasa Inggris Tech & Global',
    titleEn: 'Global Tech Job Interview Bootcamp',
    instructor: 'Marcus Vance',
    rating: 4.9,
    reviewsCount: '7.8k',
    price: 'Rp 249.000',
    priceNumeric: 249000,
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
    badgeId: 'Rilis Baru',
    badgeEn: 'New',
    badgeColor: 'bg-cyan-100 text-cyan-800',
    category: 'Rilis Baru',
    level: 'intermediate',
    language: 'English',
    duration: '4 Minggu',
    lessonsCount: 15,
    descriptionId:
      'Simulasi langsung pertanyaan behavioral metode STAR, presentasi portofolio proyek, dan negosiasi gaji dengan recruiter internasional.',
    descriptionEn:
      'Practice behavioral STAR answers, project walkthroughs, and salary negotiation scripts tailored for international tech recruiters.',
    syllabus: [
      { week: '01', topicId: 'Memperkenalkan Diri dalam 90 Detik', topicEn: 'The 90-Second Elevator Pitch' },
      { week: '02', topicId: 'Menjawab Behavioral Questions (STAR)', topicEn: 'Mastering STAR Behavioral Questions' },
      { week: '03', topicId: 'Mock Interview dengan Tutor AI', topicEn: 'Live Mock Interviews with AI Tutor' },
    ],
  },
  {
    id: 9,
    titleId: 'Struktur Partikel & Pola Kalimat Jepang (N4)',
    titleEn: 'Japanese Particles & Sentence Patterns (N4)',
    instructor: 'Hiroshi Sato',
    rating: 4.8,
    reviewsCount: '5.1k',
    price: 'Rp 165.000',
    priceNumeric: 165000,
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80',
    badgeId: null,
    badgeEn: null,
    category: 'Fokus Tata Bahasa',
    level: 'intermediate',
    language: 'Japanese',
    duration: '6 Minggu',
    lessonsCount: 22,
    descriptionId:
      'Pahami perbedaan partikel は (wa), が (ga), に (ni), dan で (de) dengan ratusan contoh dialog anime serta percakapan nyata.',
    descriptionEn:
      'Demystify tricky Japanese particles (wa, ga, ni, de) with practical examples from everyday life and Japanese media.',
    syllabus: [
      { week: '01', topicId: 'は (wa) vs が (ga) Tanpa Bingung', topicEn: 'Wa vs Ga Without the Confusion' },
      { week: '02', topicId: 'Partikel Lokasi & Arah (に / で / へ)', topicEn: 'Location & Direction Particles' },
      { week: '03', topicId: 'Bentuk Kata Kerja Te-form & Sopan', topicEn: 'Te-Form & Polite Verb Conjugation' },
    ],
  },
];

export interface PlacementQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  weight: number;
}

export const placementQuestions: PlacementQuestion[] = [
  {
    id: 1,
    question: 'Choose the correct sentence: "She _____ to the library every Tuesday."',
    options: ['go', 'goes', 'going', 'gone'],
    correctIndex: 1,
    weight: 1,
  },
  {
    id: 2,
    question: 'Complete the dialogue: "Have you ever visited Bali?" — "Yes, I _____ there twice."',
    options: ['have been', 'was go', 'am going', 'went already'],
    correctIndex: 0,
    weight: 2,
  },
  {
    id: 3,
    question: 'Select the best connector: "_____ the heavy rain, the outdoor conference continued on schedule."',
    options: ['Although', 'Despite', 'Because', 'However'],
    correctIndex: 1,
    weight: 2,
  },
  {
    id: 4,
    question: 'Which sentence uses the conditional form accurately?',
    options: [
      'If I would have known earlier, I told you.',
      'If I had known earlier, I would have told you.',
      'If I knew earlier, I will tell you.',
      'If I had know earlier, I would tell you.',
    ],
    correctIndex: 1,
    weight: 3,
  },
  {
    id: 5,
    question: 'Pick the closest synonym for "ubiquitous" in tech journalism:',
    options: ['Rare and expensive', 'Present everywhere', 'Strictly confidential', 'Outdated'],
    correctIndex: 1,
    weight: 3,
  },
];

export function evaluatePlacementLevel(score: number, maxScore: number): {
  level: CEFRLevel;
  recommendedDifficulty: 'beginner' | 'intermediate' | 'advanced';
} {
  const ratio = maxScore > 0 ? score / maxScore : 0;
  if (ratio >= 0.85) return { level: 'C1', recommendedDifficulty: 'advanced' };
  if (ratio >= 0.65) return { level: 'B2', recommendedDifficulty: 'advanced' };
  if (ratio >= 0.45) return { level: 'B1', recommendedDifficulty: 'intermediate' };
  if (ratio >= 0.25) return { level: 'A2', recommendedDifficulty: 'beginner' };
  return { level: 'A1', recommendedDifficulty: 'beginner' };
}
