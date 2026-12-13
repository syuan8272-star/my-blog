/**
 * Content Database for Microlearning Platform
 * Each card is an interactive learning unit
 * Topics: Science, Tech, History, Psychology, Finance, Languages, Health, Philosophy
 */

export interface LearningCard {
  id: string;
  type: CardType;
  topic: Topic;
  difficulty: 'easy' | 'medium' | 'hard';
  title: string;
  content: CardContent;
  xpReward: number;
  estimatedTime: number; // seconds
  tags: string[];
}

export type CardType = 
  | 'quiz'        // Multiple choice question
  | 'flashcard'   // Front/back card
  | 'poll'        // Opinion question with community results
  | 'fact'        // Interesting fact with "Did you know?"
  | 'micro-lesson' // Mini interactive lesson
  | 'scenario'    // Decision-making scenario
  | 'quote';      // Inspiring quote with reflection

export type Topic = 
  | 'science'
  | 'technology'
  | 'history'
  | 'psychology'
  | 'finance'
  | 'languages'
  | 'health'
  | 'philosophy'
  | 'productivity'
  | 'creativity';

export interface CardContent {
  // Quiz
  question?: string;
  options?: string[];
  correctAnswer?: number;
  explanation?: string;
  
  // Flashcard
  front?: string;
  back?: string;
  hint?: string;
  
  // Poll
  pollQuestion?: string;
  pollOptions?: string[];
  // results loaded dynamically
  
  // Fact
  factText?: string;
  source?: string;
  relatedFacts?: string[];
  
  // Micro-lesson
  lessonSteps?: LessonStep[];
  
  // Scenario
  scenarioText?: string;
  choices?: ScenarioChoice[];
  
  // Quote
  quoteText?: string;
  author?: string;
  reflectionPrompt?: string;
}

export interface LessonStep {
  type: 'text' | 'interactive' | 'quiz';
  content: string;
  // For interactive
  interactionType?: 'drag-drop' | 'tap-reveal' | 'slider' | 'input';
  interactionData?: any;
  // For quiz
  question?: string;
  options?: string[];
  correctAnswer?: number;
}

export interface ScenarioChoice {
  text: string;
  outcome: string;
  xpBonus: number;
  trait?: string; // e.g., 'analytical', 'creative', 'empathetic'
}

// Topic metadata
export const TOPICS: Record<Topic, { name: string; icon: string; color: string; description: string }> = {
  science: { name: 'Science', icon: '🔬', color: '#10B981', description: 'Physics, biology, chemistry & more' },
  technology: { name: 'Technology', icon: '💻', color: '#3B82F6', description: 'AI, coding, gadgets, future tech' },
  history: { name: 'History', icon: '🏛️', color: '#F59E0B', description: 'Events, civilizations, lessons learned' },
  psychology: { name: 'Psychology', icon: '🧠', color: '#EC4899', description: 'Mind, behavior, decision making' },
  finance: { name: 'Finance', icon: '💰', color: '#84CC16', description: 'Money, investing, economics' },
  languages: { name: 'Languages', icon: '🌐', color: '#06B6D4', description: 'Vocabulary, grammar, cultural insights' },
  health: { name: 'Health', icon: '🏃', color: '#EF4444', description: 'Fitness, nutrition, mental wellness' },
  philosophy: { name: 'Philosophy', icon: '🤔', color: '#8B5CF6', description: 'Big ideas, ethics, meaning of life' },
  productivity: { name: 'Productivity', icon: '⚡', color: '#F97316', description: 'Focus, habits, time management' },
  creativity: { name: 'Creativity', icon: '🎨', color: '#D946EF', description: 'Art, design, innovation, writing' },
};

// Difficulty XP multipliers
export const DIFFICULTY_XP = {
  easy: 10,
  medium: 20,
  hard: 35,
};

// Topic IDs for storage
export const TOPIC_IDS = Object.keys(TOPICS) as Topic[];

// Helper to get random cards
export function getRandomCards(cards: LearningCard[], count: number): LearningCard[] {
  const shuffled = [...cards].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// Helper to filter by topic
export function filterByTopics(cards: LearningCard[], topics: Topic[]): LearningCard[] {
  if (topics.length === 0) return cards;
  return cards.filter(card => topics.includes(card.topic));
}