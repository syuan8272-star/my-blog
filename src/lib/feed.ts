/**
 * Feed Algorithm - Infinite scroll with smart card selection
 * Balances: topic preferences, difficulty progression, spacing, variety
 */

import type { LearningCard, Topic } from '../data/types';
import { allCards, cardsByTopic } from '../data';

interface FeedOptions {
  selectedTopics: Topic[];
  completedCardIds: string[];
  count?: number;
  excludeIds?: string[];
}

export function generateFeed(options: FeedOptions): LearningCard[] {
  const { selectedTopics, completedCardIds, count = 20, excludeIds = [] } = options;
  
  // Get candidate cards
  let candidates = selectedTopics.length > 0 
    ? selectedTopics.flatMap(topic => cardsByTopic[topic] || [])
    : allCards;
  
  // Filter out completed and excluded
  const excludedSet = new Set([...completedCardIds, ...excludeIds]);
  candidates = candidates.filter(card => !excludedSet.has(card.id));
  
  if (candidates.length === 0) {
    // Fallback: allow repeats if everything exhausted
    candidates = selectedTopics.length > 0 
      ? selectedTopics.flatMap(topic => cardsByTopic[topic] || [])
      : allCards;
    candidates = candidates.filter(card => !excludeIds.includes(card.id));
  }
  
  // Shuffle with weighted distribution
  return selectBalancedCards(candidates, count);
}

function selectBalancedCards(candidates: LearningCard[], count: number): LearningCard[] {
  if (candidates.length <= count) {
    return shuffleArray([...candidates]);
  }
  
  // Group by type and difficulty for variety
  const byType = groupBy(candidates, 'type');
  const byDifficulty = groupBy(candidates, 'difficulty');
  
  const result: LearningCard[] = [];
  const usedIds = new Set<string>();
  
  // First pass: ensure type diversity
  const types = Object.keys(byType) as Array<LearningCard['type']>;
  const cardsPerType = Math.ceil(count / types.length);
  
  for (const type of types) {
    const typeCards = byType[type].filter(c => !usedIds.has(c.id));
    const shuffled = shuffleArray(typeCards);
    const toTake = Math.min(cardsPerType, shuffled.length);
    
    for (let i = 0; i < toTake && result.length < count; i++) {
      result.push(shuffled[i]);
      usedIds.add(shuffled[i].id);
    }
  }
  
  // Second pass: fill remaining with difficulty-balanced selection
  while (result.length < count) {
    const remaining = candidates.filter(c => !usedIds.has(c.id));
    if (remaining.length === 0) break;
    
    // Weight by difficulty (prefer easier cards early, harder later)
    const weighted = remaining.map(card => ({
      card,
      weight: getDifficultyWeight(card.difficulty, result.length / count)
    }));
    
    const selected = weightedRandomSelect(weighted);
    result.push(selected);
    usedIds.add(selected.id);
  }
  
  return result.slice(0, count);
}

function getDifficultyWeight(difficulty: LearningCard['difficulty'], progress: number): number {
  // Early in feed: prefer easy/medium. Later: more hard.
  const baseWeights = { easy: 3, medium: 2, hard: 1 };
  const progressBoost = { easy: 0, medium: progress * 0.5, hard: progress * 1.5 };
  return baseWeights[difficulty] + progressBoost[difficulty];
}

function weightedRandomSelect<T>(items: Array<{ item: T; weight: number }>): T {
  const totalWeight = items.reduce((sum, i) => sum + i.weight, 0);
  let random = Math.random() * totalWeight;
  
  for (const { item, weight } of items) {
    random -= weight;
    if (random <= 0) return item;
  }
  
  return items[items.length - 1].item;
}

function groupBy<T>(array: T[], key: keyof T): Record<string, T[]> {
  return array.reduce((groups, item) => {
    const groupKey = String(item[key]);
    if (!groups[groupKey]) groups[groupKey] = [];
    groups[groupKey].push(item);
    return groups;
  }, {} as Record<string, T[]>);
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Generate more cards for infinite scroll
export function generateMoreCards(
  currentFeed: LearningCard[],
  options: FeedOptions
): LearningCard[] {
  const excludeIds = currentFeed.map(c => c.id);
  return generateFeed({ ...options, excludeIds, count: 10 });
}