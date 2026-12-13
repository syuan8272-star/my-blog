import type { LearningCard } from './types';

export const productivityCards: LearningCard[] = [
  {
    id: 'prod-001',
    type: 'quiz',
    topic: 'productivity',
    difficulty: 'easy',
    title: 'The 2-Minute Rule (GTD)',
    content: { question: 'David Allen\'s 2-Minute Rule states:', options: ['Work in 2-minute sprints', 'If it takes <2 minutes, do it now', 'Plan your day in 2 minutes', 'Check email every 2 minutes'], correctAnswer: 1, explanation: 'If a task takes less than 2 minutes, do it immediately rather than capturing/organizing it.' },
    xpReward: 10,
    estimatedTime: 15,
    tags: ['gtd', 'task-management']
  },
  {
    id: 'prod-002',
    type: 'fact',
    topic: 'productivity',
    difficulty: 'easy',
    title: 'Multitasking Is a Myth',
    content: { factText: 'The brain doesn\'t multitask — it task-switches. Each switch costs ~23 minutes to fully refocus (UC Irvine). "Heavy multitaskers" perform WORSE on cognitive tests.', source: 'Gloria Mark, UC Irvine; Stanford studies', relatedFacts: ['Context switching depletes glucose → decision fatigue', 'Deep Work (Cal Newport): 4hrs focused = 8hrs fragmented'] },
    xpReward: 10,
    estimatedTime: 15,
    tags: ['multitasking', 'deep-work', 'focus']
  },
  {
    id: 'prod-003',
    type: 'flashcard',
    topic: 'productivity',
    difficulty: 'medium',
    title: 'Eisenhower Matrix',
    content: { front: 'Categorize tasks by Urgent vs Important:', back: 'Q1: Urgent + Important → DO NOW (crises, deadlines)\nQ2: Not Urgent + Important → SCHEDULE (strategy, health, learning)\nQ3: Urgent + Not Important → DELEGATE (interruptions, some emails)\nQ4: Not Urgent + Not Important → DELETE (scrolling, busywork)', hint: 'Q2 = "Quality" quadrant. Prevention > cure.' },
    xpReward: 15,
    estimatedTime: 20,
    tags: ['eisenhower', 'prioritization']
  },
  {
    id: 'prod-004',
    type: 'micro-lesson',
    topic: 'productivity',
    difficulty: 'medium',
    title: 'Deep Work: The Superpower of the 21st Century',
    content: { lessonSteps: [{ type: 'text', content: 'Cal Newport: Deep Work = professional activities performed in distraction-free concentration that push cognitive capabilities to their limit.' }, { type: 'quiz', question: 'Newport\'s 4 rules of deep work:', options: ['Work deeply, embrace boredom, quit social media, drain the shallows', 'Work 12hrs, no sleep, no friends, no fun', 'Multitask efficiently, use tools, delegate, automate', 'Plan extensively, execute perfectly, review daily, optimize weekly'], correctAnswer: 0 }] },
    xpReward: 20,
    estimatedTime: 35,
    tags: ['deep-work', 'cal-newport', 'focus']
  },
  {
    id: 'prod-005',
    type: 'scenario',
    topic: 'productivity',
    difficulty: 'medium',
    title: 'Inbox Zero: Myth or Method?',
    content: { scenarioText: 'You have 347 unread emails. You spend 2 hours clearing to zero. Tomorrow: 47 new. The cycle repeats. Is Inbox Zero worth it?', choices: [{ text: 'Yes — process to zero daily', outcome: 'Mental clarity. But high maintenance. Works if email = your job.', xpBonus: 15, trait: 'processor' }, { text: 'Hybrid — zero for "action required" only', outcome: 'Best of both. Action folder = zero. Everything else = archive. Low friction.', xpBonus: 25, trait: 'pragmatist' }] },
    xpReward: 20,
    estimatedTime: 30,
    tags: ['email', 'inbox-zero', 'gtd']
  }
];