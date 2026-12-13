import type { LearningCard } from './types';

export const creativityCards: LearningCard[] = [
  {
    id: 'creat-001',
    type: 'quiz',
    topic: 'creativity',
    difficulty: 'easy',
    title: 'Divergent vs Convergent Thinking',
    content: { question: 'Which is divergent thinking?', options: ['Finding the single correct answer', 'Generating many possible solutions', 'Following a proven process', 'Critiquing ideas for flaws'], correctAnswer: 1, explanation: 'Divergent: generate many ideas (brainstorming). Convergent: evaluate and select best. Creativity needs BOTH — but separated in time.' },
    xpReward: 10,
    estimatedTime: 15,
    tags: ['divergent-thinking', 'brainstorming']
  },
  {
    id: 'creat-002',
    type: 'fact',
    topic: 'creativity',
    difficulty: 'easy',
    title: 'The "Aha!" Moment Is Preceded by Unfocused Brain State',
    content: { factText: 'fMRI shows: before insight, the brain reduces visual cortex activity (looking inward) and increases alpha waves (relaxed alertness). This is why ideas come in shower, walks, driving — not at desk.', source: 'Kounios & Beeman, "The Aha! Moment" (2014)', relatedFacts: ['Sleep consolidates creative connections', 'Walking increases creative output 60% (Stanford study)'] },
    xpReward: 10,
    estimatedTime: 15,
    tags: ['insight', 'incubation', 'neuroscience']
  },
  {
    id: 'creat-003',
    type: 'flashcard',
    topic: 'creativity',
    difficulty: 'medium',
    title: 'SCAMPER: Idea Generation Tool',
    content: { front: 'Apply to any product/idea/service:', back: 'S - Substitute\nC - Combine\nA - Adapt\nM - Modify/Magnify/Minimize\nP - Put to another use\nE - Eliminate\nR - Reverse/Rearrange', hint: 'Run through all 7 for any problem. Generates 20+ variations quickly.' },
    xpReward: 15,
    estimatedTime: 25,
    tags: ['scamper', 'ideation', 'innovation']
  },
  {
    id: 'creat-004',
    type: 'micro-lesson',
    topic: 'creativity',
    difficulty: 'medium',
    title: 'The Creative Curve: Familiarity + Novelty',
    content: { lessonSteps: [{ type: 'text', content: 'Allen Gannett: Great creative work hits the "sweet spot" — familiar enough to be accessible, novel enough to be interesting.' }, { type: 'quiz', question: 'What is "creative cross-training"?', options: ['Exercising while painting', 'Working in multiple creative mediums to strengthen core creativity', 'Training others to be creative', 'Crossword puzzles for creativity'], correctAnswer: 1 }] },
    xpReward: 20,
    estimatedTime: 35,
    tags: ['creative-curve', 'originality', 'influences']
  },
  {
    id: 'creat-005',
    type: 'scenario',
    topic: 'creativity',
    difficulty: 'medium',
    title: 'Imposter Syndrome Hits Mid-Project',
    content: { scenarioText: 'You\'re 60% through a creative project. Suddenly: "This is derivative. Everyone will hate it. I\'m a fraud." The inner critic is loud.', choices: [{ text: 'Push through — finish ugly, edit later', outcome: 'Done > perfect. Most "masterpieces" were terrible first drafts.', xpBonus: 20, trait: 'shipper' }, { text: 'Share WIP with trusted peer for perspective', outcome: 'External reality check. Usually: "It\'s good, keep going."', xpBonus: 25, trait: 'collaborator' }] },
    xpReward: 20,
    estimatedTime: 30,
    tags: ['imposter-syndrome', 'creative-block', 'shipping']
  }
];