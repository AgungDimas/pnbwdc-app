import React, { useState, useEffect, useCallback } from 'react';
import { HLEContext } from './hleContextDef';
import { starterFlashcards } from '../data/learningData';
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

const STORAGE_KEY = 'hle_app_state_v2';

interface PersistedState {
  isLoggedIn: boolean;
  user: UserProfile;
  xp: number;
  dailyXpEarned: number;
  lastActiveDate: string;
  streak: number;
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
}

const initialForumPosts: ForumPost[] = [
  {
    id: 1,
    titleId: 'Tips Cepat Paham 16 Tenses Bahasa Inggris?',
    titleEn: 'Quick Tips to Understand 16 English Tenses?',
    categoryIndex: 2,
    tagColor: 'bg-cyan-100 text-[#007074]',
    author: 'Elena Putri',
    timeId: '2 jam yang lalu',
    timeEn: '2 hours ago',
    contentId:
      'Halo semuanya! Saya sering tertukar antara Present Perfect dan Past Simple saat berbicara. Apakah ada yang punya jembatan keledai atau trik khusus untuk mengingatnya dengan cepat? Terima kasih!',
    contentEn:
      'Hello everyone! I often mix up Present Perfect and Past Simple when speaking. Does anyone have a mnemonic or a special trick to remember them quickly? Thank you!',
    views: 1240,
    upvotes: 124,
    isPinned: false,
    replies: [
      {
        id: 'r-101',
        author: 'Ayu Pratiwi',
        avatarSeed: 'Ayu',
        timeId: '1 jam lalu',
        timeEn: '1 hour ago',
        contentId:
          'Coba biasakan menggunakan Present Perfect untuk pengalaman hidup tanpa waktu pasti ("I have eaten"), dan Past Simple untuk waktu spesifik ("I ate yesterday").',
        contentEn:
          'Try using Present Perfect for life experiences without a specific timestamp ("I have eaten") and Past Simple for specific times ("I ate yesterday").',
      },
      {
        id: 'r-102',
        author: 'Rama W.',
        avatarSeed: 'Rama',
        timeId: '45 menit lalu',
        timeEn: '45 minutes ago',
        contentId:
          'Sama banget! Dulu aku juga bingung. Saran dari aku, coba mode Roleplay di Tutor AI Hennesey untuk latihan langsung!',
        contentEn:
          'Totally agree! I recommend practicing directly with the Hennesey AI Tutor in Roleplay mode so grammar feedback shows up right away.',
      },
    ],
  },
  {
    id: 2,
    titleId: "Perkenalan Diri! Sambut Mahasiswa RPL Angkatan '24",
    titleEn: "Introductions! Welcome Class of '24",
    categoryIndex: 3,
    tagColor: 'bg-amber-100 text-amber-700',
    author: 'Admin Sistem',
    timeId: '1 hari yang lalu',
    timeEn: '1 day ago',
    contentId:
      'Selamat datang di Kampus Global Hennesey! Yuk, balas thread ini dengan asal kota kalian, bahasa apa yang sedang dipelajari, dan target streak minggu ini.',
    contentEn:
      'Welcome to the Hennesey Global Campus! Reply to this thread with your hometown, the language you are learning, and your weekly streak goal!',
    views: 5210,
    upvotes: 890,
    isPinned: true,
    replies: [
      {
        id: 'r-201',
        author: 'Agung Dimas',
        avatarSeed: 'AgungDimas',
        timeId: '20 jam lalu',
        timeEn: '20 hours ago',
        contentId:
          'Halo semuanya! Saya Agung Dimas dari Denpasar, Bali. Saat ini sedang menargetkan Liga Diamond & skor IELTS 7.5!',
        contentEn:
          'Hi everyone! I am Agung Dimas from Denpasar, Bali. Currently aiming for Diamond League & IELTS Band 7.5!',
      },
    ],
  },
  {
    id: 3,
    titleId: 'Mencari Partner Ngobrol: Indonesia - Inggris',
    titleEn: 'Looking for a Speaking Partner: ID - EN',
    categoryIndex: 1,
    tagColor: 'bg-indigo-100 text-indigo-700',
    author: 'Kevin S.',
    timeId: '4 jam yang lalu',
    timeEn: '4 hours ago',
    contentId:
      'Hai! Saya sedang mencari native speaker atau teman yang jago bahasa Inggris untuk berlatih speaking. Saya bisa bantu kalian belajar bahasa Indonesia sehari-hari!',
    contentEn:
      'Hi! I am looking for a native speaker or fluent friend to practice speaking via Voice Rooms. I can help you learn casual Indonesian in return!',
    views: 850,
    upvotes: 89,
    isPinned: false,
    replies: [
      {
        id: 'r-301',
        author: 'Chloe Dupont',
        avatarSeed: 'ChloeDupont',
        timeId: '2 jam lalu',
        timeEn: '2 hours ago',
        contentId:
          'Saya tertarik! Yuk gabung di English Practice Lounge pukul 19:00 nanti malam.',
        contentEn:
          "I'm interested! Let's join the English Practice Lounge tonight at 19:00.",
      },
    ],
  },
];

const defaultDemoUser: UserProfile = {
  name: 'Agung Dimas',
  email: 'agungdimas@hennesey.edu',
  avatarUrl: 'https://i.pravatar.cc/150?img=11',
  targetLanguage: 'en',
  cefrLevel: 'B1',
  dailyGoalXp: 200,
};

function getTodayDateString(): string {
  return new Date().toISOString().slice(0, 10);
}

function getLeagueForXp(xp: number): LeagueName {
  if (xp >= 40000) return 'Diamond';
  if (xp >= 10000) return 'Gold';
  return 'Silver';
}

function deriveNameFromEmail(email: string): string {
  const local = email.split('@')[0] || 'Pelajar HLE';
  return local
    .replace(/[._-]+/g, ' ')
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .trim();
}

function buildDefaultState(loggedIn: boolean): PersistedState {
  return {
    isLoggedIn: loggedIn,
    user: defaultDemoUser,
    xp: loggedIn ? 14750 : 0,
    dailyXpEarned: loggedIn ? 80 : 0,
    lastActiveDate: getTodayDateString(),
    streak: loggedIn ? 14 : 0,
    xpHistory: loggedIn
      ? [
          {
            id: 'init-1',
            label: 'Sesi Tutor AI & Kuis Mingguan',
            amount: 120,
            timestamp: new Date().toISOString(),
          },
        ]
      : [],
    completedReadingIds: [],
    completedListeningIds: [],
    savedVocab: starterFlashcards,
    enrolledCourseIds: [3],
    bookmarkedCourseIds: [],
    courseRequests: [],
    placementResult: null,
    posts: initialForumPosts,
    upvotedPostIds: [],
    remindedEventIds: [],
  };
}

function loadInitialState(): PersistedState {
  const legacyLogin = localStorage.getItem('isLoggedIn') === 'true';
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return buildDefaultState(legacyLogin);
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const today = getTodayDateString();
    const isSameDay = parsed.lastActiveDate === today;

    return {
      ...buildDefaultState(legacyLogin),
      ...parsed,
      isLoggedIn: legacyLogin || Boolean(parsed.isLoggedIn),
      dailyXpEarned: isSameDay ? Number(parsed.dailyXpEarned ?? 0) : 0,
      lastActiveDate: today,
      user: { ...defaultDemoUser, ...(parsed.user ?? {}) },
      posts: Array.isArray(parsed.posts) && parsed.posts.length > 0 ? parsed.posts : initialForumPosts,
      savedVocab:
        Array.isArray(parsed.savedVocab) && parsed.savedVocab.length > 0
          ? parsed.savedVocab
          : starterFlashcards,
    };
  } catch {
    return buildDefaultState(legacyLogin);
  }
}

export const HLEProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);

  useEffect(() => {
    localStorage.setItem('isLoggedIn', state.isLoggedIn ? 'true' : 'false');
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, type: ToastNotification['type'] = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  const awardXp = useCallback(
    (amount: number, reason: string) => {
      if (amount <= 0) return;
      const today = getTodayDateString();
      const prevLevel = Math.floor(state.xp / 1000) + 1;
      const nextLevel = Math.floor((state.xp + amount) / 1000) + 1;

      setState((prev) => {
        const nextXp = prev.xp + amount;
        const entry: XpActivity = {
          id: `xp-${Date.now()}`,
          label: reason,
          amount,
          timestamp: new Date().toISOString(),
        };

        return {
          ...prev,
          xp: nextXp,
          dailyXpEarned: (prev.lastActiveDate === today ? prev.dailyXpEarned : 0) + amount,
          lastActiveDate: today,
          streak: prev.streak === 0 ? 1 : prev.streak,
          xpHistory: [entry, ...prev.xpHistory].slice(0, 15),
        };
      });

      if (nextLevel > prevLevel) {
        showToast(`Level Up! Level ${nextLevel} (+${amount} XP)`, 'success');
      } else {
        showToast(`+${amount} XP • ${reason}`, 'xp');
      }
    },
    [state.xp, showToast]
  );

  const login = useCallback(
    (email: string, name?: string) => {
      const cleanEmail = email.trim();
      const displayName = name?.trim() || deriveNameFromEmail(cleanEmail);
      setState((prev) => ({
        ...prev,
        isLoggedIn: true,
        xp: prev.xp > 0 ? prev.xp : 14750,
        streak: prev.streak > 0 ? prev.streak : 14,
        user: {
          ...prev.user,
          email: cleanEmail || prev.user.email,
          name: displayName || prev.user.name,
        },
      }));
      window.dispatchEvent(new Event('authChange'));
      showToast(`Selamat datang kembali, ${displayName}!`, 'success');
    },
    [showToast]
  );

  const loginAsDemo = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isLoggedIn: true,
      xp: prev.xp > 0 ? prev.xp : 14750,
      streak: prev.streak > 0 ? prev.streak : 14,
      user: defaultDemoUser,
    }));
    window.dispatchEvent(new Event('authChange'));
    showToast('Masuk sebagai Akun Demo (Agung Dimas)', 'success');
  }, [showToast]);

  const register = useCallback(
    (name: string, email: string) => {
      const cleanName = name.trim() || 'Pelajar HLE';
      const cleanEmail = email.trim();
      setState((prev) => ({
        ...prev,
        isLoggedIn: true,
        xp: 100,
        dailyXpEarned: 100,
        streak: 1,
        user: {
          ...prev.user,
          name: cleanName,
          email: cleanEmail,
          avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(cleanName)}`,
        },
        xpHistory: [
          {
            id: `xp-${Date.now()}`,
            label: 'Welcome Bonus Akun Baru',
            amount: 100,
            timestamp: new Date().toISOString(),
          },
        ],
      }));
      window.dispatchEvent(new Event('authChange'));
      showToast(`Akun ${cleanName} siap! +100 XP Bonus`, 'success');
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isLoggedIn: false,
    }));
    window.dispatchEvent(new Event('authChange'));
    showToast('Anda telah keluar dari akun.', 'info');
  }, [showToast]);

  const updateProfile = useCallback(
    (patch: Partial<UserProfile>) => {
      setState((prev) => ({
        ...prev,
        user: { ...prev.user, ...patch },
      }));
      showToast('Profil & preferensi belajar disimpan!', 'success');
    },
    [showToast]
  );

  const markReadingCompleted = useCallback(
    (articleId: number, isCorrect: boolean): boolean => {
      if (!isCorrect) return false;
      const alreadyDone = state.completedReadingIds.includes(articleId);
      const reward = alreadyDone ? 5 : 20;
      setState((prev) => ({
        ...prev,
        completedReadingIds: alreadyDone
          ? prev.completedReadingIds
          : [...prev.completedReadingIds, articleId],
      }));
      awardXp(reward, alreadyDone ? 'Latihan Membaca Ulang' : 'Kuis Membaca Selesai');
      return true;
    },
    [state.completedReadingIds, awardXp]
  );

  const markListeningCompleted = useCallback(
    (exerciseId: number, isCorrect: boolean): boolean => {
      if (!isCorrect) return false;
      const alreadyDone = state.completedListeningIds.includes(exerciseId);
      const reward = alreadyDone ? 5 : 25;
      setState((prev) => ({
        ...prev,
        completedListeningIds: alreadyDone
          ? prev.completedListeningIds
          : [...prev.completedListeningIds, exerciseId],
      }));
      awardXp(reward, alreadyDone ? 'Latihan Mendengarkan Ulang' : 'Kuis Mendengarkan Selesai');
      return true;
    },
    [state.completedListeningIds, awardXp]
  );

  const saveVocabCard = useCallback(
    (card: Omit<VocabCard, 'id' | 'mastered'>) => {
      const normalized = card.word.trim().toLowerCase();
      const exists = state.savedVocab.some((c) => c.word.toLowerCase() === normalized);
      if (exists) {
        showToast(`"${card.word}" sudah ada di Kartu Kata Anda.`, 'info');
        return;
      }
      const newCard: VocabCard = {
        ...card,
        id: `vc-${Date.now()}`,
        mastered: false,
      };
      setState((prev) => ({
        ...prev,
        savedVocab: [newCard, ...prev.savedVocab],
      }));
      awardXp(10, `Kosakata Baru: ${card.word}`);
    },
    [state.savedVocab, awardXp, showToast]
  );

  const toggleVocabMastered = useCallback(
    (cardId: string) => {
      const target = state.savedVocab.find((c) => c.id === cardId);
      if (!target) return;
      const nextMastered = !target.mastered;
      setState((prev) => ({
        ...prev,
        savedVocab: prev.savedVocab.map((c) => (c.id === cardId ? { ...c, mastered: nextMastered } : c)),
      }));
      if (nextMastered) {
        awardXp(15, `Menguasai Kata "${target.word}"`);
      }
    },
    [state.savedVocab, awardXp]
  );

  const removeVocabCard = useCallback(
    (cardId: string) => {
      setState((prev) => ({
        ...prev,
        savedVocab: prev.savedVocab.filter((c) => c.id !== cardId),
      }));
      showToast('Kartu kata dihapus.', 'info');
    },
    [showToast]
  );

  const toggleCourseBookmark = useCallback(
    (courseId: number) => {
      const isBookmarked = state.bookmarkedCourseIds.includes(courseId);
      setState((prev) => ({
        ...prev,
        bookmarkedCourseIds: isBookmarked
          ? prev.bookmarkedCourseIds.filter((id) => id !== courseId)
          : [...prev.bookmarkedCourseIds, courseId],
      }));
      showToast(isBookmarked ? 'Dihapus dari wishlist kursus.' : 'Kursus disimpan ke wishlist!', 'info');
    },
    [state.bookmarkedCourseIds, showToast]
  );

  const enrollCourse = useCallback(
    (courseId: number, courseTitle: string) => {
      if (state.enrolledCourseIds.includes(courseId)) {
        showToast(`Anda sudah terdaftar di "${courseTitle}".`, 'info');
        return;
      }
      setState((prev) => ({
        ...prev,
        enrolledCourseIds: [...prev.enrolledCourseIds, courseId],
      }));
      awardXp(30, `Mendaftar Kursus: ${courseTitle}`);
    },
    [state.enrolledCourseIds, awardXp, showToast]
  );

  const submitCourseRequest = useCallback(
    (language: string, topic: string, level: string) => {
      const newReq: CourseRequest = {
        id: `req-${Date.now()}`,
        language,
        topic,
        level,
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        courseRequests: [newReq, ...prev.courseRequests],
      }));
      showToast(`Permintaan kursus "${topic}" terkirim ke tim kurator!`, 'success');
    },
    [showToast]
  );

  const savePlacementResult = useCallback(
    (level: CEFRLevel, score: number, total: number, recommendedCategory: string) => {
      setState((prev) => ({
        ...prev,
        user: { ...prev.user, cefrLevel: level },
        placementResult: {
          level,
          score,
          total,
          recommendedCategory,
          completedAt: new Date().toISOString(),
        },
      }));
      awardXp(50, `Tes Penempatan CEFR: Level ${level}`);
    },
    [awardXp]
  );

  const createForumPost = useCallback(
    (title: string, categoryIndex: number, content: string) => {
      const tagColors: Record<number, string> = {
        1: 'bg-indigo-100 text-indigo-700',
        2: 'bg-cyan-100 text-[#007074]',
        3: 'bg-amber-100 text-amber-700',
      };
      const newPost: ForumPost = {
        id: Date.now(),
        titleId: title,
        titleEn: title,
        categoryIndex,
        tagColor: tagColors[categoryIndex] ?? 'bg-cyan-100 text-[#007074]',
        author: state.user.name,
        timeId: 'Baru saja',
        timeEn: 'Just now',
        contentId: content,
        contentEn: content,
        views: 1,
        upvotes: 1,
        isPinned: false,
        replies: [],
      };
      setState((prev) => ({
        ...prev,
        posts: [newPost, ...prev.posts],
        upvotedPostIds: [...prev.upvotedPostIds, newPost.id],
      }));
      awardXp(25, 'Membuat Topik Diskusi Baru');
    },
    [state.user.name, awardXp]
  );

  const addForumReply = useCallback(
    (postId: number, content: string) => {
      const replyId = `r-${Date.now()}`;
      setState((prev) => ({
        ...prev,
        posts: prev.posts.map((post) =>
          post.id === postId
            ? {
                ...post,
                replies: [
                  ...post.replies,
                  {
                    id: replyId,
                    author: prev.user.name,
                    avatarSeed: prev.user.name.replace(/\s+/g, ''),
                    timeId: 'Baru saja',
                    timeEn: 'Just now',
                    contentId: content,
                    contentEn: content,
                  },
                ],
              }
            : post
        ),
      }));
      awardXp(10, 'Membalas Diskusi Komunitas');
    },
    [awardXp]
  );

  const toggleUpvotePost = useCallback((postId: number) => {
    setState((prev) => {
      const alreadyUpvoted = prev.upvotedPostIds.includes(postId);
      return {
        ...prev,
        upvotedPostIds: alreadyUpvoted
          ? prev.upvotedPostIds.filter((id) => id !== postId)
          : [...prev.upvotedPostIds, postId],
        posts: prev.posts.map((p) =>
          p.id === postId
            ? { ...p, upvotes: Math.max(0, p.upvotes + (alreadyUpvoted ? -1 : 1)) }
            : p
        ),
      };
    });
  }, []);

  const toggleEventReminder = useCallback(
    (eventId: string) => {
      const alreadyReminded = state.remindedEventIds.includes(eventId);
      setState((prev) => ({
        ...prev,
        remindedEventIds: alreadyReminded
          ? prev.remindedEventIds.filter((id) => id !== eventId)
          : [...prev.remindedEventIds, eventId],
      }));
      showToast(
        alreadyReminded ? 'Pengingat sesi audio dibatalkan.' : 'Pengingat aktif! Kami akan mengingatkan Sabtu 19:00 WIB.',
        'success'
      );
    },
    [state.remindedEventIds, showToast]
  );

  const level = Math.floor(state.xp / 1000) + 1;
  const xpIntoCurrentLevel = state.xp % 1000;
  const levelProgressPercent = Math.round((xpIntoCurrentLevel / 1000) * 100);
  const xpForNextLevel = 1000 - xpIntoCurrentLevel;
  const currentLeague = getLeagueForXp(state.xp);

  return (
    <HLEContext.Provider
      value={{
        isLoggedIn: state.isLoggedIn,
        user: state.user,
        xp: state.xp,
        dailyXpEarned: state.dailyXpEarned,
        streak: state.streak,
        level,
        levelProgressPercent,
        xpForNextLevel,
        currentLeague,
        xpHistory: state.xpHistory,
        completedReadingIds: state.completedReadingIds,
        completedListeningIds: state.completedListeningIds,
        savedVocab: state.savedVocab,
        enrolledCourseIds: state.enrolledCourseIds,
        bookmarkedCourseIds: state.bookmarkedCourseIds,
        courseRequests: state.courseRequests,
        placementResult: state.placementResult,
        posts: state.posts,
        upvotedPostIds: state.upvotedPostIds,
        remindedEventIds: state.remindedEventIds,
        toasts,
        login,
        loginAsDemo,
        register,
        logout,
        updateProfile,
        awardXp,
        markReadingCompleted,
        markListeningCompleted,
        saveVocabCard,
        toggleVocabMastered,
        removeVocabCard,
        toggleCourseBookmark,
        enrollCourse,
        submitCourseRequest,
        savePlacementResult,
        createForumPost,
        addForumReply,
        toggleUpvotePost,
        toggleEventReminder,
        showToast,
        dismissToast,
      }}
    >
      {children}

      {/* Floating Toast Container */}
      <div className="fixed bottom-5 right-5 z-[150] flex flex-col gap-2.5 max-w-xs w-full pointer-events-none px-2 sm:px-0">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            onClick={() => dismissToast(toast.id)}
            className={`pointer-events-auto cursor-pointer rounded-2xl px-4 py-3 shadow-2xl border backdrop-blur-md flex items-center gap-3 transition-all animate-in fade-in slide-in-from-bottom-4 duration-300 ${
              toast.type === 'xp'
                ? 'bg-[#003B40]/95 border-cyan-400/40 text-white'
                : toast.type === 'success'
                  ? 'bg-emerald-600/95 border-emerald-400/40 text-white'
                  : toast.type === 'warning'
                    ? 'bg-amber-500/95 border-amber-300/40 text-white'
                    : 'bg-slate-800/95 border-slate-600/40 text-white'
            }`}
          >
            <span className="text-lg shrink-0">
              {toast.type === 'xp' ? '⚡' : toast.type === 'success' ? '✨' : toast.type === 'warning' ? '⚠️' : 'ℹ️'}
            </span>
            <p className="text-xs font-extrabold leading-snug">{toast.message}</p>
          </div>
        ))}
      </div>
    </HLEContext.Provider>
  );
};
