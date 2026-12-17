import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useHLE } from '../context/hleContextDef';
import {
  readingArticles,
  listeningExercises,
  type ArticleVocabWord,
} from '../data/learningData';
import { DAILY_QUESTS, SPRINT_CHALLENGES } from '../data/questsAndAchievements';
import { generateTutorReply } from '../services/aiTutor';
import { playErrorTone, playSuccessChime } from '../utils/soundEffects';
import {
  buildVocabQuizQuestions,
  gradeDictation,
  type DictationGradeResult,
} from '../utils/learningHelpers';
import type { TargetLanguage, TutorMessage, TutorScenario } from '../types/hle';

const CHAT_STORAGE_KEY = 'hle_tutor_messages_v1';

interface BrowserSpeechResultEvent {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

interface BrowserSpeechErrorEvent {
  error: string;
}

interface BrowserSpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: BrowserSpeechResultEvent) => void) | null;
  onerror: ((event: BrowserSpeechErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => BrowserSpeechRecognition;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

function getSpeechLocale(lang: TargetLanguage): string {
  switch (lang) {
    case 'id':
      return 'id-ID';
    case 'ja':
      return 'ja-JP';
    case 'ko':
      return 'ko-KR';
    default:
      return 'en-US';
  }
}

function speakText(text: string, lang: TargetLanguage = 'en', rate = 0.95): SpeechSynthesisUtterance | null {
  if (!('speechSynthesis' in window)) return null;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = getSpeechLocale(lang);
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
  return utterance;
}

// --- SVG ICONS ---
const RobotIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 md:w-6 md:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="8" width="16" height="12" rx="2" />
    <path d="M12 8V4H8" />
    <path d="M2 14h2" />
    <path d="M20 14h2" />
    <path d="M15 13v2" />
    <path d="M9 13v2" />
  </svg>
);

const MicIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <line x1="12" y1="19" x2="12" y2="22" />
  </svg>
);

const BookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const HeadphoneIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
  </svg>
);

const CardsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="14" height="16" rx="2" />
    <path d="M7 3h12a2 2 0 0 1 2 2v14" />
  </svg>
);

const BoltIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const FireIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8.5 14.5A2.5 2.5 0 0011 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 11-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 002.5 2.5z" />
  </svg>
);

const LightningIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 md:w-5 md:h-5" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const VolumeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
  </svg>
);

const SCENARIOS: { id: TutorScenario; labelId: string; labelEn: string; icon: string }[] = [
  { id: 'free', labelId: 'Obrolan Bebas', labelEn: 'Free Chat', icon: '💬' },
  { id: 'interview', labelId: 'Wawancara Kerja', labelEn: 'Job Interview', icon: '💼' },
  { id: 'travel', labelId: 'Travel & Kafe', labelEn: 'Travel & Café', icon: '☕' },
  { id: 'ielts', labelId: 'Simulasi IELTS', labelEn: 'IELTS Speaking', icon: '🎓' },
];

const TARGET_LANGUAGES: { id: TargetLanguage; label: string; flag: string }[] = [
  { id: 'en', label: 'English', flag: '🇬🇧' },
  { id: 'id', label: 'Indonesia', flag: '🇮🇩' },
  { id: 'ja', label: 'Japanese', flag: '🇯🇵' },
  { id: 'ko', label: 'Korean', flag: '🇰🇷' },
];

const QUICK_PROMPTS: Record<TutorScenario, string[]> = {
  free: [
    'Hi Henny! I am practicing my English fluency today.',
    'Yesterday I go to the beach with my friends and eat seafood.',
    'My hobby is building web apps and learning new languages.',
  ],
  interview: [
    'Hello! I am a software engineering student passionate about UI/UX and React.',
    'In my last team project, I led the frontend architecture and API integration.',
    'I handle tight deadlines by prioritizing core tasks early.',
  ],
  travel: [
    'Hi, could I order an iced latte and a blueberry muffin please?',
    'Excuse me, how do I get to the nearest train station from here?',
    'Could you recommend a good local restaurant around this area?',
  ],
  ielts: [
    'I believe AI tutors are helpful because learners can practice anytime without anxiety.',
    'In my opinion, living in a big city offers better career opportunities.',
    'My favorite book taught me to stay resilient when facing difficult challenges.',
  ],
};

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

type ModuleTab = 'percakapan' | 'membaca' | 'mendengarkan' | 'kartu_kata' | 'tantangan';

const LearningPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const isEn = i18n.language === 'en';

  const {
    xp,
    dailyXpEarned,
    user,
    streak,
    level,
    completedReadingIds,
    completedListeningIds,
    savedVocab,
    soundEnabled,
    dailyQuests,
    claimedQuestIds,
    awardXp,
    recordAiTurn,
    recordSprintComplete,
    claimDailyQuest,
    markReadingCompleted,
    markListeningCompleted,
    saveVocabCard,
    toggleVocabMastered,
    removeVocabCard,
    showToast,
  } = useHLE();

  const initialLangParam = searchParams.get('lang') as TargetLanguage | null;
  const courseContextName = searchParams.get('course');
  const tabParam = searchParams.get('tab') as ModuleTab | null;

  const [fallbackModule, setFallbackModule] = useState<ModuleTab>('percakapan');
  const activeModule: ModuleTab =
    tabParam && ['percakapan', 'membaca', 'mendengarkan', 'kartu_kata', 'tantangan'].includes(tabParam)
      ? tabParam
      : fallbackModule;
  const [scenario, setScenario] = useState<TutorScenario>('free');
  const [practiceLang, setPracticeLang] = useState<TargetLanguage>(
    initialLangParam && ['en', 'id', 'ja', 'ko'].includes(initialLangParam)
      ? initialLangParam
      : user.targetLanguage
  );

  // Conversation State (Persisted)
  const [messages, setMessages] = useState<TutorMessage[]>(() => {
    if (!courseContextName) {
      try {
        const saved = localStorage.getItem(CHAT_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as TutorMessage[];
          if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        }
      } catch {
        // Fallback to initial greeting
      }
    }
    return [
      {
        id: 1,
        sender: 'ai',
        text: courseContextName
          ? isEn
            ? `Welcome! Ready to practice for "${courseContextName}"? Type below or tap the mic to start!`
            : `Selamat datang! Siap berlatih untuk kursus "${courseContextName}"? Ketik pesan atau ketuk mikrofon untuk mulai!`
          : isEn
            ? "Hi! I'm Henny, your Hennesey AI Coach. Pick a roleplay scenario above, then speak or type a message—I'll reply and check your grammar!"
            : 'Halo! Saya Henny, Tutor AI Hennesey. Pilih skenario di atas, lalu bicara atau ketik kalimat—saya akan membalas sekaligus memberi koreksi grammar!',
      },
    ];
  });

  useEffect(() => {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-20)));
  }, [messages]);

  const [chatInput, setChatInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [autoSpeakAi, setAutoSpeakAi] = useState(true);

  // Reading State
  const [currentReadingIndex, setCurrentReadingIndex] = useState(0);
  const [readingAnswer, setReadingAnswer] = useState<number | null>(null);
  const [selectedVocab, setSelectedVocab] = useState<ArticleVocabWord | null>(null);

  // Listening State
  const [currentListeningIndex, setCurrentListeningIndex] = useState(0);
  const [listeningAnswer, setListeningAnswer] = useState<number | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<0.8 | 1 | 1.2>(1);
  const [audioElapsed, setAudioElapsed] = useState(0);
  const [listeningMode, setListeningMode] = useState<'quiz' | 'dictation'>('quiz');
  const [dictationInput, setDictationInput] = useState('');
  const [dictationResult, setDictationResult] = useState<DictationGradeResult | null>(null);
  const [completedDictationIds, setCompletedDictationIds] = useState<number[]>([]);

  // Flashcards State
  const [flashcardIdx, setFlashcardIdx] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [vocabFilter, setVocabFilter] = useState<'all' | 'learning' | 'mastered'>('all');
  const [vocabMode, setVocabMode] = useState<'cards' | 'quiz'>('cards');
  const [vocabQuizIdx, setVocabQuizIdx] = useState(0);
  const [vocabQuizPick, setVocabQuizPick] = useState<string | null>(null);
  const [vocabQuizScore, setVocabQuizScore] = useState(0);
  const [vocabQuizDone, setVocabQuizDone] = useState(false);
  const [showAddVocabForm, setShowAddVocabForm] = useState(false);
  const [customWord, setCustomWord] = useState('');
  const [customMeaning, setCustomMeaning] = useState('');
  const [customExample, setCustomExample] = useState('');
  const [pronounceState, setPronounceState] = useState<'idle' | 'listening' | 'matched' | 'retry'>('idle');
  const [heardWord, setHeardWord] = useState('');

  // Sprint Drill State
  const [sprintPhase, setSprintPhase] = useState<'ready' | 'playing' | 'summary'>('ready');
  const [sprintRoundIdx, setSprintRoundIdx] = useState(0);
  const [sprintTimeLeft, setSprintTimeLeft] = useState(60);
  const [sprintCombo, setSprintCombo] = useState(0);
  const [sprintBestCombo, setSprintBestCombo] = useState(0);
  const [sprintCorrectCount, setSprintCorrectCount] = useState(0);
  const [sprintScoreXp, setSprintScoreXp] = useState(0);
  const [pickedTokenIndices, setPickedTokenIndices] = useState<number[]>([]);
  const [selectedFillOption, setSelectedFillOption] = useState<string | null>(null);
  const [sprintFeedback, setSprintFeedback] = useState<{ isCorrect: boolean; note: string } | null>(null);

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const audioTimerRef = useRef<number | null>(null);

  const speechSupported = Boolean(getSpeechRecognitionCtor());

  const stopAudioPlayback = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (audioTimerRef.current !== null) {
      window.clearInterval(audioTimerRef.current);
      audioTimerRef.current = null;
    }
    setIsPlayingAudio(false);
  }, []);

  useEffect(() => {
    return () => {
      stopAudioPlayback();
    };
  }, [stopAudioPlayback]);

  useEffect(() => {
    if (activeModule === 'percakapan' && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isAiTyping, activeModule]);

  // Sprint Timer Effect
  const finishSprintRound = useCallback(
    (finalCorrect: number, finalBestCombo: number, finalXp: number) => {
      setSprintPhase('summary');
      recordSprintComplete(finalCorrect, finalBestCombo, finalXp);
    },
    [recordSprintComplete]
  );

  useEffect(() => {
    if (sprintPhase !== 'playing' || activeModule !== 'tantangan') return;
    const timer = window.setInterval(() => {
      setSprintTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          finishSprintRound(sprintCorrectCount, sprintBestCombo, sprintScoreXp);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [sprintPhase, activeModule, sprintCorrectCount, sprintBestCombo, sprintScoreXp, finishSprintRound]);

  const handleUserSpeak = useCallback(
    async (rawText: string) => {
      const cleanText = rawText.trim();
      if (!cleanText || isAiTyping) return;

      const userMsg: TutorMessage = {
        id: Date.now(),
        sender: 'user',
        text: cleanText,
      };

      const nextHistory = [...messages, userMsg];
      setMessages(nextHistory);
      setChatInput('');
      setIsAiTyping(true);

      const evaluation = await generateTutorReply({
        userMessage: cleanText,
        history: nextHistory,
        scenario,
        targetLanguage: practiceLang,
        uiLanguage: isEn ? 'en' : 'id',
      });

      const aiMsg: TutorMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        text: evaluation.reply,
        grammarTip: evaluation.grammarTip,
        grammarStatus: evaluation.grammarStatus,
        betterWay: evaluation.betterWay,
        vocabSuggestion: evaluation.vocabSuggestion,
        xpAwarded: evaluation.xpAwarded,
        source: evaluation.source,
      };

      setIsAiTyping(false);
      setMessages((prev) => [...prev, aiMsg]);
      awardXp(evaluation.xpAwarded, isEn ? 'AI Conversation Turn' : 'Sesi Tutor AI', 'speaking');
      recordAiTurn();

      if (autoSpeakAi) {
        speakText(evaluation.reply, practiceLang === 'id' ? 'id' : 'en', 0.96);
      }
    },
    [isAiTyping, messages, scenario, practiceLang, isEn, awardXp, recordAiTurn, autoSpeakAi]
  );

  const handleUserSpeakRef = useRef(handleUserSpeak);
  useEffect(() => {
    handleUserSpeakRef.current = handleUserSpeak;
  }, [handleUserSpeak]);

  useEffect(() => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) return;
    const recognition = new Ctor();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = getSpeechLocale(practiceLang);

    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript;
      if (transcript) {
        void handleUserSpeakRef.current(transcript);
      }
    };

    recognition.onerror = () => {
      setIsRecording(false);
      showToast(
        isEn
          ? 'Could not capture audio. Try typing or check mic permissions.'
          : 'Suara tidak tertangkap. Coba ketik pesan atau cek izin mikrofon.',
        'warning'
      );
    };

    recognition.onend = () => {
      setIsRecording(false);
    };

    recognitionRef.current = recognition;

    return () => {
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
    };
  }, [practiceLang, isEn, showToast]);

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      showToast(
        isEn
          ? 'Voice input works best in Chrome/Edge. You can still type below!'
          : 'Input suara optimal di Chrome/Edge. Anda tetap bisa mengetik di bawah!',
        'info'
      );
      return;
    }
    if (isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    } else {
      try {
        recognitionRef.current.lang = getSpeechLocale(practiceLang);
        recognitionRef.current.start();
        setIsRecording(true);
      } catch {
        setIsRecording(false);
        showToast(isEn ? 'Microphone busy. Please try again.' : 'Mikrofon sedang sibuk. Coba lagi.', 'warning');
      }
    }
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void handleUserSpeak(chatInput);
  };

  const handleResetChat = () => {
    stopAudioPlayback();
    setMessages([
      {
        id: Date.now(),
        sender: 'ai',
        text: isEn
          ? `New ${SCENARIOS.find((s) => s.id === scenario)?.labelEn} session started! Go ahead and say your first line.`
          : `Sesi ${SCENARIOS.find((s) => s.id === scenario)?.labelId} baru dimulai! Silakan ucapkan atau ketik kalimat pertamamu.`,
      },
    ]);
  };

  // --- LISTENING AUDIO CONTROLS ---
  const currentListening = listeningExercises[currentListeningIndex];
  const adjustedDuration = Math.max(8, Math.round(currentListening.estimatedSeconds / playbackSpeed));

  const toggleListeningAudio = () => {
    if (isPlayingAudio) {
      stopAudioPlayback();
      return;
    }

    setAudioElapsed(0);
    setIsPlayingAudio(true);

    const startTime = Date.now();
    audioTimerRef.current = window.setInterval(() => {
      const secs = (Date.now() - startTime) / 1000;
      if (secs >= adjustedDuration) {
        stopAudioPlayback();
        setAudioElapsed(adjustedDuration);
      } else {
        setAudioElapsed(secs);
      }
    }, 250);

    const utterance = speakText(currentListening.transcript, 'en', playbackSpeed);
    if (utterance) {
      utterance.onend = () => {
        stopAudioPlayback();
        setAudioElapsed(adjustedDuration);
      };
      utterance.onerror = () => {
        stopAudioPlayback();
      };
    }
  };

  const handleSelectReadingArticle = (index: number) => {
    setCurrentReadingIndex(index);
    setReadingAnswer(null);
    setSelectedVocab(null);
  };

  const handleSelectListeningExercise = (index: number) => {
    stopAudioPlayback();
    setAudioElapsed(0);
    setCurrentListeningIndex(index);
    setListeningAnswer(null);
    setShowTranscript(false);
    setDictationInput('');
    setDictationResult(null);
  };

  const handleCheckDictation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dictationInput.trim()) return;
    const res = gradeDictation(dictationInput, currentListening.dictationSentence);
    setDictationResult(res);
    if (res.accuracy >= 80) {
      const alreadyDone = completedDictationIds.includes(currentListening.id);
      if (!alreadyDone) {
        setCompletedDictationIds((prev) => [...prev, currentListening.id]);
        awardXp(20, `Dictation "${currentListening.title}" (${res.accuracy}%)`, 'listening');
      } else {
        playSuccessChime(soundEnabled);
        showToast(isEn ? `Great accuracy (${res.accuracy}%)!` : `Akurasi bagus (${res.accuracy}%)!`, 'success');
      }
    } else {
      playErrorTone(soundEnabled);
    }
  };

  const handleModuleSwitch = (nextMod: ModuleTab) => {
    stopAudioPlayback();
    setFallbackModule(nextMod);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('tab', nextMod);
    setSearchParams(nextParams, { replace: true });
  };

  const handleCheckFlashcardPronunciation = (targetWord: string) => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      showToast(
        isEn ? 'Pronunciation mic check works in Chrome/Edge.' : 'Uji pelafalan suara optimal di Chrome/Edge.',
        'info'
      );
      return;
    }
    const rec = new Ctor();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = 'en-US';
    setPronounceState('listening');
    setHeardWord('');

    rec.onresult = (ev) => {
      const spoken = ev.results[0]?.[0]?.transcript?.trim() ?? '';
      setHeardWord(spoken);
      const cleanTarget = targetWord.toLowerCase().replace(/[^a-z\s]/g, '').trim();
      const cleanSpoken = spoken.toLowerCase();
      if (cleanTarget && cleanSpoken.includes(cleanTarget.split(' ')[0])) {
        setPronounceState('matched');
        awardXp(10, `Pelafalan "${targetWord}"`, 'vocabulary');
      } else {
        playErrorTone(soundEnabled);
        setPronounceState('retry');
      }
    };

    rec.onerror = () => {
      setPronounceState('idle');
      showToast(isEn ? 'Could not hear audio. Check mic permission.' : 'Suara tidak terdengar. Cek izin mikrofon.', 'warning');
    };

    try {
      rec.start();
    } catch {
      setPronounceState('idle');
    }
  };

  const handleAddCustomVocab = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customWord.trim() || !customMeaning.trim()) return;
    saveVocabCard({
      word: customWord.trim(),
      meaningId: customMeaning.trim(),
      meaningEn: customMeaning.trim(),
      phonetic: '/custom/',
      partOfSpeech: 'custom',
      example: customExample.trim() || `I am practicing the word "${customWord.trim()}" today.`,
      language: 'en',
    });
    setCustomWord('');
    setCustomMeaning('');
    setCustomExample('');
    setShowAddVocabForm(false);
  };

  // --- SPRINT DRILL HANDLERS ---
  const startSprint = () => {
    setSprintRoundIdx(0);
    setSprintTimeLeft(60);
    setSprintCombo(0);
    setSprintBestCombo(0);
    setSprintCorrectCount(0);
    setSprintScoreXp(0);
    setPickedTokenIndices([]);
    setSelectedFillOption(null);
    setSprintFeedback(null);
    setSprintPhase('playing');
  };

  const activeChallenge = SPRINT_CHALLENGES[sprintRoundIdx];

  const evaluateSprintAnswer = () => {
    if (!activeChallenge || sprintFeedback) return;
    let isCorrect = false;

    if (activeChallenge.mode === 'scramble' && activeChallenge.tokens && activeChallenge.targetSentence) {
      const built = pickedTokenIndices.map((idx) => activeChallenge.tokens?.[idx] ?? '').join(' ');
      isCorrect = built === activeChallenge.targetSentence;
    } else if (activeChallenge.mode === 'fill') {
      isCorrect = selectedFillOption === activeChallenge.correctOption;
    }

    if (isCorrect) {
      playSuccessChime(soundEnabled);
      const nextCombo = sprintCombo + 1;
      const earned = 10 + Math.min(15, nextCombo * 3);
      setSprintCombo(nextCombo);
      setSprintBestCombo((b) => Math.max(b, nextCombo));
      setSprintCorrectCount((c) => c + 1);
      setSprintScoreXp((x) => x + earned);
      setSprintFeedback({
        isCorrect: true,
        note: `${isEn ? 'Awesome!' : 'Mantap!'} (+${earned} XP • Combo x${nextCombo}) ${
          isEn ? activeChallenge.explanationEn : activeChallenge.explanationId
        }`,
      });
    } else {
      playErrorTone(soundEnabled);
      setSprintCombo(0);
      setSprintFeedback({
        isCorrect: false,
        note: isEn ? activeChallenge.explanationEn : activeChallenge.explanationId,
      });
    }
  };

  const nextSprintChallenge = () => {
    if (sprintRoundIdx + 1 >= SPRINT_CHALLENGES.length) {
      finishSprintRound(sprintCorrectCount, sprintBestCombo, sprintScoreXp);
    } else {
      setSprintRoundIdx((i) => i + 1);
      setPickedTokenIndices([]);
      setSelectedFillOption(null);
      setSprintFeedback(null);
    }
  };

  const currentReading = readingArticles[currentReadingIndex];
  const dailyGoalPercent = Math.min(100, Math.round((dailyXpEarned / Math.max(1, user.dailyGoalXp)) * 100));
  const filteredVocab = savedVocab.filter((card) => {
    if (vocabFilter === 'learning') return !card.mastered;
    if (vocabFilter === 'mastered') return card.mastered;
    return true;
  });
  const vocabQuizQuestions = useMemo(
    () => buildVocabQuizQuestions(savedVocab, isEn, 4),
    [savedVocab, isEn]
  );
  const safeFlashcardIndex = filteredVocab.length > 0 ? flashcardIdx % filteredVocab.length : 0;
  const activeCard = filteredVocab[safeFlashcardIndex] ?? null;
  const masteredCount = savedVocab.filter((c) => c.mastered).length;

  return (
    <div className="bg-[#F8FAFC] min-h-screen pt-24 pb-24 lg:pb-12 font-sans selection:bg-cyan-200 selection:text-cyan-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* SIDEBAR KIRI */}
          <aside className="hidden lg:block lg:col-span-1 space-y-6">
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100">
              <h3 className="font-extrabold text-slate-800 text-lg mb-4">{t('module_title')}</h3>

              <nav className="flex flex-col gap-2">
                <button
                  onClick={() => handleModuleSwitch('percakapan')}
                  className={`flex items-center justify-between px-4 py-3.5 font-bold rounded-xl transition-all text-left border ${
                    activeModule === 'percakapan'
                      ? 'bg-cyan-50 text-[#007074] border-cyan-100 shadow-sm'
                      : 'text-slate-500 hover:bg-slate-50 border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <MicIcon /> {t('mod_conversation')}
                  </span>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">AI</span>
                </button>

                <button
                  onClick={() => handleModuleSwitch('membaca')}
                  className={`flex items-center justify-between px-4 py-3.5 font-bold rounded-xl transition-all text-left border ${
                    activeModule === 'membaca'
                      ? 'bg-cyan-50 text-[#007074] border-cyan-100 shadow-sm'
                      : 'text-slate-500 hover:bg-slate-50 border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <BookIcon /> {t('mod_reading')}
                  </span>
                  <span className="text-[11px] font-extrabold text-slate-400">
                    {completedReadingIds.length}/{readingArticles.length}
                  </span>
                </button>

                <button
                  onClick={() => handleModuleSwitch('mendengarkan')}
                  className={`flex items-center justify-between px-4 py-3.5 font-bold rounded-xl transition-all text-left border ${
                    activeModule === 'mendengarkan'
                      ? 'bg-cyan-50 text-[#007074] border-cyan-100 shadow-sm'
                      : 'text-slate-500 hover:bg-slate-50 border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <HeadphoneIcon /> {t('mod_listening')}
                  </span>
                  <span className="text-[11px] font-extrabold text-slate-400">
                    {completedListeningIds.length}/{listeningExercises.length}
                  </span>
                </button>

                <button
                  onClick={() => handleModuleSwitch('kartu_kata')}
                  className={`flex items-center justify-between px-4 py-3.5 font-bold rounded-xl transition-all text-left border ${
                    activeModule === 'kartu_kata'
                      ? 'bg-cyan-50 text-[#007074] border-cyan-100 shadow-sm'
                      : 'text-slate-500 hover:bg-slate-50 border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <CardsIcon /> {t('mod_flashcards')}
                  </span>
                  <span className="text-[11px] font-extrabold text-cyan-700 bg-cyan-100 px-2 py-0.5 rounded-full">
                    {savedVocab.length}
                  </span>
                </button>

                <button
                  onClick={() => handleModuleSwitch('tantangan')}
                  className={`flex items-center justify-between px-4 py-3.5 font-bold rounded-xl transition-all text-left border ${
                    activeModule === 'tantangan'
                      ? 'bg-amber-50 text-amber-700 border-amber-200 shadow-sm'
                      : 'text-slate-500 hover:bg-slate-50 border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <BoltIcon /> {t('mod_sprint')}
                  </span>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">HOT</span>
                </button>
              </nav>

              <div className="mt-7 pt-6 border-t border-slate-100">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">{t('progress_title')}</h4>
                  <span className="text-[11px] font-black text-[#007074] bg-cyan-50 px-2.5 py-0.5 rounded-full">
                    Lvl {level} • {user.cefrLevel}
                  </span>
                </div>

                <div className="bg-gradient-to-r from-orange-400 to-rose-500 rounded-xl p-3.5 text-white shadow-md shadow-orange-500/20 flex items-center justify-between mb-2.5">
                  <span className="font-bold text-sm flex items-center gap-2">
                    <FireIcon /> {t('streak_daily')}
                  </span>
                  <span className="font-extrabold text-xl">{streak}</span>
                </div>

                <div className="bg-gradient-to-r from-cyan-500 to-[#007074] rounded-xl p-3.5 text-white shadow-md shadow-teal-500/20 flex items-center justify-between mb-3.5">
                  <span className="font-bold text-sm flex items-center gap-2">
                    <LightningIcon /> {t('total_xp')}
                  </span>
                  <span className="font-extrabold text-xl transition-all">{xp.toLocaleString()}</span>
                </div>

                <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100">
                  <div className="flex justify-between items-center text-[11px] font-extrabold text-slate-600 mb-2">
                    <span>{t('daily_goal')}</span>
                    <span className="text-[#007074]">
                      {dailyXpEarned} / {user.dailyGoalXp} XP
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-full transition-all duration-500"
                      style={{ width: `${dailyGoalPercent}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* DAILY QUESTS CARD */}
            <div className="bg-white rounded-[2rem] p-5 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
                  <span>🎯</span> {isEn ? 'Daily Quests' : 'Misi Harian'}
                </h4>
                <span className="text-[10px] font-black text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                  +{DAILY_QUESTS.reduce((s, q) => s + q.rewardXp, 0)} XP
                </span>
              </div>

              <div className="space-y-3">
                {DAILY_QUESTS.map((q) => {
                  const curr = q.getCurrent(dailyQuests);
                  const done = curr >= q.target;
                  const claimed = claimedQuestIds.includes(q.id);
                  const pct = Math.min(100, Math.round((curr / q.target) * 100));

                  return (
                    <div key={q.id} className="bg-slate-50 rounded-2xl p-3 border border-slate-100">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <p className="text-xs font-extrabold text-slate-700 leading-snug">
                          {isEn ? q.titleEn : q.titleId}
                        </p>
                        <span className="text-[10px] font-black text-[#007074] shrink-0">
                          {curr}/{q.target}
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mb-2">
                        <div
                          className={`h-full transition-all duration-500 ${done ? 'bg-emerald-500' : 'bg-cyan-500'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      {done && (
                        <button
                          onClick={() => claimDailyQuest(q.id)}
                          disabled={claimed}
                          className={`w-full py-1.5 rounded-lg text-[11px] font-extrabold transition-colors ${
                            claimed
                              ? 'bg-emerald-100 text-emerald-700 cursor-default'
                              : 'bg-amber-400 hover:bg-amber-500 text-slate-900 shadow-sm'
                          }`}
                        >
                          {claimed
                            ? isEn
                              ? '✓ Claimed'
                              : '✓ Sudah Diklaim'
                            : isEn
                              ? `Claim +${q.rewardXp} XP`
                              : `Klaim +${q.rewardXp} XP`}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* MAIN LEARNING PANEL */}
          <main className="col-span-1 lg:col-span-3 flex flex-col min-h-[calc(100vh-8rem)] lg:h-[calc(100vh-8.5rem)] bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden relative">
            {/* TOP HEADER */}
            <div className="bg-white p-4 lg:p-6 flex flex-wrap justify-between items-center gap-3 z-10 shrink-0 border-b border-slate-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-50 to-cyan-100 border border-cyan-200 text-[#007074] rounded-full flex items-center justify-center shrink-0">
                  {activeModule === 'percakapan' && <RobotIcon />}
                  {activeModule === 'membaca' && <BookIcon />}
                  {activeModule === 'mendengarkan' && <HeadphoneIcon />}
                  {activeModule === 'kartu_kata' && <CardsIcon />}
                  {activeModule === 'tantangan' && <BoltIcon />}
                </div>
                <div>
                  <h2 className="font-extrabold text-slate-800 text-lg leading-tight">
                    {activeModule === 'percakapan' && t('ai_tutor_header')}
                    {activeModule === 'membaca' && t('reading_header')}
                    {activeModule === 'mendengarkan' && t('listening_header')}
                    {activeModule === 'kartu_kata' && t('flashcards_header')}
                    {activeModule === 'tantangan' && t('sprint_header')}
                  </h2>
                  <p className="text-xs font-bold text-slate-400 mt-0.5">
                    {activeModule === 'percakapan' && (
                      <span className="text-emerald-600 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        {t('status_ready')}
                      </span>
                    )}
                    {activeModule === 'membaca' && `${currentReading.level} • ${currentReading.title}`}
                    {activeModule === 'mendengarkan' && `${currentListening.level} • ${currentListening.title}`}
                    {activeModule === 'kartu_kata' &&
                      (isEn ? `${masteredCount} of ${savedVocab.length} mastered` : `${masteredCount} dari ${savedVocab.length} kata dikuasai`)}
                    {activeModule === 'tantangan' &&
                      (isEn ? 'Build sentences & test grammar before time runs out!' : 'Susun kalimat & uji grammar sebelum waktu habis!')}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {activeModule === 'percakapan' && (
                  <>
                    <button
                      onClick={() => setAutoSpeakAi((v) => !v)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all flex items-center gap-1.5 ${
                        autoSpeakAi ? 'bg-cyan-50 text-[#007074] border-cyan-200' : 'bg-slate-50 text-slate-500 border-slate-200'
                      }`}
                    >
                      <VolumeIcon />
                      <span className="hidden sm:inline">{autoSpeakAi ? 'Voice ON' : 'Muted'}</span>
                    </button>
                    <button
                      onClick={handleResetChat}
                      className="px-3 py-1.5 rounded-xl text-xs font-extrabold bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 transition-colors"
                    >
                      {isEn ? 'New Chat' : 'Reset'}
                    </button>
                  </>
                )}

                <div className="lg:hidden flex items-center gap-1.5">
                  <span className="font-extrabold text-orange-500 text-[11px] bg-orange-50 px-2.5 py-1 rounded-lg flex items-center gap-1">
                    <FireIcon /> {streak}
                  </span>
                  <span className="font-extrabold text-[#007074] text-[11px] bg-cyan-50 px-2.5 py-1 rounded-lg flex items-center gap-1">
                    <LightningIcon /> {xp.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* MOBILE MODULE TABS */}
            <div className="lg:hidden bg-white flex overflow-x-auto border-b border-slate-100 shrink-0 shadow-sm z-10">
              {(
                [
                  { id: 'percakapan', label: t('mod_conversation'), icon: <MicIcon /> },
                  { id: 'membaca', label: t('mod_reading'), icon: <BookIcon /> },
                  { id: 'mendengarkan', label: t('mod_listening'), icon: <HeadphoneIcon /> },
                  { id: 'kartu_kata', label: t('mod_flashcards'), icon: <CardsIcon /> },
                  { id: 'tantangan', label: t('mod_sprint'), icon: <BoltIcon /> },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleModuleSwitch(tab.id)}
                  className={`shrink-0 flex items-center gap-2 px-4 py-3 text-xs font-extrabold transition-all border-b-[3px] ${
                    activeModule === tab.id
                      ? 'border-[#007074] text-[#007074] bg-cyan-50/50'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* ==================================================== */}
            {/* 1. MODULE: AI CONVERSATION TUTOR                     */}
            {/* ==================================================== */}
            {activeModule === 'percakapan' && (
              <>
                <div className="bg-slate-50/90 border-b border-slate-100 px-4 py-3 flex flex-wrap items-center justify-between gap-2 shrink-0">
                  <div className="flex flex-wrap gap-1.5">
                    {SCENARIOS.map((sc) => (
                      <button
                        key={sc.id}
                        onClick={() => setScenario(sc.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                          scenario === sc.id
                            ? 'bg-[#003B40] text-white shadow-sm'
                            : 'bg-white text-slate-600 border border-slate-200 hover:border-cyan-300'
                        }`}
                      >
                        <span>{sc.icon}</span>
                        <span>{isEn ? sc.labelEn : sc.labelId}</span>
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl p-1">
                    {TARGET_LANGUAGES.map((lang) => (
                      <button
                        key={lang.id}
                        onClick={() => setPracticeLang(lang.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all ${
                          practiceLang === lang.id ? 'bg-cyan-50 text-[#007074]' : 'text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        {lang.flag} {lang.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-5 bg-slate-50/50">
                  {messages.map((msg) => (
                    <div key={msg.id} className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                      <div className={`flex items-start max-w-[90%] md:max-w-[78%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                        {msg.sender === 'ai' && (
                          <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center text-[#007074] shrink-0 mr-3 mt-1">
                            <RobotIcon />
                          </div>
                        )}
                        <div
                          className={`p-4 rounded-2xl ${
                            msg.sender === 'user'
                              ? 'bg-[#007074] text-white rounded-tr-sm shadow-md'
                              : 'bg-white border border-slate-200 text-slate-700 rounded-tl-sm shadow-sm'
                          }`}
                        >
                          <p className="text-sm lg:text-base leading-relaxed font-medium">{msg.text}</p>

                          {msg.sender === 'ai' && (msg.grammarTip || msg.vocabSuggestion || msg.id !== 1) && (
                            <div className="mt-3 pt-3 border-t border-slate-100 space-y-2.5">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <button
                                  onClick={() => speakText(msg.text, practiceLang === 'id' ? 'id' : 'en', 0.95)}
                                  className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-[#007074] hover:bg-cyan-50 px-2.5 py-1 rounded-lg transition-colors"
                                >
                                  <VolumeIcon /> {isEn ? 'Listen' : 'Dengarkan'}
                                </button>
                                {msg.source && (
                                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                                    {msg.source === 'gemini' ? '✨ Gemini AI' : '⚡ Smart Coach'}
                                    {msg.xpAwarded ? ` • +${msg.xpAwarded} XP` : ''}
                                  </span>
                                )}
                              </div>

                              {msg.grammarTip && (
                                <div
                                  className={`p-2.5 rounded-xl text-xs font-medium border ${
                                    msg.grammarStatus === 'improved'
                                      ? 'bg-amber-50/80 border-amber-200 text-amber-900'
                                      : 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                                  }`}
                                >
                                  <span className="font-extrabold">
                                    {msg.grammarStatus === 'improved'
                                      ? isEn
                                        ? '💡 Grammar Tip: '
                                        : '💡 Saran Grammar: '
                                      : isEn
                                        ? '✓ Great Job: '
                                        : '✓ Keren: '}
                                  </span>
                                  {msg.grammarTip}
                                  {msg.betterWay && (
                                    <p className="mt-1 font-bold text-[#003B40]">
                                      {isEn ? 'More natural:' : 'Lebih natural:'} &ldquo;{msg.betterWay}&rdquo;
                                    </p>
                                  )}
                                </div>
                              )}

                              {msg.vocabSuggestion && (
                                <div className="flex items-center justify-between gap-2 bg-cyan-50/60 border border-cyan-100 rounded-xl px-3 py-2">
                                  <div className="text-xs">
                                    <span className="font-extrabold text-[#007074]">{msg.vocabSuggestion.word}</span>
                                    <span className="text-slate-400 mx-1.5">•</span>
                                    <span className="text-slate-600 font-medium">
                                      {isEn ? msg.vocabSuggestion.meaningEn : msg.vocabSuggestion.meaningId}
                                    </span>
                                  </div>
                                  <button
                                    onClick={() =>
                                      msg.vocabSuggestion &&
                                      saveVocabCard({
                                        ...msg.vocabSuggestion,
                                        language: practiceLang,
                                      })
                                    }
                                    className="shrink-0 text-[11px] font-extrabold bg-[#007074] hover:bg-[#005C60] text-white px-2.5 py-1 rounded-lg transition-colors"
                                  >
                                    + {isEn ? 'Save' : 'Simpan'}
                                  </button>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  {isAiTyping && (
                    <div className="flex justify-start">
                      <div className="w-8 h-8 rounded-full bg-cyan-100 flex items-center justify-center text-[#007074] shrink-0 mr-3 mt-1">
                        <RobotIcon />
                      </div>
                      <div className="bg-white border border-slate-200 p-4 rounded-2xl rounded-tl-sm shadow-sm flex gap-1.5 items-center">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-white p-3 lg:p-4 border-t border-slate-100 shrink-0 space-y-3">
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {QUICK_PROMPTS[scenario].map((sample, idx) => (
                      <button
                        key={idx}
                        type="button"
                        disabled={isAiTyping}
                        onClick={() => void handleUserSpeak(sample)}
                        className="shrink-0 text-xs font-bold bg-slate-50 hover:bg-cyan-50 text-slate-600 hover:text-[#007074] border border-slate-200 hover:border-cyan-200 px-3 py-1.5 rounded-full transition-colors disabled:opacity-50"
                      >
                        ✨ &ldquo;{sample.slice(0, 42)}...&rdquo;
                      </button>
                    ))}
                  </div>

                  <form onSubmit={handleChatSubmit} className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={toggleRecording}
                      disabled={isAiTyping}
                      title={speechSupported ? (isRecording ? t('mic_listening') : t('mic_idle')) : 'Voice mic'}
                      className={`relative w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all shadow-md active:scale-95 ${
                        isRecording
                          ? 'bg-red-500 text-white animate-pulse shadow-red-500/30'
                          : 'bg-gradient-to-b from-cyan-400 to-[#007074] text-white shadow-teal-900/20'
                      } ${isAiTyping ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {isRecording ? (
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <rect x="6" y="6" width="12" height="12" rx="2" />
                        </svg>
                      ) : (
                        <MicIcon />
                      )}
                    </button>

                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      disabled={isAiTyping}
                      placeholder={
                        isRecording
                          ? t('mic_listening')
                          : isEn
                            ? 'Type a sentence or tap the mic to speak...'
                            : 'Ketik kalimatmu atau ketuk mikrofon untuk berbicara...'
                      }
                      className="flex-1 bg-slate-50 border border-slate-200 focus:border-[#007074] focus:bg-white rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 outline-none transition-all"
                    />

                    <button
                      type="submit"
                      disabled={isAiTyping || !chatInput.trim()}
                      className="px-5 h-12 rounded-2xl bg-[#007074] hover:bg-[#005C60] disabled:bg-slate-200 disabled:text-slate-400 text-white font-extrabold text-sm transition-all shadow-sm active:scale-95 shrink-0"
                    >
                      {isEn ? 'Send' : 'Kirim'}
                    </button>
                  </form>
                </div>
              </>
            )}

            {/* ==================================================== */}
            {/* 2. MODULE: READING COMPREHENSION                     */}
            {/* ==================================================== */}
            {activeModule === 'membaca' && (
              <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-slate-50/50">
                <div className="max-w-2xl mx-auto">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {readingArticles.map((art, idx) => {
                      const done = completedReadingIds.includes(art.id);
                      return (
                        <button
                          key={art.id}
                          onClick={() => handleSelectReadingArticle(idx)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all flex items-center gap-1.5 ${
                            currentReadingIndex === idx
                              ? 'bg-[#007074] text-white border-[#007074] shadow-sm'
                              : 'bg-white text-slate-600 border-slate-200 hover:border-cyan-300'
                          }`}
                        >
                          <span>{art.level}</span>
                          <span>• {art.title}</span>
                          {done && <span className="text-emerald-300">✓</span>}
                        </button>
                      );
                    })}
                  </div>

                  <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-slate-200 mb-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="bg-cyan-100 text-[#007074] text-[10px] font-extrabold px-3 py-1 rounded-md uppercase tracking-wider">
                        {isEn ? currentReading.tagEn : currentReading.tagId}
                      </span>
                      <button
                        onClick={() =>
                          speakText(
                            currentReading.paragraphs.map((p) => p.map((s) => s.text).join('')).join(' '),
                            'en',
                            0.95
                          )
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#007074] bg-cyan-50 hover:bg-cyan-100 px-3 py-1.5 rounded-xl transition-colors"
                      >
                        <VolumeIcon /> {isEn ? 'Read Aloud' : 'Bacakan Teks'}
                      </button>
                    </div>

                    <h3 className="text-2xl font-extrabold text-slate-800 mb-2">{currentReading.title}</h3>
                    <p className="text-xs font-bold text-slate-400 mb-5">
                      {isEn
                        ? 'Tip: Click any highlighted teal word to inspect meaning & save to flashcards.'
                        : 'Tips: Klik kata berwarna teal untuk melihat arti, pelafalan, dan simpan ke Kartu Kata.'}
                    </p>

                    <div className="space-y-4">
                      {currentReading.paragraphs.map((para, pIdx) => (
                        <p key={pIdx} className="text-slate-600 leading-relaxed font-medium text-sm md:text-base">
                          {para.map((segment, sIdx) =>
                            segment.vocab ? (
                              <button
                                key={sIdx}
                                type="button"
                                onClick={() => {
                                  setSelectedVocab(segment.vocab ?? null);
                                  speakText(segment.vocab?.word ?? '', 'en', 0.9);
                                }}
                                className={`font-extrabold px-1 rounded-md transition-colors cursor-pointer ${
                                  selectedVocab?.word === segment.vocab.word
                                    ? 'bg-[#007074] text-white'
                                    : 'text-[#007074] bg-cyan-50 hover:bg-cyan-100 underline decoration-cyan-300'
                                }`}
                              >
                                {segment.text}
                              </button>
                            ) : (
                              <React.Fragment key={sIdx}>{segment.text}</React.Fragment>
                            )
                          )}
                        </p>
                      ))}
                    </div>

                    {selectedVocab && (
                      <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-cyan-50 to-teal-50 border border-cyan-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-lg font-extrabold text-[#003B40]">{selectedVocab.word}</span>
                            <span className="text-xs font-bold text-slate-500">{selectedVocab.phonetic}</span>
                            <span className="text-[10px] font-black uppercase bg-white text-[#007074] px-2 py-0.5 rounded-md border border-cyan-100">
                              {selectedVocab.partOfSpeech}
                            </span>
                          </div>
                          <p className="text-sm font-bold text-slate-700">
                            {isEn ? selectedVocab.meaningEn : selectedVocab.meaningId}
                          </p>
                          <p className="text-xs text-slate-500 italic mt-1">&ldquo;{selectedVocab.example}&rdquo;</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => speakText(selectedVocab.word, 'en', 0.85)}
                            className="p-2.5 rounded-xl bg-white border border-cyan-200 text-[#007074] hover:bg-cyan-100 transition-colors"
                          >
                            <VolumeIcon />
                          </button>
                          <button
                            onClick={() =>
                              saveVocabCard({
                                word: selectedVocab.word,
                                meaningId: selectedVocab.meaningId,
                                meaningEn: selectedVocab.meaningEn,
                                phonetic: selectedVocab.phonetic,
                                partOfSpeech: selectedVocab.partOfSpeech,
                                example: selectedVocab.example,
                                language: 'en',
                              })
                            }
                            className="px-4 py-2.5 rounded-xl bg-[#007074] hover:bg-[#005C60] text-white text-xs font-extrabold transition-colors shadow-sm"
                          >
                            + {isEn ? 'Save Flashcard' : 'Simpan Kartu'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
                    <h4 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2">
                      <span className="text-orange-500">❓</span>
                      {t('quiz_reading_title')}
                    </h4>
                    <p className="text-sm font-bold text-slate-600 mb-4">{currentReading.question}</p>
                    <div className="space-y-3">
                      {currentReading.options.map((option, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            if (readingAnswer === null) {
                              setReadingAnswer(idx);
                              markReadingCompleted(currentReading.id, idx === currentReading.correctAnswerIndex);
                            }
                          }}
                          className={`w-full text-left px-5 py-3 rounded-xl border-2 font-bold transition-all text-sm ${
                            readingAnswer !== null
                              ? idx === currentReading.correctAnswerIndex
                                ? 'border-green-500 bg-green-50 text-green-700'
                                : readingAnswer === idx
                                  ? 'border-red-500 bg-red-50 text-red-700'
                                  : 'border-slate-100 text-slate-400'
                              : 'border-slate-100 hover:border-cyan-300 text-slate-600'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                    {readingAnswer !== null && (
                      <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                        <p
                          className={`text-sm font-extrabold ${
                            readingAnswer === currentReading.correctAnswerIndex ? 'text-green-600' : 'text-red-500'
                          }`}
                        >
                          {readingAnswer === currentReading.correctAnswerIndex
                            ? isEn
                              ? 'Correct! Great comprehension.'
                              : 'Jawaban Benar! Pemahaman sangat bagus.'
                            : t('quiz_reading_wrong')}
                        </p>
                        <p className="text-xs font-medium text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100">
                          {isEn ? currentReading.explanationEn : currentReading.explanationId}
                        </p>
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setReadingAnswer(null)}
                            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-sm transition-colors"
                          >
                            {isEn ? 'Retry' : 'Coba Lagi'}
                          </button>
                          <button
                            onClick={() =>
                              handleSelectReadingArticle((currentReadingIndex + 1) % readingArticles.length)
                            }
                            className="px-6 py-2 bg-[#007074] hover:bg-teal-700 text-white font-bold rounded-lg text-sm transition-colors shadow-sm"
                          >
                            {isEn ? 'Next Article →' : 'Artikel Berikutnya →'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ==================================================== */}
            {/* 3. MODULE: REAL AUDIO LISTENING LAB                  */}
            {/* ==================================================== */}
            {activeModule === 'mendengarkan' && (
              <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-slate-50/50">
                <div className="max-w-xl mx-auto">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {listeningExercises.map((ex, idx) => {
                      const done = completedListeningIds.includes(ex.id);
                      return (
                        <button
                          key={ex.id}
                          onClick={() => handleSelectListeningExercise(idx)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all flex items-center gap-1.5 ${
                            currentListeningIndex === idx
                              ? 'bg-[#007074] text-white border-[#007074] shadow-sm'
                              : 'bg-white text-slate-600 border-slate-200 hover:border-cyan-300'
                          }`}
                        >
                          <span>{ex.level}</span>
                          <span>• {ex.title}</span>
                          {done && <span className="text-emerald-300">✓</span>}
                        </button>
                      );
                    })}
                  </div>

                  <div className="bg-[#003B40] rounded-[2rem] p-6 md:p-8 shadow-xl text-white mb-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500 rounded-full blur-[60px] opacity-20 pointer-events-none" />
                    <div className="flex flex-col items-center text-center relative z-10">
                      <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-4 border border-white/20">
                        <HeadphoneIcon />
                      </div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-cyan-300 mb-1">
                        {isEn ? currentListening.speakerContextEn : currentListening.speakerContextId}
                      </span>
                      <h3 className="text-xl font-extrabold mb-1">{currentListening.title}</h3>
                      <p className="text-xs font-medium text-cyan-200 mb-6">
                        {t('audio_duration')}: {formatSeconds(adjustedDuration)}
                      </p>

                      <div className="w-full flex items-center gap-4 mb-5">
                        <button
                          onClick={toggleListeningAudio}
                          className="w-12 h-12 bg-cyan-400 hover:bg-cyan-300 text-[#003B40] rounded-full flex items-center justify-center shrink-0 transition-colors shadow-lg active:scale-95"
                        >
                          {isPlayingAudio ? (
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                              <rect x="6" y="4" width="4" height="16" />
                              <rect x="14" y="4" width="4" height="16" />
                            </svg>
                          ) : (
                            <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
                              <polygon points="5 3 19 12 5 21 5 3" />
                            </svg>
                          )}
                        </button>
                        <div className="flex-1 h-2.5 bg-white/20 rounded-full overflow-hidden relative">
                          <div
                            className="h-full bg-cyan-400 rounded-full transition-all duration-200"
                            style={{
                              width: `${Math.min(100, Math.round((audioElapsed / adjustedDuration) * 100))}%`,
                            }}
                          />
                        </div>
                        <span className="text-xs font-bold text-white/80 tabular-nums">{formatSeconds(audioElapsed)}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-cyan-200/80">{isEn ? 'Speed:' : 'Kecepatan:'}</span>
                        {([0.8, 1, 1.2] as const).map((spd) => (
                          <button
                            key={spd}
                            onClick={() => {
                              stopAudioPlayback();
                              setPlaybackSpeed(spd);
                            }}
                            className={`px-2.5 py-1 rounded-lg text-xs font-extrabold transition-colors ${
                              playbackSpeed === spd ? 'bg-cyan-400 text-[#003B40]' : 'bg-white/10 text-white hover:bg-white/20'
                            }`}
                          >
                            {spd}x
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <button
                      onClick={() => setShowTranscript(!showTranscript)}
                      className="text-sm font-bold text-[#007074] hover:underline flex items-center gap-2 mx-auto"
                    >
                      {showTranscript ? t('btn_hide_transcript') : t('btn_show_transcript')}
                    </button>

                    {showTranscript && (
                      <div className="mt-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                        <p className="text-sm text-slate-600 font-medium leading-relaxed italic">
                          &ldquo;{currentListening.transcript}&rdquo;
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Listening Mode Switcher */}
                  <div className="flex justify-center gap-2 mb-6">
                    <button
                      type="button"
                      onClick={() => setListeningMode('quiz')}
                      className={`px-4 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                        listeningMode === 'quiz'
                          ? 'bg-[#007074] text-white border-[#007074] shadow-sm'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-cyan-300'
                      }`}
                    >
                      📝 {isEn ? 'Comprehension Quiz' : 'Kuis Pemahaman'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setListeningMode('dictation')}
                      className={`px-4 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                        listeningMode === 'dictation'
                          ? 'bg-[#007074] text-white border-[#007074] shadow-sm'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-cyan-300'
                      }`}
                    >
                      ⌨️ {isEn ? 'Dictation Challenge (+20 XP)' : 'Tantangan Dictation (+20 XP)'}
                    </button>
                  </div>

                  {listeningMode === 'quiz' ? (
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
                      <h4 className="font-extrabold text-slate-800 mb-4 flex items-center gap-2">
                        <span className="text-orange-500">🎧</span>
                        {t('quiz_listening_title')}
                      </h4>
                      <p className="text-sm font-bold text-slate-600 mb-4">{currentListening.question}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {currentListening.options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              if (listeningAnswer === null) {
                                setListeningAnswer(idx);
                                markListeningCompleted(
                                  currentListening.id,
                                  idx === currentListening.correctAnswerIndex
                                );
                              }
                            }}
                            className={`w-full text-center px-4 py-3 rounded-xl border-2 font-bold transition-all text-sm ${
                              listeningAnswer !== null
                                ? idx === currentListening.correctAnswerIndex
                                  ? 'border-green-500 bg-green-50 text-green-700'
                                  : listeningAnswer === idx
                                    ? 'border-red-500 bg-red-50 text-red-700'
                                    : 'border-slate-100 text-slate-400'
                                : 'border-slate-100 hover:border-cyan-300 text-slate-600'
                            }`}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                      {listeningAnswer !== null && (
                        <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                          <p
                            className={`text-sm font-extrabold ${
                              listeningAnswer === currentListening.correctAnswerIndex ? 'text-green-600' : 'text-red-500'
                            }`}
                          >
                            {listeningAnswer === currentListening.correctAnswerIndex
                              ? isEn
                                ? 'Spot on! Great listening.'
                                : 'Tepat sekali! Pendengaran Anda tajam.'
                              : t('quiz_listening_wrong')}
                          </p>
                          <p className="text-xs font-medium text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-100">
                            {isEn ? currentListening.explanationEn : currentListening.explanationId}
                          </p>
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => setListeningAnswer(null)}
                              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-sm transition-colors"
                            >
                              {isEn ? 'Retry' : 'Ulangi'}
                            </button>
                            <button
                              onClick={() =>
                                handleSelectListeningExercise((currentListeningIndex + 1) % listeningExercises.length)
                              }
                              className="px-6 py-2 bg-[#007074] hover:bg-teal-700 text-white font-bold rounded-lg text-sm transition-colors shadow-sm"
                            >
                              {isEn ? 'Next Audio →' : 'Audio Berikutnya →'}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-extrabold text-slate-800 flex items-center gap-2">
                          <span className="text-cyan-600">⌨️</span>
                          {isEn ? 'Type the Sentence You Hear' : 'Ketik Kalimat yang Anda Dengar'}
                        </h4>
                        <button
                          type="button"
                          onClick={() => speakText(currentListening.dictationSentence, 'en', playbackSpeed)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-[#007074] text-xs font-extrabold transition-colors"
                        >
                          <VolumeIcon /> {isEn ? 'Play Key Sentence' : 'Putar Kalimat Kunci'}
                        </button>
                      </div>

                      <form onSubmit={handleCheckDictation} className="space-y-3">
                        <textarea
                          rows={2}
                          value={dictationInput}
                          onChange={(e) => setDictationInput(e.target.value)}
                          placeholder={
                            isEn
                              ? 'Type the exact sentence you heard...'
                              : 'Ketik kalimat persis seperti yang diucapkan...'
                          }
                          className="w-full px-4 py-3 rounded-2xl border border-slate-200 focus:border-[#007074] outline-none text-sm font-medium text-slate-700 resize-none bg-slate-50 focus:bg-white"
                        />
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setDictationInput('');
                              setDictationResult(null);
                            }}
                            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold"
                          >
                            {isEn ? 'Clear' : 'Bersihkan'}
                          </button>
                          <button
                            type="submit"
                            disabled={!dictationInput.trim()}
                            className="px-5 py-2.5 rounded-xl bg-[#007074] hover:bg-[#005C60] disabled:bg-slate-200 text-white text-xs font-extrabold"
                          >
                            {isEn ? 'Check Dictation' : 'Periksa Dictation'}
                          </button>
                        </div>
                      </form>

                      {dictationResult && (
                        <div className="pt-4 border-t border-slate-100 space-y-3">
                          <div className="flex items-center justify-between">
                            <span
                              className={`text-sm font-extrabold ${
                                dictationResult.accuracy >= 80 ? 'text-emerald-600' : 'text-amber-600'
                              }`}
                            >
                              {isEn ? 'Accuracy:' : 'Akurasi:'} {dictationResult.accuracy}% (
                              {dictationResult.matchedCount}/{dictationResult.totalExpected}{' '}
                              {isEn ? 'words' : 'kata'})
                            </span>
                            {dictationResult.accuracy >= 80 && (
                              <span className="text-[11px] font-black bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full">
                                ✓ Passed
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-1.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                            {dictationResult.tokens.map((tok, i) => (
                              <span
                                key={i}
                                className={`px-2.5 py-1 rounded-lg text-xs font-extrabold ${
                                  tok.status === 'correct'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : tok.status === 'typo'
                                      ? 'bg-amber-100 text-amber-800'
                                      : 'bg-rose-100 text-rose-700'
                                }`}
                              >
                                {tok.expected}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ==================================================== */}
            {/* 4. MODULE: VOCABULARY FLASHCARDS TRAINER             */}
            {/* ==================================================== */}
            {activeModule === 'kartu_kata' && (
              <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-slate-50/50">
                <div className="max-w-xl mx-auto">
                  {/* Cards vs Vocab Quiz Switcher */}
                  <div className="flex justify-center gap-2 mb-5">
                    <button
                      type="button"
                      onClick={() => setVocabMode('cards')}
                      className={`px-4 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                        vocabMode === 'cards'
                          ? 'bg-[#003B40] text-white border-[#003B40]'
                          : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      🃏 {isEn ? 'Flip Cards' : 'Kartu Flip'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setVocabMode('quiz');
                        setVocabQuizIdx(0);
                        setVocabQuizPick(null);
                        setVocabQuizScore(0);
                        setVocabQuizDone(false);
                      }}
                      className={`px-4 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                        vocabMode === 'quiz'
                          ? 'bg-[#003B40] text-white border-[#003B40]'
                          : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      🧠 {isEn ? 'Deck Quiz (+15 XP)' : 'Kuis Kosakata (+15 XP)'}
                    </button>
                  </div>

                  {vocabMode === 'quiz' ? (
                    <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-slate-200">
                      {vocabQuizQuestions.length === 0 ? (
                        <p className="text-center text-sm font-bold text-slate-500 py-8">
                          {isEn ? 'Save at least 1 word first to run a quiz!' : 'Simpan minimal 1 kata untuk memulai kuis!'}
                        </p>
                      ) : vocabQuizDone ? (
                        <div className="text-center py-4">
                          <div className="text-4xl mb-3">🎯</div>
                          <h3 className="text-2xl font-extrabold text-[#003B40] mb-2">
                            {isEn ? 'Deck Quiz Finished!' : 'Kuis Kosakata Selesai!'}
                          </h3>
                          <p className="text-sm font-bold text-slate-500 mb-6">
                            {isEn ? 'Score:' : 'Skor:'} {vocabQuizScore} / {vocabQuizQuestions.length}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setVocabQuizIdx(0);
                              setVocabQuizPick(null);
                              setVocabQuizScore(0);
                              setVocabQuizDone(false);
                            }}
                            className="px-6 py-3 rounded-xl bg-[#007074] hover:bg-[#005C60] text-white font-extrabold text-xs"
                          >
                            {isEn ? 'Play Quiz Again' : 'Ulangi Kuis'}
                          </button>
                        </div>
                      ) : (
                        (() => {
                          const q = vocabQuizQuestions[vocabQuizIdx];
                          return (
                            <div>
                              <div className="flex justify-between items-center text-xs font-extrabold text-slate-400 mb-4">
                                <span>
                                  {isEn ? 'Question' : 'Soal'} {vocabQuizIdx + 1} / {vocabQuizQuestions.length}
                                </span>
                                <span className="text-[#007074]">
                                  {isEn ? 'Score:' : 'Skor:'} {vocabQuizScore}
                                </span>
                              </div>
                              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                                {isEn ? 'Select the matching meaning for:' : 'Pilih arti kata yang tepat untuk:'}
                              </p>
                              <div className="flex items-center justify-between gap-2 mb-5">
                                <div>
                                  <h3 className="text-2xl font-extrabold text-[#003B40]">{q.word}</h3>
                                  <span className="text-xs font-bold text-slate-400">{q.phonetic}</span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => speakText(q.word, 'en', 0.9)}
                                  className="p-2.5 rounded-xl bg-cyan-50 text-[#007074] hover:bg-cyan-100"
                                >
                                  <VolumeIcon />
                                </button>
                              </div>
                              <div className="space-y-2.5">
                                {q.options.map((opt) => {
                                  const picked = vocabQuizPick === opt;
                                  const isRight = opt === q.correctAnswer;
                                  return (
                                    <button
                                      key={opt}
                                      type="button"
                                      disabled={vocabQuizPick !== null}
                                      onClick={() => {
                                        setVocabQuizPick(opt);
                                        if (isRight) {
                                          playSuccessChime(soundEnabled);
                                          setVocabQuizScore((s) => s + 1);
                                        } else {
                                          playErrorTone(soundEnabled);
                                        }
                                      }}
                                      className={`w-full text-left px-4 py-3 rounded-xl border-2 text-sm font-bold transition-all ${
                                        vocabQuizPick !== null
                                          ? isRight
                                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                                            : picked
                                              ? 'border-rose-400 bg-rose-50 text-rose-700'
                                              : 'border-slate-100 text-slate-400'
                                          : 'border-slate-100 hover:border-[#007074] text-slate-700'
                                      }`}
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>
                              {vocabQuizPick !== null && (
                                <div className="mt-5 flex justify-end">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      if (vocabQuizIdx + 1 >= vocabQuizQuestions.length) {
                                        setVocabQuizDone(true);
                                        awardXp(15, 'Kuis Kartu Kata Selesai', 'vocabulary');
                                      } else {
                                        setVocabQuizIdx((i) => i + 1);
                                        setVocabQuizPick(null);
                                      }
                                    }}
                                    className="px-5 py-2.5 rounded-xl bg-[#007074] text-white font-extrabold text-xs"
                                  >
                                    {vocabQuizIdx + 1 >= vocabQuizQuestions.length
                                      ? isEn
                                        ? 'Finish & Claim +15 XP'
                                        : 'Selesai & Klaim +15 XP'
                                      : isEn
                                        ? 'Next Word →'
                                        : 'Kata Berikutnya →'}
                                  </button>
                                </div>
                              )}
                            </div>
                          );
                        })()
                      )}
                    </div>
                  ) : (
                    <>
                  {/* Filter Bar & Add Custom Word Button */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <div className="flex gap-1.5 bg-white border border-slate-200 p-1 rounded-xl">
                      {(
                        [
                          { id: 'all', labelId: 'Semua', labelEn: 'All' },
                          { id: 'learning', labelId: 'Latihan', labelEn: 'Learning' },
                          { id: 'mastered', labelId: 'Hafal', labelEn: 'Mastered' },
                        ] as const
                      ).map((f) => (
                        <button
                          key={f.id}
                          onClick={() => {
                            setVocabFilter(f.id);
                            setFlashcardIdx(0);
                            setIsCardFlipped(false);
                            setPronounceState('idle');
                          }}
                          className={`px-3 py-1 rounded-lg text-xs font-extrabold transition-colors ${
                            vocabFilter === f.id ? 'bg-[#007074] text-white' : 'text-slate-500 hover:text-slate-700'
                          }`}
                        >
                          {isEn ? f.labelEn : f.labelId}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowAddVocabForm((v) => !v)}
                      className="px-3.5 py-2 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-[#007074] border border-cyan-200 text-xs font-extrabold transition-colors"
                    >
                      {showAddVocabForm ? (isEn ? 'Close Form' : 'Tutup Form') : isEn ? '+ Add Custom Word' : '+ Tambah Kata'}
                    </button>
                  </div>

                  {showAddVocabForm && (
                    <form onSubmit={handleAddCustomVocab} className="bg-white rounded-2xl p-4 border border-cyan-200 shadow-sm mb-5 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={customWord}
                          onChange={(e) => setCustomWord(e.target.value)}
                          placeholder={isEn ? 'New word (e.g., resilient)' : 'Kata baru (misal: resilient)'}
                          required
                          className="px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#007074] outline-none text-xs font-semibold"
                        />
                        <input
                          type="text"
                          value={customMeaning}
                          onChange={(e) => setCustomMeaning(e.target.value)}
                          placeholder={isEn ? 'Meaning (e.g., tangguh)' : 'Arti kata (misal: tangguh)'}
                          required
                          className="px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#007074] outline-none text-xs font-semibold"
                        />
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={customExample}
                          onChange={(e) => setCustomExample(e.target.value)}
                          placeholder={isEn ? 'Optional example sentence...' : 'Contoh kalimat (opsional)...'}
                          className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-[#007074] outline-none text-xs font-semibold"
                        />
                        <button
                          type="submit"
                          className="px-4 py-2.5 rounded-xl bg-[#007074] hover:bg-[#005C60] text-white font-extrabold text-xs shrink-0"
                        >
                          {isEn ? 'Save (+10 XP)' : 'Simpan (+10 XP)'}
                        </button>
                      </div>
                    </form>
                  )}

                  {activeCard ? (
                    <>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-extrabold text-slate-500">
                          {isEn ? 'Card' : 'Kartu'} {safeFlashcardIndex + 1} / {filteredVocab.length}
                        </span>
                        <span
                          className={`text-xs font-extrabold px-3 py-1 rounded-full ${
                            activeCard.mastered ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {activeCard.mastered
                            ? isEn
                              ? '✓ Mastered'
                              : '✓ Sudah Hafal'
                            : isEn
                              ? 'Learning'
                              : 'Sedang Dipelajari'}
                        </span>
                      </div>

                      <div
                        onClick={() => setIsCardFlipped((f) => !f)}
                        className="cursor-pointer select-none bg-white border-2 border-cyan-100 hover:border-cyan-300 rounded-[2rem] p-8 md:p-10 shadow-lg text-center min-h-[260px] flex flex-col items-center justify-center transition-all relative"
                      >
                        <span className="absolute top-5 right-6 text-[11px] font-bold text-slate-400">
                          {isEn ? 'Click card to flip ↻' : 'Klik kartu untuk membalik ↻'}
                        </span>

                        {!isCardFlipped ? (
                          <>
                            <span className="text-[11px] font-black uppercase tracking-widest bg-cyan-50 text-[#007074] px-3 py-1 rounded-full mb-4">
                              {activeCard.partOfSpeech}
                            </span>
                            <h3 className="text-3xl md:text-4xl font-extrabold text-[#003B40] mb-2">{activeCard.word}</h3>
                            <p className="text-sm font-bold text-slate-400 mb-6">{activeCard.phonetic}</p>
                            <div className="flex flex-wrap items-center justify-center gap-2">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  speakText(activeCard.word, activeCard.language, 0.88);
                                }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-[#007074] font-extrabold text-xs transition-colors"
                              >
                                <VolumeIcon /> {isEn ? 'Pronounce' : 'Ucapkan'}
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCheckFlashcardPronunciation(activeCard.word);
                                }}
                                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-extrabold text-xs transition-colors ${
                                  pronounceState === 'listening'
                                    ? 'bg-rose-500 text-white animate-pulse'
                                    : 'bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200'
                                }`}
                              >
                                🎙️ {pronounceState === 'listening' ? (isEn ? 'Listening...' : 'Mendengar...') : isEn ? 'Test My Voice' : 'Uji Pelafalan'}
                              </button>
                            </div>
                            {pronounceState === 'matched' && (
                              <p className="mt-3 text-xs font-extrabold text-emerald-600">
                                ✓ {isEn ? `Spot on! Heard: "${heardWord}" (+10 XP)` : `Tepat sekali! Terdengar: "${heardWord}" (+10 XP)`}
                              </p>
                            )}
                            {pronounceState === 'retry' && (
                              <p className="mt-3 text-xs font-bold text-rose-500">
                                {isEn ? `Heard "${heardWord}" — tap Test My Voice to retry!` : `Terdengar "${heardWord}" — coba ucapkan lagi!`}
                              </p>
                            )}
                          </>
                        ) : (
                          <>
                            <p className="text-xs font-extrabold uppercase tracking-widest text-cyan-600 mb-2">
                              {isEn ? 'Meaning' : 'Arti Kata'}
                            </p>
                            <h4 className="text-2xl font-extrabold text-slate-800 mb-4">
                              {isEn ? activeCard.meaningEn : activeCard.meaningId}
                            </h4>
                            <p className="text-sm text-slate-500 font-medium italic max-w-md bg-slate-50 p-4 rounded-2xl border border-slate-100">
                              &ldquo;{activeCard.example}&rdquo;
                            </p>
                          </>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 mt-6">
                        <button
                          onClick={() => {
                            setIsCardFlipped(false);
                            setPronounceState('idle');
                            setFlashcardIdx((prev) => (prev - 1 + filteredVocab.length) % filteredVocab.length);
                          }}
                          className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 font-extrabold text-xs text-slate-600"
                        >
                          ← {isEn ? 'Prev' : 'Sebelumnya'}
                        </button>

                        <button
                          onClick={() => toggleVocabMastered(activeCard.id)}
                          className={`px-5 py-2.5 rounded-xl font-extrabold text-xs transition-all shadow-sm ${
                            activeCard.mastered
                              ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                              : 'bg-[#007074] text-white hover:bg-[#005C60]'
                          }`}
                        >
                          {activeCard.mastered
                            ? isEn
                              ? '✓ Mastered (Unmark)'
                              : '✓ Sudah Hafal'
                            : isEn
                              ? 'Mark as Mastered (+15 XP)'
                              : 'Tandai Hafal (+15 XP)'}
                        </button>

                        <button
                          onClick={() => {
                            setIsCardFlipped(false);
                            setPronounceState('idle');
                            setFlashcardIdx((prev) => (prev + 1) % filteredVocab.length);
                          }}
                          className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 font-extrabold text-xs text-slate-600"
                        >
                          {isEn ? 'Next' : 'Berikutnya'} →
                        </button>
                      </div>

                      <div className="mt-8 bg-white rounded-3xl p-5 border border-slate-200">
                        <h4 className="font-extrabold text-slate-800 text-sm mb-3">
                          {isEn ? 'Your Saved Deck' : 'Daftar Kosakata Tersimpan'} ({filteredVocab.length})
                        </h4>
                        <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                          {filteredVocab.map((card, i) => (
                            <div
                              key={card.id}
                              onClick={() => {
                                setFlashcardIdx(i);
                                setIsCardFlipped(false);
                                setPronounceState('idle');
                              }}
                              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer border transition-colors ${
                                i === safeFlashcardIndex ? 'bg-cyan-50 border-cyan-200' : 'bg-slate-50/70 border-slate-100 hover:bg-slate-100'
                              }`}
                            >
                              <div>
                                <span className="font-extrabold text-sm text-slate-800">{card.word}</span>
                                <span className="text-xs text-slate-500 ml-2">
                                  — {isEn ? card.meaningEn : card.meaningId}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                {card.mastered && <span className="text-emerald-600 text-xs font-black">✓</span>}
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    removeVocabCard(card.id);
                                  }}
                                  className="text-slate-400 hover:text-rose-500 text-xs font-bold px-1.5"
                                >
                                  ✕
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="bg-white rounded-3xl p-10 text-center border border-slate-200">
                      <p className="text-lg font-extrabold text-slate-700 mb-2">
                        {isEn ? 'No flashcards in this filter' : 'Belum ada kartu kata di filter ini'}
                      </p>
                      <p className="text-sm text-slate-500">
                        {isEn ? 'Add a custom word above or switch filter tabs.' : 'Tambah kata baru di atas atau ganti filter.'}
                      </p>
                    </div>
                  )}
                    </>
                  )}
                </div>
              </div>
            )}

            {/* ==================================================== */}
            {/* 5. MODULE: SPEED SPRINT DRILL (SENTENCE & GRAMMAR)   */}
            {/* ==================================================== */}
            {activeModule === 'tantangan' && (
              <div className="flex-1 overflow-y-auto p-4 lg:p-8 bg-slate-50/50">
                <div className="max-w-xl mx-auto">
                  {sprintPhase === 'ready' && (
                    <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-sm border border-slate-200 text-center">
                      <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center mx-auto mb-6 shadow-lg text-4xl">
                        ⚡
                      </div>
                      <h3 className="text-2xl font-extrabold text-[#003B40] mb-3">
                        {isEn ? '60-Second Language Sprint' : 'Tantangan Kilat 60 Detik'}
                      </h3>
                      <p className="text-sm text-slate-500 font-medium leading-relaxed mb-8 max-w-md mx-auto">
                        {isEn
                          ? 'Solve 5 mixed Sentence Builder & Grammar rounds before time runs out. Consecutive correct answers build a Combo Multiplier for extra XP!'
                          : 'Selesaikan 5 ronde Susun Kalimat & Grammar sebelum waktu habis. Jawaban benar beruntun membangun Combo Multiplier untuk bonus XP ekstra!'}
                      </p>
                      <button
                        onClick={startSprint}
                        className="px-8 py-4 rounded-2xl bg-[#007074] hover:bg-[#005C60] text-white font-extrabold text-sm shadow-lg active:scale-95 transition-all"
                      >
                        {isEn ? 'Start Sprint Challenge →' : 'Mulai Tantangan Kilat →'}
                      </button>
                    </div>
                  )}

                  {sprintPhase === 'playing' && activeChallenge && (
                    <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-slate-200">
                      {/* HUD */}
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
                        <span className="text-xs font-extrabold text-slate-500">
                          {isEn ? 'Round' : 'Ronde'} {sprintRoundIdx + 1} / {SPRINT_CHALLENGES.length}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black px-3 py-1 rounded-full bg-amber-100 text-amber-700">
                            🔥 Combo x{sprintCombo}
                          </span>
                          <span
                            className={`text-xs font-black px-3 py-1 rounded-full tabular-nums ${
                              sprintTimeLeft <= 12 ? 'bg-rose-100 text-rose-600 animate-pulse' : 'bg-cyan-50 text-[#007074]'
                            }`}
                          >
                            ⏱️ {sprintTimeLeft}s
                          </span>
                        </div>
                      </div>

                      <p className="text-sm md:text-base font-extrabold text-slate-800 mb-5">
                        {isEn ? activeChallenge.promptEn : activeChallenge.promptId}
                      </p>

                      {activeChallenge.mode === 'scramble' && activeChallenge.tokens && (
                        <div className="space-y-5">
                          {/* Answer Drop Zone */}
                          <div className="min-h-[76px] p-4 rounded-2xl bg-slate-50 border-2 border-dashed border-cyan-200 flex flex-wrap gap-2 items-center">
                            {pickedTokenIndices.length === 0 ? (
                              <span className="text-xs font-bold text-slate-400">
                                {isEn ? 'Tap word tiles below in the right order...' : 'Ketuk kata di bawah sesuai urutan yang tepat...'}
                              </span>
                            ) : (
                              pickedTokenIndices.map((tokenIdx, pos) => (
                                <button
                                  key={`${tokenIdx}-${pos}`}
                                  type="button"
                                  disabled={Boolean(sprintFeedback)}
                                  onClick={() =>
                                    setPickedTokenIndices((prev) => prev.filter((_, p) => p !== pos))
                                  }
                                  className="px-3.5 py-2 rounded-xl bg-[#007074] text-white font-extrabold text-sm shadow-sm hover:bg-rose-600 transition-colors"
                                >
                                  {activeChallenge.tokens?.[tokenIdx]}
                                </button>
                              ))
                            )}
                          </div>

                          {/* Available Word Tiles */}
                          <div className="flex flex-wrap gap-2">
                            {activeChallenge.tokens.map((word, idx) => {
                              const used = pickedTokenIndices.includes(idx);
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  disabled={used || Boolean(sprintFeedback)}
                                  onClick={() => setPickedTokenIndices((prev) => [...prev, idx])}
                                  className={`px-4 py-2.5 rounded-xl font-extrabold text-sm border transition-all ${
                                    used
                                      ? 'bg-slate-100 text-slate-300 border-slate-100 cursor-default'
                                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#007074] hover:bg-cyan-50 shadow-sm'
                                  }`}
                                >
                                  {word}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {activeChallenge.mode === 'fill' && activeChallenge.options && (
                        <div className="space-y-5">
                          <div className="p-5 rounded-2xl bg-cyan-50/60 border border-cyan-100 text-base font-bold text-[#003B40]">
                            {activeChallenge.sentenceTemplate}
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            {activeChallenge.options.map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                disabled={Boolean(sprintFeedback)}
                                onClick={() => setSelectedFillOption(opt)}
                                className={`py-3.5 px-4 rounded-xl border-2 font-extrabold text-sm transition-all ${
                                  selectedFillOption === opt
                                    ? 'border-[#007074] bg-cyan-50 text-[#007074]'
                                    : 'border-slate-100 bg-white hover:border-cyan-200 text-slate-700'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {sprintFeedback && (
                        <div
                          className={`mt-6 p-4 rounded-2xl border text-xs font-bold ${
                            sprintFeedback.isCorrect
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                              : 'bg-rose-50 border-rose-200 text-rose-800'
                          }`}
                        >
                          {sprintFeedback.note}
                        </div>
                      )}

                      <div className="mt-6 flex justify-end">
                        {!sprintFeedback ? (
                          <button
                            onClick={evaluateSprintAnswer}
                            disabled={
                              activeChallenge.mode === 'scramble'
                                ? pickedTokenIndices.length !== (activeChallenge.tokens?.length ?? 0)
                                : !selectedFillOption
                            }
                            className="px-6 py-3 rounded-xl bg-[#007074] hover:bg-[#005C60] disabled:bg-slate-200 disabled:text-slate-400 text-white font-extrabold text-sm transition-colors"
                          >
                            {isEn ? 'Check Answer' : 'Periksa Jawaban'}
                          </button>
                        ) : (
                          <button
                            onClick={nextSprintChallenge}
                            className="px-6 py-3 rounded-xl bg-[#003B40] hover:bg-[#005C60] text-white font-extrabold text-sm transition-colors"
                          >
                            {sprintRoundIdx + 1 >= SPRINT_CHALLENGES.length
                              ? isEn
                                ? 'View Results →'
                                : 'Lihat Hasil →'
                              : isEn
                                ? 'Next Challenge →'
                                : 'Soal Berikutnya →'}
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {sprintPhase === 'summary' && (
                    <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-sm border border-slate-200 text-center">
                      <div className="text-5xl mb-4">🏆</div>
                      <h3 className="text-2xl font-extrabold text-[#003B40] mb-2">
                        {isEn ? 'Sprint Complete!' : 'Tantangan Kilat Selesai!'}
                      </h3>
                      <p className="text-sm text-slate-500 mb-6">
                        {isEn ? 'Here is your performance breakdown:' : 'Berikut ringkasan performa cepat Anda:'}
                      </p>

                      <div className="grid grid-cols-3 gap-3 mb-8">
                        <div className="bg-emerald-50 p-4 rounded-2xl">
                          <div className="text-2xl font-black text-emerald-600">
                            {sprintCorrectCount}/{SPRINT_CHALLENGES.length}
                          </div>
                          <div className="text-[10px] font-bold text-slate-500 uppercase">
                            {isEn ? 'Correct' : 'Benar'}
                          </div>
                        </div>
                        <div className="bg-amber-50 p-4 rounded-2xl">
                          <div className="text-2xl font-black text-amber-600">x{sprintBestCombo}</div>
                          <div className="text-[10px] font-bold text-slate-500 uppercase">Best Combo</div>
                        </div>
                        <div className="bg-cyan-50 p-4 rounded-2xl">
                          <div className="text-2xl font-black text-[#007074]">+{sprintScoreXp}</div>
                          <div className="text-[10px] font-bold text-slate-500 uppercase">XP Earned</div>
                        </div>
                      </div>

                      <button
                        onClick={startSprint}
                        className="px-8 py-3.5 rounded-xl bg-[#007074] hover:bg-[#005C60] text-white font-extrabold text-sm shadow-md"
                      >
                        {isEn ? 'Play Again' : 'Main Lagi'}
                      </button>
                    </div>
                  )}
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
