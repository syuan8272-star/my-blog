import type { LearningCard } from './types';

export const scienceCards: LearningCard[] = [
  {
    id: 'sci-001',
    type: 'quiz',
    topic: 'science',
    difficulty: 'easy',
    title: 'The Speed of Light',
    content: { question: 'How fast does light travel in a vacuum?', options: ['300,000 km/s', '150,000 km/s', '1,000,000 km/s', '50,000 km/s'], correctAnswer: 0, explanation: 'Light travels at exactly 299,792,458 meters per second in a vacuum.' },
    xpReward: 10,
    estimatedTime: 20,
    tags: ['physics', 'constants', 'relativity']
  },
  {
    id: 'sci-002',
    type: 'fact',
    topic: 'science',
    difficulty: 'easy',
    title: 'Bananas Are Radioactive',
    content: { factText: 'Bananas contain potassium-40, a naturally occurring radioactive isotope. Eating one banana exposes you to about 0.1 microsieverts of radiation.', source: 'EPA', relatedFacts: ['Brazil nuts are even more radioactive', 'Your body contains about 16mg of potassium-40'] },
    xpReward: 10,
    estimatedTime: 15,
    tags: ['biology', 'radiation']
  },
  {
    id: 'sci-003',
    type: 'flashcard',
    topic: 'science',
    difficulty: 'easy',
    title: 'DNA Base Pairing',
    content: { front: 'Which bases pair together in DNA?', back: 'Adenine (A) pairs with Thymine (T), and Guanine (G) pairs with Cytosine (C).', hint: 'Think: Apples in the Tree (A-T), Car in the Garage (C-G)' },
    xpReward: 10,
    estimatedTime: 15,
    tags: ['biology', 'genetics']
  },
  {
    id: 'sci-004',
    type: 'micro-lesson',
    topic: 'science',
    difficulty: 'medium',
    title: 'How Vaccines Train Your Immune System',
    content: { lessonSteps: [{ type: 'text', content: 'Vaccines show your immune system a "wanted poster" of a pathogen — without the danger.' }, { type: 'quiz', question: 'What do memory B cells do after vaccination?', options: ['Attack the virus immediately', 'Remember the pathogen for future encounters', 'Produce fever', 'Destroy healthy cells'], correctAnswer: 1 }] },
    xpReward: 20,
    estimatedTime: 45,
    tags: ['immunology', 'health']
  },
  {
    id: 'sci-005',
    type: 'scenario',
    topic: 'science',
    difficulty: 'medium',
    title: 'The Trolley Problem: CRISPR Edition',
    content: { scenarioText: 'You can edit embryos to eliminate a hereditary disease that kills children by age 10. But there\'s a 5% chance of unintended mutations. Do you proceed?', choices: [{ text: 'Yes — save the children, accept the risk', outcome: 'You save thousands but face ethical backlash.', xpBonus: 15, trait: 'utilitarian' }, { text: 'No — the risk is too great', outcome: 'Children continue dying. You\'re praised for caution.', xpBonus: 10, trait: 'precautionary' }] },
    xpReward: 20,
    estimatedTime: 40,
    tags: ['ethics', 'genetics']
  }
];