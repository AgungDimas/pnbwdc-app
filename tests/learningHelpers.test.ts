import test from 'node:test';
import assert from 'node:assert/strict';
import { gradeDictation, buildVocabQuizQuestions } from '../src/utils/learningHelpers.ts';
import type { VocabCard } from '../src/types/hle.ts';

test('gradeDictation scores exact match at 100%', () => {
  const result = gradeDictation(
    'Have your tickets ready for inspection.',
    'Have your tickets ready for inspection.'
  );
  assert.equal(result.accuracy, 100);
  assert.equal(result.matchedCount, 6);
  assert.ok(result.tokens.every((t) => t.status === 'correct'));
});

test('gradeDictation tolerates minor punctuation differences and flags typos/missing words', () => {
  const result = gradeDictation(
    'have your tikets ready',
    'Have your tickets ready for inspection.'
  );
  assert.equal(result.totalExpected, 6);
  assert.equal(result.tokens[0].status, 'correct');
  assert.equal(result.tokens[2].status, 'typo');
  assert.equal(result.tokens[5].status, 'missing');
  assert.ok(result.accuracy > 40 && result.accuracy < 80);
});

test('buildVocabQuizQuestions produces 4 distinct options including the right meaning', () => {
  const sampleDeck: VocabCard[] = [
    {
      id: '1',
      word: 'fluent',
      meaningId: 'fasih',
      meaningEn: 'able to speak easily',
      phonetic: '/ˈfluː.ənt/',
      partOfSpeech: 'adj',
      example: 'She is fluent.',
      language: 'en',
      mastered: false,
    },
    {
      id: '2',
      word: 'collaborate',
      meaningId: 'berkolaborasi',
      meaningEn: 'work together',
      phonetic: '/kəˈlæb.ə.reɪt/',
      partOfSpeech: 'verb',
      example: 'We collaborate.',
      language: 'en',
      mastered: true,
    },
  ];

  const questions = buildVocabQuizQuestions(sampleDeck, false, 4);
  assert.equal(questions.length, 2);
  for (const q of questions) {
    assert.equal(q.options.length, 4);
    assert.ok(q.options.includes(q.correctAnswer));
    assert.equal(new Set(q.options).size, 4);
  }
});
