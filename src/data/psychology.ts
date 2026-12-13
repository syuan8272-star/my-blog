import type { LearningCard } from './types';

export const psychologyCards: LearningCard[] = [
  {
    id: 'psych-001',
    type: 'quiz',
    topic: 'psychology',
    difficulty: 'easy',
    title: 'The Dunning-Kruger Effect',
    content: { question: 'What does the Dunning-Kruger effect actually show?', options: ['Stupid people think they\'re smart', 'Incompetent people overestimate their ability; experts underestimate theirs', 'Everyone thinks they\'re above average', 'Confidence correlates with competence'], correctAnswer: 1, explanation: 'People lacking metacognition overestimate themselves. Experts, knowing how much they don\'t know, underestimate relative to others.' },
    xpReward: 10,
    estimatedTime: 20,
    tags: ['cognitive-bias', 'metacognition']
  },
  {
    id: 'psych-002',
    type: 'fact',
    topic: 'psychology',
    difficulty: 'easy',
    title: 'Your Brain Uses 20% of Your Energy',
    content: { factText: 'The brain is 2% of body weight but consumes 20% of energy (glucose + oxygen). It\'s an expensive organ — which is why we evolved cognitive shortcuts (heuristics) to save energy.', source: 'Neuroscience research', relatedFacts: ['System 1 (fast) vs System 2 (slow) thinking — Kahneman', 'Decision fatigue is real: glucose depletion affects willpower'] },
    xpReward: 10,
    estimatedTime: 15,
    tags: ['neuroscience', 'energy', 'cognition']
  },
  {
    id: 'psych-003',
    type: 'flashcard',
    topic: 'psychology',
    difficulty: 'medium',
    title: 'Cognitive Biases Quick Reference',
    content: { front: 'Match the bias to its description:', back: 'Confirmation: Seek info confirming beliefs\nAvailability: Judge by easily recalled examples\nAnchoring: Rely too heavily on first info\nSunk Cost: Continue due to past investment\nHindsight: "I knew it all along"', hint: 'Group by: info processing, decision, self-image' },
    xpReward: 15,
    estimatedTime: 25,
    tags: ['cognitive-biases', 'decision-making']
  },
  {
    id: 'psych-004',
    type: 'micro-lesson',
    topic: 'psychology',
    difficulty: 'medium',
    title: 'How Habits Actually Work (The Habit Loop)',
    content: { lessonSteps: [{ type: 'text', content: 'Every habit follows a 3-step loop: Cue → Routine → Reward. The basal ganglia stores these loops.' }, { type: 'quiz', question: 'To break a bad habit, which is most effective?', options: ['Willpower alone', 'Remove the cue', 'Change the routine, keep cue/reward', 'Punish yourself'], correctAnswer: 2 }] },
    xpReward: 20,
    estimatedTime: 40,
    tags: ['habits', 'behavior-change']
  },
  {
    id: 'psych-005',
    type: 'scenario',
    topic: 'psychology',
    difficulty: 'medium',
    title: 'The Marshmallow Test Revisited',
    content: { scenarioText: 'A 4-year-old is offered one marshmallow now, or two if they wait 15 minutes. Later research found: when controlling for socioeconomic status, the effect nearly disappears.', choices: [{ text: 'Self-control is innate and predictive', outcome: 'Oversimplified. The replication crisis showed context matters more.', xpBonus: 10, trait: 'traditional' }, { text: 'Environment shapes self-control', outcome: 'Kids from stable homes trust the second marshmallow will come.', xpBonus: 20, trait: 'contextual' }] },
    xpReward: 20,
    estimatedTime: 35,
    tags: ['developmental-psych', 'replication-crisis']
  }
];