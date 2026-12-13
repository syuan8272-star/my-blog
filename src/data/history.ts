import type { LearningCard } from './types';

export const historyCards: LearningCard[] = [
  {
    id: 'hist-001',
    type: 'quiz',
    topic: 'history',
    difficulty: 'easy',
    title: 'The Shortest War in History',
    content: { question: 'How long did the Anglo-Zanzibar War last?', options: ['38 minutes', '2 hours', '1 day', '1 week'], correctAnswer: 0, explanation: 'The Anglo-Zanzibar War (1896) lasted 38-45 minutes.' },
    xpReward: 10,
    estimatedTime: 15,
    tags: ['war', 'africa']
  },
  {
    id: 'hist-002',
    type: 'fact',
    topic: 'history',
    difficulty: 'easy',
    title: 'Cleopatra Lived Closer to the iPhone Than the Pyramids',
    content: { factText: 'Cleopatra died in 30 BCE. The Great Pyramid was built ~2560 BCE. The first iPhone launched in 2007 CE. That\'s 2,530 years from pyramid to Cleopatra, but only 2,037 years from Cleopatra to iPhone.', source: 'Historical timeline comparison', relatedFacts: ['Woolly mammoths were still alive when the pyramids were built'] },
    xpReward: 10,
    estimatedTime: 20,
    tags: ['timeline', 'ancient-history']
  },
  {
    id: 'hist-003',
    type: 'flashcard',
    topic: 'history',
    difficulty: 'medium',
    title: 'The Silk Road Wasn\'t One Road',
    content: { front: 'What was the Silk Road actually?', back: 'A network of trade routes connecting East Asia to the Mediterranean (130 BCE – 1453 CE). Not just silk: spices, ideas, religions, diseases, technologies.', hint: 'Think "Silk Roads" (plural) — land AND sea routes' },
    xpReward: 15,
    estimatedTime: 20,
    tags: ['trade', 'globalization']
  },
  {
    id: 'hist-004',
    type: 'micro-lesson',
    topic: 'history',
    difficulty: 'medium',
    title: 'How the Potato Changed the World',
    content: { lessonSteps: [{ type: 'text', content: 'The potato, domesticated in Peru ~8000 BCE, fueled population explosions that reshaped global power.' }, { type: 'quiz', question: 'Which empire benefited most from the potato?', options: ['Spanish', 'British', 'Prussian/German', 'Russian'], correctAnswer: 2 }] },
    xpReward: 20,
    estimatedTime: 40,
    tags: ['agriculture', 'demographics']
  },
  {
    id: 'hist-005',
    type: 'scenario',
    topic: 'history',
    difficulty: 'medium',
    title: 'The Cuban Missile Crisis: You Are JFK',
    content: { scenarioText: 'It\'s October 1962. U-2 photos show Soviet nuclear missiles in Cuba — 90 miles from Florida. Your generals want airstrikes.', choices: [{ text: 'Order immediate airstrikes', outcome: 'Soviets retaliate. Nuclear exchange likely.', xpBonus: 5, trait: 'aggressive' }, { text: 'Naval blockade ("quarantine")', outcome: 'Buys time. Khrushchev backs down.', xpBonus: 25, trait: 'strategic' }] },
    xpReward: 20,
    estimatedTime: 35,
    tags: ['cold-war', 'crisis-management']
  }
];