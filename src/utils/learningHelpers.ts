import type { VocabCard } from '../types/hle';

export interface DictationWordToken {
  expected: string;
  actual: string | null;
  status: 'correct' | 'typo' | 'missing';
}

export interface DictationGradeResult {
  accuracy: number;
  matchedCount: number;
  totalExpected: number;
  tokens: DictationWordToken[];
}

function normalizeToken(word: string): string {
  return word.toLowerCase().replace(/[^a-z0-9']/g, '').trim();
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  const dp: number[][] = Array.from({ length: m + 1 }, () => Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

export function gradeDictation(userInput: string, targetSentence: string): DictationGradeResult {
  const expectedWords = targetSentence.split(/\s+/).filter(Boolean);
  const actualWords = userInput.split(/\s+/).filter(Boolean);

  if (expectedWords.length === 0) {
    return { accuracy: 0, matchedCount: 0, totalExpected: 0, tokens: [] };
  }

  let matchedCount = 0;
  let scoreWeight = 0;

  const tokens: DictationWordToken[] = expectedWords.map((expected, idx) => {
    const cleanExp = normalizeToken(expected);
    const actualRaw = actualWords[idx] ?? null;
    const cleanAct = actualRaw ? normalizeToken(actualRaw) : '';

    if (cleanAct && cleanAct === cleanExp) {
      matchedCount += 1;
      scoreWeight += 1;
      return { expected, actual: actualRaw, status: 'correct' };
    }

    // Also check adjacent window +/- 1 in case learner skipped or added an extra word
    const nearbyMatch = actualWords
      .slice(Math.max(0, idx - 1), idx + 2)
      .find((w) => normalizeToken(w) === cleanExp);

    if (nearbyMatch) {
      matchedCount += 1;
      scoreWeight += 0.9;
      return { expected, actual: nearbyMatch, status: 'correct' };
    }

    if (cleanAct && levenshtein(cleanExp, cleanAct) <= Math.max(1, Math.floor(cleanExp.length / 3))) {
      scoreWeight += 0.5;
      return { expected, actual: actualRaw, status: 'typo' };
    }

    return { expected, actual: actualRaw, status: 'missing' };
  });

  const accuracy = Math.min(100, Math.round((scoreWeight / expectedWords.length) * 100));
  return {
    accuracy,
    matchedCount,
    totalExpected: expectedWords.length,
    tokens,
  };
}

export interface VocabQuizQuestion {
  id: string;
  word: string;
  phonetic: string;
  promptMeaning: string;
  options: string[];
  correctAnswer: string;
}

const FALLBACK_DISTRACTORS_ID = [
  'cepat beradaptasi',
  'mengatur jadwal',
  'menyelesaikan tugas',
  'percakapan santai',
];

const FALLBACK_DISTRACTORS_EN = [
  'adapt quickly to changes',
  'organize a daily schedule',
  'complete a task early',
  'casual friendly dialogue',
];

export function buildVocabQuizQuestions(
  cards: VocabCard[],
  isEn: boolean,
  maxQuestions = 4
): VocabQuizQuestion[] {
  if (cards.length === 0) return [];

  const selected = cards.slice(0, maxQuestions);
  const allMeanings = cards.map((c) => (isEn ? c.meaningEn : c.meaningId));
  const fallbackPool = isEn ? FALLBACK_DISTRACTORS_EN : FALLBACK_DISTRACTORS_ID;

  return selected.map((card, idx) => {
    const correctAnswer = isEn ? card.meaningEn : card.meaningId;
    const distractors: string[] = [];

    for (const m of allMeanings) {
      if (m !== correctAnswer && !distractors.includes(m)) {
        distractors.push(m);
      }
      if (distractors.length === 3) break;
    }

    for (const fb of fallbackPool) {
      if (distractors.length === 3) break;
      if (fb !== correctAnswer && !distractors.includes(fb)) {
        distractors.push(fb);
      }
    }

    const rawOptions = [correctAnswer, ...distractors];
    // Deterministic rotation based on index & word length so UI stays pure
    const shift = (idx + card.word.length) % rawOptions.length;
    const options = rawOptions.map((_, i) => rawOptions[(i + shift) % rawOptions.length]);

    return {
      id: card.id,
      word: card.word,
      phonetic: card.phonetic,
      promptMeaning: correctAnswer,
      options,
      correctAnswer,
    };
  });
}
