import type { LearningCard } from './types';

export const languagesCards: LearningCard[] = [
  {
    id: 'lang-001',
    type: 'quiz',
    topic: 'languages',
    difficulty: 'easy',
    title: 'Most Spoken Language by Native Speakers',
    content: { question: 'Which language has the most native speakers?', options: ['English', 'Mandarin Chinese', 'Spanish', 'Hindi'], correctAnswer: 1, explanation: 'Mandarin Chinese: ~920M native speakers. Spanish: ~480M. English: ~380M.' },
    xpReward: 10,
    estimatedTime: 15,
    tags: ['linguistics', 'demographics']
  },
  {
    id: 'lang-002',
    type: 'fact',
    topic: 'languages',
    difficulty: 'easy',
    title: 'English Is a Germanic Language with Romance Vocabulary',
    content: { factText: 'English grammar/syntax is Germanic (like German/Dutch). But ~60% of vocabulary comes from Latin/French (via Norman Conquest 1066).', source: 'Historical linguistics', relatedFacts: ['The 100 most common English words are 96% Germanic', 'English has ~170,000 words in current use'] },
    xpReward: 10,
    estimatedTime: 20,
    tags: ['etymology', 'english']
  },
  {
    id: 'lang-003',
    type: 'flashcard',
    topic: 'languages',
    difficulty: 'easy',
    title: 'Spanish False Friends',
    content: { front: 'These look like English but mean different things:', back: 'Embarazada = Pregnant (not embarrassed)\nActual = Current (not actual)\nÉxito = Success (not exit)\nLargo = Long (not large)', hint: 'Learn the top 20 — they cause the funniest mistakes!' },
    xpReward: 10,
    estimatedTime: 20,
    tags: ['spanish', 'vocabulary']
  },
  {
    id: 'lang-004',
    type: 'micro-lesson',
    topic: 'languages',
    difficulty: 'medium',
    title: 'How to Actually Learn a Language (Input Hypothesis)',
    content: { lessonSteps: [{ type: 'text', content: 'Stephen Krashen\'s Input Hypothesis: We acquire language through comprehensible input (i+1) — messages we understand but slightly above our level.' }, { type: 'quiz', question: 'What is "i+1" in language acquisition?', options: ['Input slightly above your level', 'Input at your exact level', 'Input way above your level', 'Output practice'], correctAnswer: 0 }] },
    xpReward: 20,
    estimatedTime: 40,
    tags: ['language-learning', 'krashen']
  },
  {
    id: 'lang-005',
    type: 'scenario',
    topic: 'languages',
    difficulty: 'medium',
    title: 'You Have 3 Months Before Moving to Japan',
    content: { scenarioText: 'You\'re relocating to Tokyo for work. You know zero Japanese. You have 1 hour/day. What\'s your strategy?', choices: [{ text: 'Textbook + flashcards', outcome: 'Solid foundation but slow. Good for reading, weak for listening.', xpBonus: 15, trait: 'traditional' }, { text: '100% comprehensible input', outcome: 'Best for acquisition. Hard to find beginner content. Frustrating at first.', xpBonus: 20, trait: 'input-focused' }] },
    xpReward: 20,
    estimatedTime: 35,
    tags: ['japanese', 'language-strategy']
  }
];