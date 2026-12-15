import type { AchievementId, DailyQuestCounters } from '../types/hle';

export interface DailyQuestDef {
  id: string;
  titleId: string;
  titleEn: string;
  target: number;
  rewardXp: number;
  getCurrent: (counters: DailyQuestCounters) => number;
}

export const DAILY_QUESTS: DailyQuestDef[] = [
  {
    id: 'quest-ai-3',
    titleId: 'Berlatih 3 sesi dengan Tutor AI',
    titleEn: 'Complete 3 AI Tutor turns',
    target: 3,
    rewardXp: 40,
    getCurrent: (c) => Math.min(3, c.aiTurnsToday),
  },
  {
    id: 'quest-quiz-1',
    titleId: 'Selesaikan 1 kuis Membaca/Mendengarkan',
    titleEn: 'Finish 1 Reading or Listening quiz',
    target: 1,
    rewardXp: 35,
    getCurrent: (c) => Math.min(1, c.quizzesToday),
  },
  {
    id: 'quest-sprint-1',
    titleId: 'Taklukkan 1 ronde Tantangan Kilat',
    titleEn: 'Complete 1 Sprint Drill round',
    target: 1,
    rewardXp: 50,
    getCurrent: (c) => Math.min(1, c.sprintCompletedToday),
  },
];

export interface AchievementDef {
  id: AchievementId;
  icon: string;
  titleId: string;
  titleEn: string;
  descId: string;
  descEn: string;
}

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_steps',
    icon: '🚀',
    titleId: 'Langkah Pertama',
    titleEn: 'First Steps',
    descId: 'Meraih minimal 100 XP pertama di Hennesey.',
    descEn: 'Earn your first 100+ XP on Hennesey.',
  },
  {
    id: 'ai_speaker',
    icon: '🤖',
    titleId: 'Partner AI Sejati',
    titleEn: 'AI Conversationalist',
    descId: 'Menyelesaikan 5+ percakapan bersama Henny.',
    descEn: 'Complete 5+ conversation turns with Henny.',
  },
  {
    id: 'bookworm',
    icon: '📚',
    titleId: 'Kutu Buku Global',
    titleEn: 'Global Bookworm',
    descId: 'Menuntaskan minimal 2 artikel Membaca.',
    descEn: 'Complete at least 2 Reading articles.',
  },
  {
    id: 'sharp_ear',
    icon: '🎧',
    titleId: 'Pendengar Tajam',
    titleEn: 'Sharp Listener',
    descId: 'Menuntaskan minimal 2 latihan Mendengarkan.',
    descEn: 'Finish at least 2 Listening exercises.',
  },
  {
    id: 'vocab_master',
    icon: '🃏',
    titleId: 'Kolektor Kosakata',
    titleEn: 'Vocab Collector',
    descId: 'Menghafal minimal 3 Kartu Kata.',
    descEn: 'Master at least 3 vocabulary flashcards.',
  },
  {
    id: 'community_star',
    icon: '🌍',
    titleId: 'Bintang Kampus',
    titleEn: 'Campus Contributor',
    descId: 'Aktif berdiskusi di forum atau Voice Lounge.',
    descEn: 'Post, reply, or join a Voice Lounge in Community.',
  },
];

export interface SprintChallenge {
  id: string;
  mode: 'scramble' | 'fill';
  promptId: string;
  promptEn: string;
  // For scramble: tokens in shuffled order vs targetSentence
  tokens?: string[];
  targetSentence?: string;
  // For fill: sentence with ___ and options
  sentenceTemplate?: string;
  options?: string[];
  correctOption?: string;
  explanationId: string;
  explanationEn: string;
}

export const SPRINT_CHALLENGES: SprintChallenge[] = [
  {
    id: 'sp-1',
    mode: 'scramble',
    promptId: 'Susun kata berikut menjadi kalimat Present Perfect yang benar:',
    promptEn: 'Arrange the words into a valid Present Perfect sentence:',
    tokens: ['twice', 'visited', 'have', 'Bali', 'I'],
    targetSentence: 'I have visited Bali twice',
    explanationId: 'Present Perfect memakai pola: Subjek + have/has + Verb 3 (visited).',
    explanationEn: 'Present Perfect follows: Subject + have/has + past participle (visited).',
  },
  {
    id: 'sp-2',
    mode: 'fill',
    promptId: 'Pilih kata kerja yang tepat untuk kalimat lampau:',
    promptEn: 'Choose the accurate verb for this past-time sentence:',
    sentenceTemplate: 'Yesterday, my team ___ a new AI prototype before noon.',
    options: ['build', 'built', 'building', 'builds'],
    correctOption: 'built',
    explanationId: 'Kata keterangan "Yesterday" menuntut bentuk Past Simple yaitu "built".',
    explanationEn: '"Yesterday" signals a completed past action, requiring Past Simple "built".',
  },
  {
    id: 'sp-3',
    mode: 'scramble',
    promptId: 'Susun kalimat sopan untuk memesan di kafe:',
    promptEn: 'Build a polite sentence for ordering at a café:',
    tokens: ['latte', 'have', 'Could', 'iced', 'an', 'I', 'please'],
    targetSentence: 'Could I have an iced latte please',
    explanationId: '"Could I have..." adalah bentuk permintaan sopan standar dalam bahasa Inggris.',
    explanationEn: '"Could I have..." is a natural polite request structure in English.',
  },
  {
    id: 'sp-4',
    mode: 'fill',
    promptId: 'Lengkapi kalimat pengandaian tipe kedua (Second Conditional):',
    promptEn: 'Complete this Second Conditional sentence:',
    sentenceTemplate: 'If I ___ fluent in Japanese, I would apply for an internship in Tokyo.',
    options: ['am', 'were', 'will be', 'have been'],
    correctOption: 'were',
    explanationId: 'Dalam pengandaian imajinatif masa kini, gunakan "were" setelah "If I".',
    explanationEn: 'Unreal present conditionals use "were" after "If I".',
  },
  {
    id: 'sp-5',
    mode: 'scramble',
    promptId: 'Susun kalimat perkenalan wawancara kerja profesional:',
    promptEn: 'Arrange a strong job interview introduction:',
    tokens: ['passionate', 'am', 'UI/UX', 'about', 'I', 'design'],
    targetSentence: 'I am passionate about UI/UX design',
    explanationId: 'Frasa "passionate about + noun" sangat natural untuk wawancara profesional.',
    explanationEn: '"Passionate about + noun" sounds confident and natural in interviews.',
  },
];
