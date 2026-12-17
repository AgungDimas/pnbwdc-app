import type { VocabCard } from '../types/hle';

export interface ArticleVocabWord {
  word: string;
  meaningId: string;
  meaningEn: string;
  phonetic: string;
  partOfSpeech: string;
  example: string;
}

export interface ReadingSegment {
  text: string;
  vocab?: ArticleVocabWord;
}

export interface ReadingArticle {
  id: number;
  title: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  tagId: string;
  tagEn: string;
  readTime: string;
  paragraphs: ReadingSegment[][];
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanationId: string;
  explanationEn: string;
}

export interface ListeningExercise {
  id: number;
  title: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  durationLabel: string;
  estimatedSeconds: number;
  speakerContextId: string;
  speakerContextEn: string;
  transcript: string;
  dictationSentence: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanationId: string;
  explanationEn: string;
}

export const readingArticles: ReadingArticle[] = [
  {
    id: 1,
    title: 'The Morning Routine',
    level: 'A1',
    tagId: 'Artikel Pemula (A1)',
    tagEn: 'Beginner Article (A1)',
    readTime: '2 min',
    paragraphs: [
      [
        { text: 'Every ' },
        {
          text: 'morning',
          vocab: {
            word: 'morning',
            meaningId: 'pagi hari',
            meaningEn: 'the early part of the day before noon',
            phonetic: '/ˈmɔːr.nɪŋ/',
            partOfSpeech: 'noun',
            example: 'I always drink warm tea every morning.',
          },
        },
        { text: ', John wakes up at 6 AM. He drinks a glass of ' },
        {
          text: 'water',
          vocab: {
            word: 'water',
            meaningId: 'air minum',
            meaningEn: 'a clear liquid essential for life',
            phonetic: '/ˈwɔː.tər/',
            partOfSpeech: 'noun',
            example: 'Drinking water right after waking up keeps you hydrated.',
          },
        },
        { text: ' and goes for a short run. After his run, he takes a shower and prepares ' },
        {
          text: 'breakfast',
          vocab: {
            word: 'breakfast',
            meaningId: 'sarapan pagi',
            meaningEn: 'the first meal of the day',
            phonetic: '/ˈbrek.fəst/',
            partOfSpeech: 'noun',
            example: 'Oatmeal and fruit make a healthy breakfast.',
          },
        },
        { text: '.' },
      ],
      [
        { text: 'He usually eats eggs and toast. At 8 AM, he takes the ' },
        {
          text: 'train',
          vocab: {
            word: 'train',
            meaningId: 'kereta api',
            meaningEn: 'a connected line of railway cars',
            phonetic: '/treɪn/',
            partOfSpeech: 'noun',
            example: 'The commuter train arrives every ten minutes.',
          },
        },
        { text: ' to work. He likes his routine because it makes him feel ' },
        {
          text: 'energized',
          vocab: {
            word: 'energized',
            meaningId: 'berenergi / segar kembali',
            meaningEn: 'filled with vitality and enthusiasm',
            phonetic: '/ˈen.ər.dʒaɪzd/',
            partOfSpeech: 'adjective',
            example: 'A brisk walk in the park left me feeling energized.',
          },
        },
        { text: ' for the rest of the day.' },
      ],
    ],
    question: 'What does John do immediately after waking up?',
    options: ['He takes a shower.', 'He drinks a glass of water.', 'He eats eggs and toast.'],
    correctAnswerIndex: 1,
    explanationId: 'Di kalimat kedua disebutkan: "He drinks a glass of water and goes for a short run."',
    explanationEn: 'The second sentence states: "He drinks a glass of water and goes for a short run."',
  },
  {
    id: 2,
    title: 'A Trip to the Beach',
    level: 'A2',
    tagId: 'Artikel Dasar-Menengah (A2)',
    tagEn: 'Elementary Article (A2)',
    readTime: '2 min',
    paragraphs: [
      [
        { text: 'Last ' },
        {
          text: 'weekend',
          vocab: {
            word: 'weekend',
            meaningId: 'akhir pekan',
            meaningEn: 'Saturday and Sunday',
            phonetic: '/ˈwiːk.end/',
            partOfSpeech: 'noun',
            example: 'We are planning a mountain trip this weekend.',
          },
        },
        { text: ', Maria and her friends went to the ' },
        {
          text: 'beach',
          vocab: {
            word: 'beach',
            meaningId: 'pantai',
            meaningEn: 'a sandy or pebbly shore beside the sea',
            phonetic: '/biːtʃ/',
            partOfSpeech: 'noun',
            example: 'Bali is famous for its scenic beaches.',
          },
        },
        { text: '. The ' },
        {
          text: 'weather',
          vocab: {
            word: 'weather',
            meaningId: 'cuaca',
            meaningEn: 'atmospheric conditions like sun, rain, or wind',
            phonetic: '/ˈweð.ər/',
            partOfSpeech: 'noun',
            example: 'The weather forecast predicts clear skies tomorrow.',
          },
        },
        { text: ' was perfect, sunny with a gentle breeze. They brought a picnic basket full of ' },
        {
          text: 'delicious',
          vocab: {
            word: 'delicious',
            meaningId: 'lezat / nikmat',
            meaningEn: 'highly pleasant to the taste',
            phonetic: '/dɪˈlɪʃ.əs/',
            partOfSpeech: 'adjective',
            example: 'My grandmother makes the most delicious soup.',
          },
        },
        { text: ' food.' },
      ],
      [
        { text: 'They spent the whole day ' },
        {
          text: 'swimming',
          vocab: {
            word: 'swimming',
            meaningId: 'berenang',
            meaningEn: 'moving through water using arms and legs',
            phonetic: '/ˈswɪm.ɪŋ/',
            partOfSpeech: 'verb / gerund',
            example: 'Swimming in the morning helps strengthen your lungs.',
          },
        },
        { text: ' in the ocean and building sandcastles. In the evening, they watched the ' },
        {
          text: 'sunset',
          vocab: {
            word: 'sunset',
            meaningId: 'matahari terbenam',
            meaningEn: 'the time when the sun disappears below the horizon',
            phonetic: '/ˈsʌn.set/',
            partOfSpeech: 'noun',
            example: 'Tourists gather on the cliff to admire the golden sunset.',
          },
        },
        { text: ' before heading back home.' },
      ],
    ],
    question: 'What did Maria and her friends do in the evening?',
    options: ['They swam in the ocean.', 'They ate their picnic food.', 'They watched the sunset.'],
    correctAnswerIndex: 2,
    explanationId: 'Paragraf terakhir menjelaskan mereka menonton matahari terbenam ("watched the sunset") sebelum pulang.',
    explanationEn: 'The final paragraph mentions they watched the sunset before heading back home.',
  },
  {
    id: 3,
    title: 'Remote Work & Digital Culture',
    level: 'B1',
    tagId: 'Artikel Menengah (B1)',
    tagEn: 'Intermediate Article (B1)',
    readTime: '3 min',
    paragraphs: [
      [
        { text: 'Over the past decade, global companies have increasingly embraced ' },
        {
          text: 'remote',
          vocab: {
            word: 'remote',
            meaningId: 'jarak jauh',
            meaningEn: 'operating from a distance without a central office',
            phonetic: '/rɪˈmoʊt/',
            partOfSpeech: 'adjective',
            example: 'Many software engineers prefer remote collaboration.',
          },
        },
        { text: ' work policies. Instead of commuting every day, professionals can ' },
        {
          text: 'collaborate',
          vocab: {
            word: 'collaborate',
            meaningId: 'berkolaborasi / bekerja sama',
            meaningEn: 'work jointly on an activity or project',
            phonetic: '/kəˈlæb.ə.reɪt/',
            partOfSpeech: 'verb',
            example: 'Designers and developers collaborate closely to ship features.',
          },
        },
        { text: ' across time zones using cloud tools.' },
      ],
      [
        { text: 'However, clear written ' },
        {
          text: 'communication',
          vocab: {
            word: 'communication',
            meaningId: 'komunikasi',
            meaningEn: 'the imparting or exchanging of information',
            phonetic: '/kəˌmjuː.nɪˈkeɪ.ʃən/',
            partOfSpeech: 'noun',
            example: 'Transparent communication prevents misunderstandings in distributed teams.',
          },
        },
        { text: ' becomes crucial when teammates do not share a physical desk. Setting ' },
        {
          text: 'boundaries',
          vocab: {
            word: 'boundaries',
            meaningId: 'batasan (waktu/kerja)',
            meaningEn: 'limits that separate personal life from work',
            phonetic: '/ˈbaʊn.dər.iz/',
            partOfSpeech: 'noun (plural)',
            example: 'Healthy work-life boundaries protect employees from burnout.',
          },
        },
        { text: ' between office hours and personal rest ensures long-term productivity.' },
      ],
    ],
    question: 'Why is written communication especially important in remote teams?',
    options: [
      'Because employees work longer hours.',
      'Because teammates do not share a physical workspace.',
      'Because cloud tools are too expensive.',
    ],
    correctAnswerIndex: 1,
    explanationId: 'Teks menyatakan komunikasi tertulis menjadi krusial karena rekan kerja tidak berbagi ruang fisik yang sama.',
    explanationEn: 'The passage notes clear written communication is crucial when teammates do not share a physical desk.',
  },
  {
    id: 4,
    title: 'Sustainable Tourism in Bali',
    level: 'B2',
    tagId: 'Artikel Menengah-Atas (B2)',
    tagEn: 'Upper-Intermediate Article (B2)',
    readTime: '3 min',
    paragraphs: [
      [
        { text: 'As international travel rebounds, local communities are championing ' },
        {
          text: 'sustainable',
          vocab: {
            word: 'sustainable',
            meaningId: 'berkelanjutan / ramah lingkungan',
            meaningEn: 'able to be maintained without depleting natural resources',
            phonetic: '/səˈsteɪ.nə.bəl/',
            partOfSpeech: 'adjective',
            example: 'Eco-lodges promote sustainable hospitality practices.',
          },
        },
        { text: ' tourism initiatives. Rather than focusing solely on visitor volume, cultural villages now ' },
        {
          text: 'prioritize',
          vocab: {
            word: 'prioritize',
            meaningId: 'memprioritaskan',
            meaningEn: 'treat something as more important than other things',
            phonetic: '/praɪˈɔːr.ə.taɪz/',
            partOfSpeech: 'verb',
            example: 'Local guides prioritize authentic heritage preservation.',
          },
        },
        { text: ' environmental stewardship and meaningful cultural exchange.' },
      ],
      [
        { text: 'Travelers are encouraged to support family-owned eateries, minimize single-use plastics, and learn basic local phrases to foster mutual ' },
        {
          text: 'respect',
          vocab: {
            word: 'respect',
            meaningId: 'rasa hormat',
            meaningEn: 'due regard for the feelings, traditions, or rights of others',
            phonetic: '/rɪˈspekt/',
            partOfSpeech: 'noun',
            example: 'Learning local greetings shows genuine respect for your hosts.',
          },
        },
        { text: '.' },
      ],
    ],
    question: 'What shift are cultural villages making in tourism?',
    options: [
      'Prioritizing visitor volume above everything else.',
      'Balancing environmental care and authentic cultural exchange.',
      'Banning all international travelers permanently.',
    ],
    correctAnswerIndex: 1,
    explanationId: 'Desa wisata kini memprioritaskan penjagaan lingkungan dan pertukaran budaya, bukan sekadar jumlah pengunjung.',
    explanationEn: 'Cultural villages prioritize environmental stewardship and meaningful cultural exchange over sheer visitor volume.',
  },
];

export const listeningExercises: ListeningExercise[] = [
  {
    id: 1,
    title: 'Announcement at the Station',
    level: 'A1',
    durationLabel: '0:18',
    estimatedSeconds: 18,
    speakerContextId: 'Pengumuman Stasiun Kereta',
    speakerContextEn: 'Railway Station PA Announcement',
    transcript:
      'Attention all passengers. The train arriving at Platform 4 is the 10:15 service to London Kings Cross. Please mind the gap between the train and the platform. Have your tickets ready for inspection.',
    dictationSentence: 'Have your tickets ready for inspection.',
    question: 'At which platform is the train arriving?',
    options: ['Platform 2', 'Platform 3', 'Platform 4', 'Platform 5'],
    correctAnswerIndex: 2,
    explanationId: 'Penyiar mengatakan: "The train arriving at Platform 4 is the 10:15 service..."',
    explanationEn: 'The announcer clearly mentions: "The train arriving at Platform 4..."',
  },
  {
    id: 2,
    title: 'Weather Forecast',
    level: 'A2',
    durationLabel: '0:16',
    estimatedSeconds: 16,
    speakerContextId: 'Prakiraan Cuaca Pagi',
    speakerContextEn: 'Morning Radio Weather Briefing',
    transcript:
      "Good morning! Here is the weather forecast for today. Expect a sunny morning with a high of 25 degrees. However, there is a chance of thunderstorms in the late afternoon, so don't forget to bring an umbrella.",
    dictationSentence: 'Expect a sunny morning with a high of 25 degrees.',
    question: 'What should people bring for the late afternoon?',
    options: ['A jacket', 'An umbrella', 'Sunglasses', 'A hat'],
    correctAnswerIndex: 1,
    explanationId: 'Ada potensi badai petir di sore hari, sehingga disarankan membawa payung ("bring an umbrella").',
    explanationEn: 'Because thunderstorms are expected late afternoon, the host advises bringing an umbrella.',
  },
  {
    id: 3,
    title: 'Restaurant Order',
    level: 'A2',
    durationLabel: '0:17',
    estimatedSeconds: 17,
    speakerContextId: 'Dialog Pelayan & Tamu Restoran',
    speakerContextEn: 'Café & Bistro Ordering Dialogue',
    transcript:
      "Hi, are you ready to order? Yes, I'd like the grilled salmon with a side salad, please. And for my drink, I'll have an iced tea. Would you like any dessert with that? Not today, thank you.",
    dictationSentence: "I'd like the grilled salmon with a side salad please.",
    question: 'What did the customer order to drink?',
    options: ['Water', 'Hot tea', 'Iced tea', 'Coffee'],
    correctAnswerIndex: 2,
    explanationId: 'Pelanggan memesan "an iced tea" untuk minumannya setelah memesan grilled salmon.',
    explanationEn: 'The customer explicitly says: "And for my drink, I\'ll have an iced tea."',
  },
  {
    id: 4,
    title: 'Tech Startup Standup',
    level: 'B1',
    durationLabel: '0:21',
    estimatedSeconds: 21,
    speakerContextId: 'Rapat Harian Tim Produk',
    speakerContextEn: 'Product Engineering Daily Standup',
    transcript:
      'Good morning team. Yesterday we deployed the new authentication update, and error rates dropped by forty percent. Today our main focus is optimizing the mobile checkout screen before Friday release.',
    dictationSentence: 'Yesterday we deployed the new authentication update.',
    question: 'What is the team focusing on today?',
    options: [
      'Hiring new designers',
      'Optimizing the mobile checkout screen',
      'Rewriting the authentication server',
      'Canceling the Friday release',
    ],
    correctAnswerIndex: 1,
    explanationId: 'Pembicara menyebut fokus utama hari ini adalah mengoptimalkan layar mobile checkout sebelum rilis hari Jumat.',
    explanationEn: 'The speaker states today\'s main focus is optimizing the mobile checkout screen before Friday\'s release.',
  },
];

export const starterFlashcards: VocabCard[] = [
  {
    id: 'vc-fluent',
    word: 'fluent',
    meaningId: 'fasih / lancar berbahasa',
    meaningEn: 'able to express oneself easily and articulately',
    phonetic: '/ˈfluː.ənt/',
    partOfSpeech: 'adjective',
    example: 'After six months of daily speaking practice, she became fluent in English.',
    language: 'en',
    mastered: false,
  },
  {
    id: 'vc-collaborate',
    word: 'collaborate',
    meaningId: 'berkolaborasi',
    meaningEn: 'work jointly on an activity or project',
    phonetic: '/kəˈlæb.ə.reɪt/',
    partOfSpeech: 'verb',
    example: 'Global learners collaborate together in the Hennesey Community.',
    language: 'en',
    mastered: false,
  },
  {
    id: 'vc-energized',
    word: 'energized',
    meaningId: 'bersemangat / penuh energi',
    meaningEn: 'feeling full of energy and motivation',
    phonetic: '/ˈen.ər.dʒaɪzd/',
    partOfSpeech: 'adjective',
    example: 'Winning a league promotion left me feeling energized to study more.',
    language: 'en',
    mastered: true,
  },
  {
    id: 'vc-initiative',
    word: 'initiative',
    meaningId: 'inisiatif / langkah proaktif',
    meaningEn: 'the power or opportunity to act proactively before others',
    phonetic: '/ɪˈnɪʃ.ə.tɪv/',
    partOfSpeech: 'noun',
    example: 'She took the initiative to organize our weekly English study group.',
    language: 'en',
    mastered: false,
  },
];
