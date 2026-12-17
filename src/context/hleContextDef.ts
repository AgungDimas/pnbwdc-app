import { createContext, useContext } from 'react';
import type {
  AchievementId,
  CEFRLevel,
  CourseRequest,
  CourseReview,
  DailyQuestCounters,
  ForumPost,
  LeagueName,
  PlacementResult,
  SkillCategory,
  SkillXpMap,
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
  skillXp: SkillXpMap;
  weeklyXpByDate: Record<string, number>;
  completedReadingIds: number[];
  completedListeningIds: number[];
  savedVocab: VocabCard[];
  enrolledCourseIds: number[];
  bookmarkedCourseIds: number[];
  completedCourseLessons: Record<number, string[]>;
  courseReviews: Record<number, CourseReview[]>;
  courseRequests: CourseRequest[];
  placementResult: PlacementResult | null;
  posts: ForumPost[];
  upvotedPostIds: number[];
  helpfulReplyIds: string[];
  remindedEventIds: string[];
  pollVoteOption: string | null;
  pollCounts: Record<string, number>;
  soundEnabled: boolean;
  aiTurnsCount: number;
  dailyQuests: DailyQuestCounters;
  claimedQuestIds: string[];
  unlockedAchievements: AchievementId[];
  toasts: ToastNotification[];
  login: (email: string, name?: string) => void;
  loginAsDemo: () => void;
  register: (name: string, email: string) => void;
  logout: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  toggleSound: () => void;
  awardXp: (amount: number, reason: string, skill?: SkillCategory) => void;
  recordAiTurn: () => void;
  recordSprintComplete: (correctCount: number, bestCombo: number, bonusXp: number) => void;
  claimDailyQuest: (questId: string) => void;
  completeCourseLesson: (courseId: number, weekCode: string, courseTitle: string) => void;
  markReadingCompleted: (articleId: number, isCorrect: boolean) => boolean;
  markListeningCompleted: (exerciseId: number, isCorrect: boolean) => boolean;
  saveVocabCard: (card: Omit<VocabCard, 'id' | 'mastered'>) => void;
  toggleVocabMastered: (cardId: string) => void;
  removeVocabCard: (cardId: string) => void;
  toggleCourseBookmark: (courseId: number) => void;
  enrollCourse: (courseId: number, courseTitle: string) => void;
  submitCourseRequest: (language: string, topic: string, level: string) => void;
  submitCourseReview: (courseId: number, rating: number, comment: string, courseTitle: string) => void;
  savePlacementResult: (level: CEFRLevel, score: number, total: number, recommendedCategory: string) => void;
  createForumPost: (title: string, categoryIndex: number, content: string) => void;
  addForumReply: (postId: number, content: string) => void;
  toggleUpvotePost: (postId: number) => void;
  toggleReplyHelpful: (replyId: string) => void;
  incrementPostView: (postId: number) => void;
  voteCommunityPoll: (optionId: string) => void;
  toggleEventReminder: (eventId: string) => void;
  exportProgressJson: () => void;
  resetProgress: () => void;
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
