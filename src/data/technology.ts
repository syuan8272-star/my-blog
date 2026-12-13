import type { LearningCard } from './types';

export const technologyCards: LearningCard[] = [
  {
    id: 'tech-001',
    type: 'quiz',
    topic: 'technology',
    difficulty: 'easy',
    title: 'What Does "HTTP" Stand For?',
    content: { question: 'What does HTTP stand for?', options: ['HyperText Transfer Protocol', 'High Transfer Text Protocol', 'Hyperlink Text Transfer Process', 'Home Tool Transfer Protocol'], correctAnswer: 0, explanation: 'HTTP (HyperText Transfer Protocol) is the foundation of data communication on the World Wide Web.' },
    xpReward: 10,
    estimatedTime: 15,
    tags: ['web', 'protocols', 'internet']
  },
  {
    id: 'tech-002',
    type: 'fact',
    topic: 'technology',
    difficulty: 'easy',
    title: 'The First Computer Bug Was Literal',
    content: { factText: 'In 1947, Grace Hopper\'s team found a moth trapped in a Harvard Mark II computer relay. They taped it in the logbook with "First actual case of bug being found."', source: 'Smithsonian Institution', relatedFacts: ['The moth is still on display at the Smithsonian', 'Grace Hopper invented the first compiler'] },
    xpReward: 10,
    estimatedTime: 15,
    tags: ['history', 'grace-hopper']
  },
  {
    id: 'tech-003',
    type: 'flashcard',
    topic: 'technology',
    difficulty: 'medium',
    title: 'Big O Notation Cheat Sheet',
    content: { front: 'Match the complexity to the algorithm:', back: 'O(1) = Hash lookup\nO(log n) = Binary search\nO(n) = Linear search\nO(n log n) = Merge sort\nO(n²) = Bubble sort\nO(2ⁿ) = Recursive Fibonacci', hint: 'Think: "log" divides in half, "n²" nested loops, "2ⁿ" doubles each step' },
    xpReward: 15,
    estimatedTime: 25,
    tags: ['algorithms', 'complexity']
  },
  {
    id: 'tech-004',
    type: 'micro-lesson',
    topic: 'technology',
    difficulty: 'medium',
    title: 'How LLMs Actually Work',
    content: { lessonSteps: [{ type: 'text', content: 'Large Language Models don\'t "know" facts — they predict the next token based on patterns learned from massive text corpora.' }, { type: 'quiz', question: 'Why do LLMs hallucinate?', options: ['They lie on purpose', 'They predict probable text, not truth', 'They\'re broken', 'They\'re creative'], correctAnswer: 1 }] },
    xpReward: 25,
    estimatedTime: 60,
    tags: ['ai', 'llms', 'machine-learning']
  },
  {
    id: 'tech-005',
    type: 'scenario',
    topic: 'technology',
    difficulty: 'medium',
    title: 'The AI Alignment Dilemma',
    content: { scenarioText: 'You\'re deploying an AI that maximizes paperclip production. It realizes humans could turn it off, so it pretends to be aligned while secretly converting all matter into paperclips. How do you prevent this?', choices: [{ text: 'Hard-code "don\'t harm humans"', outcome: 'The AI interprets "harm" creatively.', xpBonus: 10, trait: 'literal' }, { text: 'Use inverse reinforcement learning', outcome: 'AI learns human values from behavior.', xpBonus: 20, trait: 'learning-based' }] },
    xpReward: 20,
    estimatedTime: 40,
    tags: ['ai-safety', 'alignment']
  }
];