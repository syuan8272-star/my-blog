/**
 * Content Database - Core Types & Topic Config
 */

import type { LearningCard, Topic } from './types';
import { scienceCards } from './science';
import { technologyCards } from './technology';
import { historyCards } from './history';
import { psychologyCards } from './psychology';
import { financeCards } from './finance';
import { languagesCards } from './languages';
import { healthCards } from './health';
import { philosophyCards } from './philosophy';
import { productivityCards } from './productivity';
import { creativityCards } from './creativity';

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

export const TOPIC_IDS = Object.keys(TOPICS) as Topic[];

export const allCards: LearningCard[] = [
  ...scienceCards,
  ...technologyCards,
  ...historyCards,
  ...psychologyCards,
  ...financeCards,
  ...languagesCards,
  ...healthCards,
  ...philosophyCards,
  ...productivityCards,
  ...creativityCards,
];

export const cardsByTopic: Record<Topic, LearningCard[]> = {
  science: scienceCards,
  technology: technologyCards,
  history: historyCards,
  psychology: psychologyCards,
  finance: financeCards,
  languages: languagesCards,
  health: healthCards,
  philosophy: philosophyCards,
  productivity: productivityCards,
  creativity: creativityCards,
};

export function getRandomCards(cards: LearningCard[], count: number): LearningCard[] {
  const shuffled = [...cards].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function filterByTopics(cards: LearningCard[], topics: Topic[]): LearningCard[] {
  if (topics.length === 0) return cards;
  return cards.filter(card => topics.includes(card.topic));
}