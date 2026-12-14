import { createContext, useContext } from 'react';
import type {
  CEFRLevel,
  CourseRequest,
  ForumPost,
  LeagueName,
  PlacementResult,
  ToastNotification,
  UserProfile,
  VocabCard,
  XpActivity,
} from '../types/hle';

export interface HLEContextValue {
  isLoggedIn: boolean;
  user: UserProfile;
  xp: number;
  dailyXpEarned: number;
  streak: number;
  level: number;
  levelProgressPercent: number;
  xpForNextLevel: number;
  currentLeague: LeagueName;
  xpHistory: XpActivity[];
  completedReadingIds: number[];
  completedListeningIds: number[];
  savedVocab: VocabCard[];
  enrolledCourseIds: number[];
  bookmarkedCourseIds: number[];
  courseRequests: CourseRequest[];
  placementResult: PlacementResult | null;
  posts: ForumPost[];
  upvotedPostIds: number[];
  remindedEventIds: string[];
  toasts: ToastNotification[];
  login: (email: string, name?: string) => void;
  loginAsDemo: () => void;
  register: (name: string, email: string) => void;
  logout: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  awardXp: (amount: number, reason: string) => void;
  markReadingCompleted: (articleId: number, isCorrect: boolean) => boolean;
  markListeningCompleted: (exerciseId: number, isCorrect: boolean) => boolean;
  saveVocabCard: (card: Omit<VocabCard, 'id' | 'mastered'>) => void;
  toggleVocabMastered: (cardId: string) => void;
  removeVocabCard: (cardId: string) => void;
  toggleCourseBookmark: (courseId: number) => void;
  enrollCourse: (courseId: number, courseTitle: string) => void;
  submitCourseRequest: (language: string, topic: string, level: string) => void;
  savePlacementResult: (level: CEFRLevel, score: number, total: number, recommendedCategory: string) => void;
  createForumPost: (title: string, categoryIndex: number, content: string) => void;
  addForumReply: (postId: number, content: string) => void;
  toggleUpvotePost: (postId: number) => void;
  toggleEventReminder: (eventId: string) => void;
  showToast: (message: string, type?: ToastNotification['type']) => void;
  dismissToast: (id: string) => void;
}

export const HLEContext = createContext<HLEContextValue | null>(null);

export function useHLE(): HLEContextValue {
  const ctx = useContext(HLEContext);
  if (!ctx) {
    throw new Error('useHLE must be used inside HLEProvider');
  }
  return ctx;
}
