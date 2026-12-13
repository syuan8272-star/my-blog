import type { LearningCard } from './types';

export const philosophyCards: LearningCard[] = [
  {
    id: 'phil-001',
    type: 'quiz',
    topic: 'philosophy',
    difficulty: 'easy',
    title: 'The Ship of Theseus',
    content: { question: 'If you replace every plank of a ship one by one, is it still the same ship?', options: ['Yes — continuity of form', 'No — all parts changed', 'It depends on your theory of identity', 'Both the old planks reassembled AND the new ship claim identity'], correctAnswer: 2, explanation: 'This 2000-year-old paradox has no settled answer. It reveals that "identity" isn\'t a physical property but a conceptual framework.' },
    xpReward: 15,
    estimatedTime: 25,
    tags: ['identity', 'metaphysics', 'paradox']
  },
  {
    id: 'phil-002',
    type: 'fact',
    topic: 'philosophy',
    difficulty: 'easy',
    title: 'Socrates Never Wrote Anything',
    content: { factText: 'Everything we know about Socrates comes from Plato, Xenophon, and Aristophanes. The "Socratic Problem": separating the man from the literary character.', source: 'Classical scholarship', relatedFacts: ['Socrates was ugly, poor, and fought in 3 battles', 'He was executed for "corrupting youth" and "impiety"'] },
    xpReward: 10,
    estimatedTime: 15,
    tags: ['socrates', 'plato', 'ancient-philosophy']
  },
  {
    id: 'phil-003',
    type: 'flashcard',
    topic: 'philosophy',
    difficulty: 'medium',
    title: 'Major Ethical Frameworks',
    content: { front: 'Match the framework to its focus:', back: 'Utilitarianism (Bentham/Mill): Consequences → maximize wellbeing\nDeontology (Kant): Duties/rules → categorical imperative\nVirtue Ethics (Aristotle): Character → eudaimonia (flourishing)', hint: 'Utilitarianism = "the greatest good" | Deontology = "duty regardless" | Virtue = "be a good person"' },
    xpReward: 15,
    estimatedTime: 25,
    tags: ['ethics', 'moral-philosophy']
  },
  {
    id: 'phil-004',
    type: 'micro-lesson',
    topic: 'philosophy',
    difficulty: 'medium',
    title: 'Stoicism in 3 Principles',
    content: { lessonSteps: [{ type: 'text', content: 'Stoicism isn\'t suppressing emotions — it\'s understanding what you control vs. what you don\'t.' }, { type: 'quiz', question: 'What did Epictetus say about insults?', options: ['Ignore them', '"It is not he who reviles you who insults you, but your opinion that you are insulted"', 'Fight back', 'They reveal truth'], correctAnswer: 1 }] },
    xpReward: 20,
    estimatedTime: 40,
    tags: ['stoicism', 'epictetus', 'control']
  },
  {
    id: 'phil-005',
    type: 'scenario',
    topic: 'philosophy',
    difficulty: 'medium',
    title: 'The Experience Machine (Nozick)',
    content: { scenarioText: 'A machine can give you any experience you want — writing a great novel, finding love, climbing Everest. You\'d float in a tank with electrodes. You\'d never know it\'s fake. Do you plug in for life?', choices: [{ text: 'Yes — happiness is all that matters', outcome: 'Hedonism. But: you\'d lose agency, truth, real relationships.', xpBonus: 10, trait: 'hedonist' }, { text: 'No — I want reality, even if painful', outcome: 'You value truth, authenticity, agency over pleasure. Most people choose this.', xpBonus: 20, trait: 'authenticity' }] },
    xpReward: 20,
    estimatedTime: 35,
    tags: ['nozick', 'hedonism', 'reality', 'meaning']
  }
];