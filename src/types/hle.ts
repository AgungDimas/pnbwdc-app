export type LanguageCode = 'en' | 'id';

export type TargetLanguage = 'en' | 'id' | 'ja' | 'ko';

export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export type LeagueName = 'Silver' | 'Gold' | 'Diamond';

export type TutorScenario = 'free' | 'interview' | 'travel' | 'ielts';

export type SkillCategory = 'speaking' | 'reading' | 'listening' | 'vocabulary' | 'sprint' | 'general';

export type SkillXpMap = Record<Exclude<SkillCategory, 'general'>, number>;

export type AchievementId =
  | 'first_steps'
  | 'ai_speaker'
  | 'bookworm'
  | 'sharp_ear'
  | 'vocab_master'
  | 'community_star';

export interface DailyQuestCounters {
  aiTurnsToday: number;
  quizzesToday: number;
  sprintCompletedToday: number;
}

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
  targetLanguage: TargetLanguage;
  cefrLevel: CEFRLevel;
  dailyGoalXp: number;
}

export interface XpActivity {
  id: string;
  label: string;
  amount: number;
  timestamp: string;
}

export interface VocabCard {
  id: string;
  word: string;
  meaningId: string;
  meaningEn: string;
  phonetic: string;
  partOfSpeech: string;
  example: string;
  language: TargetLanguage;
  mastered: boolean;
}

export interface CourseLessonQuiz {
  questionId: string;
  questionEn: string;
  options: string[];
  correctIndex: number;
}

export interface CourseSyllabusItem {
  week: string;
  topicId: string;
  topicEn: string;
  keyPhrase: string;
  phraseMeaningId: string;
  phraseMeaningEn: string;
  tipId: string;
  tipEn: string;
  quiz: CourseLessonQuiz;
}

export interface CourseItem {
  id: number;
  titleId: string;
  titleEn: string;
  instructor: string;
  rating: number;
  reviewsCount: string;
  price: string;
  priceNumeric: number;
  image: string;
  badgeId: string | null;
  badgeEn: string | null;
  badgeColor?: string;
  category: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  language: 'English' | 'Japanese' | 'Korean' | 'Mandarin' | 'French';
  duration: string;
  lessonsCount: number;
  descriptionId: string;
  descriptionEn: string;
  syllabus: CourseSyllabusItem[];
}

export interface CourseRequest {
  id: string;
  language: string;
  topic: string;
  level: string;
  createdAt: string;
}

export interface ForumReply {
  id: string;
  author: string;
  avatarSeed: string;
  timeId: string;
  timeEn: string;
  contentId: string;
  contentEn: string;
}

export interface ForumPost {
  id: number;
  titleId: string;
  titleEn: string;
  categoryIndex: number;
  tagColor: string;
  author: string;
  timeId: string;
  timeEn: string;
  contentId: string;
  contentEn: string;
  views: number;
  upvotes: number;
  isPinned: boolean;
  replies: ForumReply[];
}

export interface TutorMessage {
  id: number;
  sender: 'ai' | 'user';
  text: string;
  grammarTip?: string | null;
  grammarStatus?: 'great' | 'improved' | null;
  betterWay?: string | null;
  vocabSuggestion?: {
    word: string;
    meaningId: string;
    meaningEn: string;
    phonetic: string;
    partOfSpeech: string;
    example: string;
  } | null;
  xpAwarded?: number;
  source?: 'gemini' | 'smart-engine';
}

export interface PlacementResult {
  level: CEFRLevel;
  score: number;
  total: number;
  recommendedCategory: string;
  completedAt: string;
}

export interface CourseReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ToastNotification {
  id: string;
  message: string;
  type: 'xp' | 'success' | 'info' | 'warning';
}
