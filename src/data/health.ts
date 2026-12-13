import type { LearningCard } from './types';

export const healthCards: LearningCard[] = [
  {
    id: 'health-001',
    type: 'quiz',
    topic: 'health',
    difficulty: 'easy',
    title: 'Optimal Sleep Duration for Adults',
    content: { question: 'What does the CDC recommend for adults 18-60?', options: ['5-7 hours', '7-9 hours', '8-10 hours', '6-8 hours'], correctAnswer: 1, explanation: '7-9 hours. Less than 7 hours regularly increases risk of obesity, diabetes, heart disease, depression, and early death.' },
    xpReward: 10,
    estimatedTime: 15,
    tags: ['sleep', 'cdc']
  },
  {
    id: 'health-002',
    type: 'fact',
    topic: 'health',
    difficulty: 'easy',
    title: 'Sitting Is the New Smoking (Sort Of)',
    content: { factText: 'Prolonged sitting (>8 hrs/day) increases mortality risk similar to obesity/smoking — EVEN if you exercise. The fix: movement snacks. Stand/walk 2-5 minutes every 30-60 minutes.', source: 'Annals of Internal Medicine, 2017', relatedFacts: ['A 2-min walk every 30 min reduces glucose spikes by 30%', 'Fidgeting counts! NEAT burns 100-800 cal/day'] },
    xpReward: 10,
    estimatedTime: 15,
    tags: ['sedentary', 'movement', 'neat']
  },
  {
    id: 'health-003',
    type: 'flashcard',
    topic: 'health',
    difficulty: 'medium',
    title: 'VO2 Max: The Strongest Predictor of Longevity',
    content: { front: 'What is VO2 max and why does it matter?', back: 'Maximum oxygen consumption during intense exercise (ml/kg/min).\nEach 1 mL/kg/min increase = 9% lower all-cause mortality.\nElite: 70-85 | Fit: 45-55 | Average: 35-45 | Low (<30): High risk', hint: 'Zone 2 = conversational pace. 80% of training should be Zone 2.' },
    xpReward: 15,
    estimatedTime: 20,
    tags: ['cardio', 'longevity', 'vo2max']
  },
  {
    id: 'health-004',
    type: 'micro-lesson',
    topic: 'health',
    difficulty: 'medium',
    title: 'Protein: How Much Do You Actually Need?',
    content: { lessonSteps: [{ type: 'text', content: 'RDA (0.8g/kg) prevents deficiency. For optimal health/muscle/aging: 1.6-2.2g/kg (0.7-1g/lb). Higher for athletes, elderly, weight loss.' }, { type: 'quiz', question: 'Best single protein source for leucine?', options: ['Chicken breast', 'Whey isolate', 'Eggs', 'Tofu'], correctAnswer: 1 }] },
    xpReward: 20,
    estimatedTime: 35,
    tags: ['protein', 'nutrition', 'muscle']
  },
  {
    id: 'health-005',
    type: 'scenario',
    topic: 'health',
    difficulty: 'medium',
    title: 'You\'re Burned Out. Doctor Says "Exercise More."',
    content: { scenarioText: 'You work 60hrs/week, sleep 5hrs, eat takeout, feel exhausted. Your annual checkup: "Everything looks fine. Exercise 150 min/week." You want to scream.', choices: [{ text: 'Force yourself to gym 5x/week', outcome: 'Adds stress. Cortisol stays high. Injury risk up. Quit in 3 weeks.', xpBonus: 5, trait: 'willpower' }, { text: 'Fix sleep first (7.5hrs non-negotiable)', outcome: 'Foundation. Recovery improves. Appetite regulates. Energy returns.', xpBonus: 25, trait: 'root-cause' }] },
    xpReward: 20,
    estimatedTime: 35,
    tags: ['burnout', 'recovery', 'sleep']
  }
];