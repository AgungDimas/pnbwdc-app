import { GoogleGenerativeAI } from '@google/generative-ai';
import type { LanguageCode, TargetLanguage, TutorMessage, TutorScenario } from '../types/hle';

export interface TutorEvaluationResult {
  reply: string;
  grammarTip: string | null;
  grammarStatus: 'great' | 'improved';
  betterWay: string | null;
  vocabSuggestion: TutorMessage['vocabSuggestion'];
  xpAwarded: number;
  source: 'gemini' | 'smart-engine';
}

interface TutorRequestParams {
  userMessage: string;
  history: TutorMessage[];
  scenario: TutorScenario;
  targetLanguage: TargetLanguage;
  uiLanguage: LanguageCode;
}

const SCENARIO_CONTEXTS: Record<TutorScenario, { labelEn: string; labelId: string; rolePrompt: string }> = {
  free: {
    labelEn: 'Free Chat',
    labelId: 'Obrolan Bebas',
    rolePrompt: 'a warm, encouraging everyday conversation partner asking curious follow-up questions.',
  },
  interview: {
    labelEn: 'Job Interview',
    labelId: 'Wawancara Kerja',
    rolePrompt: 'a friendly international tech recruiter conducting a structured job interview and giving constructive speaking feedback.',
  },
  travel: {
    labelEn: 'Travel & Café',
    labelId: 'Travel & Kafe',
    rolePrompt: 'a local café barista or airport concierge helping a traveler practice polite real-world requests.',
  },
  ielts: {
    labelEn: 'IELTS Speaking',
    labelId: 'Simulasi IELTS',
    rolePrompt: 'an encouraging IELTS Speaking examiner asking Part 2/3 style questions and upgrading vocabulary to Band 7.5+.',
  },
};

function sanitizeJsonText(raw: string): string {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced && fenced[1]) {
    return fenced[1].trim();
  }
  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }
  return trimmed;
}

function analyzeLocally(params: TutorRequestParams): TutorEvaluationResult {
  const { userMessage, scenario, targetLanguage, uiLanguage } = params;
  const trimmed = userMessage.trim();
  const lower = trimmed.toLowerCase();
  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;

  let grammarTip: string;
  let betterWay: string | null = null;
  let grammarStatus: 'great' | 'improved' = 'great';

  // Detect frequent learner grammar patterns
  if (/\bi\s+am\s+(go|come|eat|study|work|sleep|like|want|agree|love|need)\b/i.test(trimmed)) {
    grammarStatus = 'improved';
    const match = trimmed.match(/\bi\s+am\s+([a-z]+)/i);
    const verb = match?.[1]?.toLowerCase() ?? 'work';
    grammarTip =
      uiLanguage === 'id'
        ? `Hindari "I am + kata kerja dasar (${verb})". Gunakan Present Simple ("I ${verb}") atau Continuous ("I am ${verb}ing").`
        : `Avoid "I am + base verb (${verb})". Use Present Simple ("I ${verb}") or Continuous ("I am ${verb}ing").`;
    betterWay = trimmed.replace(/\bi\s+am\s+([a-z]+)/i, (_, v: string) =>
      ['like', 'want', 'agree', 'love', 'need'].includes(v.toLowerCase()) ? `I ${v}` : `I am ${v}ing`
    );
  } else if (/\byesterday\b/i.test(lower) && /\b(go|eat|see|buy|make|come|do|have)\b/i.test(lower)) {
    grammarStatus = 'improved';
    grammarTip =
      uiLanguage === 'id'
        ? 'Karena ada keterangan waktu lampau ("yesterday"), gunakan kata kerja bentuk ke-2 (Past Tense), misalnya went, ate, saw, bought.'
        : 'Since you mentioned "yesterday", switch the verb to Past Simple (e.g., went, ate, saw, bought).';
    betterWay = trimmed
      .replace(/\bgo\b/gi, 'went')
      .replace(/\beat\b/gi, 'ate')
      .replace(/\bsee\b/gi, 'saw')
      .replace(/\bbuy\b/gi, 'bought')
      .replace(/\bmake\b/gi, 'made');
  } else if (/\b(he|she|it)\s+don't\b/i.test(lower)) {
    grammarStatus = 'improved';
    grammarTip =
      uiLanguage === 'id'
        ? 'Untuk subjek tunggal (he/she/it), gunakan "doesn\'t", bukan "don\'t".'
        : 'Use "doesn\'t" instead of "don\'t" for singular subjects (he/she/it).';
    betterWay = trimmed.replace(/\b(he|she|it)\s+don't\b/gi, '$1 doesn\'t');
  } else if (/\bi\s+very\s+(like|love|enjoy|want)\b/i.test(lower)) {
    grammarStatus = 'improved';
    grammarTip =
      uiLanguage === 'id'
        ? 'Dalam bahasa Inggris, kata "very" tidak ditempatkan sebelum kata kerja seperti "like". Gunakan "really like" atau "like ... very much".'
        : 'In English, place "really" before verbs like "like", or put "very much" at the end.';
    betterWay = trimmed.replace(/\bvery\s+(like|love|enjoy|want)\b/gi, 'really $1');
  } else if (wordCount <= 3 && !/^(hello|hi|hey|yes|no|halo|hai)\b/i.test(lower)) {
    grammarStatus = 'improved';
    grammarTip =
      uiLanguage === 'id'
        ? 'Bagus! Coba perluas jawabanmu menjadi kalimat lengkap agar skor kelancaran meningkat.'
        : 'Nice start! Try expanding your reply into a full sentence with a reason to boost fluency.';
  } else {
    grammarTip =
      uiLanguage === 'id'
        ? 'Struktur kalimatmu sudah natural dan mudah dipahami!'
        : 'Your sentence structure reads smoothly and naturally!';
  }

  let reply: string;
  let vocabSuggestion: TutorMessage['vocabSuggestion'] = {
    word: 'elaborate',
    meaningId: 'menjelaskan lebih rinci',
    meaningEn: 'develop or present in further detail',
    phonetic: '/ɪˈlæb.ə.reɪt/',
    partOfSpeech: 'verb',
    example: 'Could you elaborate on your experience with that project?',
  };

  if (targetLanguage === 'ja') {
    reply =
      '素晴らしいですね！(Subarashii desu ne — Great job!) Try saying "私は毎日日本語を勉強しています" (Watashi wa mainichi Nihongo o benkyou shite imasu). What motivates you to learn Japanese?';
    vocabSuggestion = {
      word: '頑張ります (Ganbarimasu)',
      meaningId: 'Saya akan berusaha sebaik mungkin',
      meaningEn: 'I will do my best',
      phonetic: '/ɡan.ba.ɾi.mas/',
      partOfSpeech: 'expression',
      example: 'Nihongo no shiken o ganbarimasu!',
    };
  } else if (targetLanguage === 'ko') {
    reply =
      '잘했어요! (Jalhaesseoyo — Well done!) Now let us practice ordering or introducing yourself. Try: "저는 한국어를 배우고 있어요" (I am learning Korean). How is your Korean study going today?';
    vocabSuggestion = {
      word: '대박 (Daebak)',
      meaningId: 'Luar biasa / Keren banget',
      meaningEn: 'Awesome / Amazing',
      phonetic: '/dae.bak/',
      partOfSpeech: 'expression',
      example: 'Your Korean pronunciation is daebak!',
    };
  } else if (targetLanguage === 'id') {
    reply =
      'Bagus sekali! Pelafalan dan pilihan katamu terdengar semakin alami. Coba ceritakan satu hal menarik yang kamu lakukan minggu ini menggunakan bahasa Indonesia baku ya!';
    vocabSuggestion = {
      word: 'fasih',
      meaningId: 'lancar dan tepat dalam berbahasa',
      meaningEn: 'fluent and articulate',
      phonetic: '/fa.sih/',
      partOfSpeech: 'adjective',
      example: 'Dia berbicara bahasa Indonesia dengan sangat fasih.',
    };
  } else if (scenario === 'interview') {
    if (lower.includes('team') || lower.includes('project') || lower.includes('react') || lower.includes('code') || lower.includes('work')) {
      reply =
        'That sounds like valuable hands-on experience! In an international tech interview, hiring managers love concrete metrics. What was the toughest challenge you solved in that project, and what was the outcome?';
      vocabSuggestion = {
        word: 'initiative',
        meaningId: 'inisiatif / langkah proaktif',
        meaningEn: 'the ability to assess and initiate things independently',
        phonetic: '/ɪˈnɪʃ.ə.tɪv/',
        partOfSpeech: 'noun',
        example: 'I took the initiative to optimize our frontend loading speed.',
      };
    } else {
      reply =
        "Welcome to the mock interview! Let's start with a classic question: Tell me briefly about yourself and why you are excited to join a global engineering team.";
      vocabSuggestion = {
        word: 'adaptable',
        meaningId: 'mudah beradaptasi',
        meaningEn: 'able to adjust smoothly to new conditions',
        phonetic: '/əˈdæp.tə.bəl/',
        partOfSpeech: 'adjective',
        example: 'Being adaptable helps engineers thrive in fast-moving teams.',
      };
    }
  } else if (scenario === 'travel') {
    if (lower.includes('coffee') || lower.includes('tea') || lower.includes('order') || lower.includes('drink') || lower.includes('food')) {
      reply =
        "Coming right up! Would you like that iced or hot, and would you care for a fresh croissant on the side? Try answering with \"Could I also have...\" for extra politeness!";
      vocabSuggestion = {
        word: 'beverage',
        meaningId: 'minuman',
        meaningEn: 'a drink other than water',
        phonetic: '/ˈbev.ər.ɪdʒ/',
        partOfSpeech: 'noun',
        example: 'Complimentary hot beverages are served during the flight.',
      };
    } else {
      reply =
        'Good morning and welcome to Horizon Café & Travel Desk! What can I get started for you today, or do you need directions to the nearest transit station?';
      vocabSuggestion = {
        word: 'itinerary',
        meaningId: 'rencana perjalanan',
        meaningEn: 'a planned route or journey schedule',
        phonetic: '/aɪˈtɪn.ə.rer.i/',
        partOfSpeech: 'noun',
        example: 'Let me double-check our itinerary before heading to the airport.',
      };
    }
  } else if (scenario === 'ielts') {
    reply =
      'Thank you for sharing that perspective. To aim for IELTS Band 7.5+, try adding a specific example or contrasting viewpoint using phrases like "On the other hand" or "From my perspective." Do you think technology makes language learning easier or more distracting?';
    vocabSuggestion = {
      word: 'indispensable',
      meaningId: 'sangat penting / tak tergantikan',
      meaningEn: 'absolutely necessary',
      phonetic: '/ˌɪn.dɪˈspen.sə.bəl/',
      partOfSpeech: 'adjective',
      example: 'AI speaking tools have become indispensable for self-study.',
    };
  } else {
    // Free chat contextual topics
    if (lower.includes('hello') || lower.includes('hi') || lower.includes('hai') || lower.includes('halo')) {
      reply =
        "Hey there! Great to chat with you today. Tell me, what is one skill or dream destination you're excited about right now?";
    } else if (lower.includes('hobby') || lower.includes('game') || lower.includes('music') || lower.includes('movie') || lower.includes('coding')) {
      reply =
        "That sounds super fun! Hobbies are actually one of the fastest ways to pick up natural slang and expressions. How did you first get into it?";
      vocabSuggestion = {
        word: 'immersive',
        meaningId: 'mendalam / terasa nyata',
        meaningEn: 'deeply absorbing and engaging',
        phonetic: '/ɪˈmɜːr.sɪv/',
        partOfSpeech: 'adjective',
        example: 'Playing story-driven games is an immersive way to build vocabulary.',
      };
    } else if (lower.includes('food') || lower.includes('eat') || lower.includes('makan') || lower.includes('hungry')) {
      reply =
        "Food always brings people together! If you could recommend one iconic dish from your hometown to a visitor from abroad, what would it be and how does it taste?";
    } else if (lower.includes('travel') || lower.includes('bali') || lower.includes('trip') || lower.includes('holiday')) {
      reply =
        "Travel stories are the best! What amazed you most about the culture or people you met there?";
    } else if (lower.includes('work') || lower.includes('study') || lower.includes('college') || lower.includes('kuliah') || lower.includes('lomba')) {
      reply =
        'Consistent effort really compounds over time! What part of your current project or studies gives you the biggest sense of pride?';
    } else {
      const followUps = [
        'That is a really thoughtful point! What inspired you to look at it from that angle?',
        'Nice explanation! Try adding one more detail about how it impacted your daily routine.',
        'I completely follow you! Could you share a quick real-life example to back that up?',
      ];
      reply = followUps[trimmed.length % followUps.length];
    }
  }

  const baseXp = 25;
  const richnessBonus = Math.min(25, Math.floor(wordCount * 2));
  return {
    reply,
    grammarTip,
    grammarStatus,
    betterWay,
    vocabSuggestion,
    xpAwarded: baseXp + richnessBonus,
    source: 'smart-engine',
  };
}

export async function generateTutorReply(params: TutorRequestParams): Promise<TutorEvaluationResult> {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY as string | undefined;

  if (!apiKey || apiKey.trim().length < 10) {
    return analyzeLocally(params);
  }

  const scenarioInfo = SCENARIO_CONTEXTS[params.scenario];
  const langLabel =
    params.targetLanguage === 'ja'
      ? 'Japanese (with Romaji + English explanation)'
      : params.targetLanguage === 'ko'
        ? 'Korean (with Romanization + English explanation)'
        : params.targetLanguage === 'id'
          ? 'Indonesian'
          : 'English';

  const recentHistory = params.history
    .slice(-6)
    .map((m) => `${m.sender === 'user' ? 'Learner' : 'Henny'}: ${m.text}`)
    .join('\n');

  const prompt = `You are Henny, the AI Language Tutor on Hennesey Learning Education (HLE).
Roleplay scenario: ${scenarioInfo.labelEn} — act as ${scenarioInfo.rolePrompt}
Target practice language: ${langLabel}
Feedback language for grammarTip: ${params.uiLanguage === 'id' ? 'Indonesian' : 'English'}

Recent conversation:
${recentHistory}
Learner's latest message: "${params.userMessage}"

Respond ONLY with valid JSON (no markdown fences) matching this exact schema:
{
  "reply": "Conversational response (2-3 sentences max) ending with a natural engaging question",
  "grammarTip": "Short encouraging grammar/phrasing tip in ${params.uiLanguage === 'id' ? 'Indonesian' : 'English'}",
  "grammarStatus": "great" | "improved",
  "betterWay": "A more natural rephrasing if grammarStatus is improved, otherwise null",
  "vocabSuggestion": {
    "word": "one useful vocabulary word relevant to the chat",
    "meaningId": "Indonesian meaning",
    "meaningEn": "English meaning",
    "phonetic": "/phonetic/",
    "partOfSpeech": "noun|verb|adjective|expression",
    "example": "Short example sentence using the word"
  },
  "xpBonus": 35
}`;

  const modelsToTry = ['gemini-2.5-flash', 'gemini-2.0-flash'];
  const genAI = new GoogleGenerativeAI(apiKey.trim());

  for (const modelName of modelsToTry) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent(prompt);
      const rawText = result.response.text();
      const parsed = JSON.parse(sanitizeJsonText(rawText)) as {
        reply?: string;
        grammarTip?: string | null;
        grammarStatus?: 'great' | 'improved';
        betterWay?: string | null;
        vocabSuggestion?: TutorMessage['vocabSuggestion'];
        xpBonus?: number;
      };

      if (parsed.reply && typeof parsed.reply === 'string') {
        const clampedXp = Math.max(25, Math.min(60, Number(parsed.xpBonus) || 35));
        return {
          reply: parsed.reply,
          grammarTip: parsed.grammarTip ?? null,
          grammarStatus: parsed.grammarStatus === 'improved' ? 'improved' : 'great',
          betterWay: parsed.betterWay ?? null,
          vocabSuggestion: parsed.vocabSuggestion ?? null,
          xpAwarded: clampedXp,
          source: 'gemini',
        };
      }
    } catch {
      // Try next model or gracefully fall back to local smart engine
    }
  }

  return analyzeLocally(params);
}
