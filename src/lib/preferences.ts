/**
 * User Preferences & State Management
 * Uses localStorage for persistence without requiring sign-in
 */

import type { Topic } from '../data/types';

export interface UserPreferences {
  selectedTopics: Topic[];
  hasCompletedOnboarding: boolean;
  streak: number;
  lastActiveDate: string; // ISO date string
  totalXP: number;
  completedCardIds: string[];
  bookmarkedCardIds: string[];
  settings: {
    soundEnabled: boolean;
    hapticsEnabled: boolean;
    reducedMotion: boolean;
    theme: 'light' | 'dark' | 'system';
  };
}

export const DEFAULT_PREFERENCES: UserPreferences = {
  selectedTopics: [],
  hasCompletedOnboarding: false,
  streak: 0,
  lastActiveDate: '',
  totalXP: 0,
  completedCardIds: [],
  bookmarkedCardIds: [],
  settings: {
    soundEnabled: true,
    hapticsEnabled: true,
    reducedMotion: false,
    theme: 'system',
  },
};

const STORAGE_KEY = 'shengyuan_preferences';

export function getPreferences(): UserPreferences {
  // SSR-safe: return defaults during build/SSR
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    return DEFAULT_PREFERENCES;
  }
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return DEFAULT_PREFERENCES;
    
    const parsed = JSON.parse(stored);
    return { ...DEFAULT_PREFERENCES, ...parsed, settings: { ...DEFAULT_PREFERENCES.settings, ...parsed.settings } };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export function savePreferences(prefs: Partial<UserPreferences>): UserPreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFERENCES;
  
  const current = getPreferences();
  const updated = { ...current, ...prefs, settings: { ...current.settings, ...prefs.settings } };
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('Failed to save preferences:', e);
  }
  
  return updated;
}

export function updateStreak(): { streak: number; isNewDay: boolean } {
  // SSR-safe: return defaults during build/SSR
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    return { streak: 0, isNewDay: false };
  }
  
  const prefs = getPreferences();
  const today = new Date().toISOString().split('T')[0];
  const lastDate = prefs.lastActiveDate;
  
  let newStreak = prefs.streak;
  let isNewDay = false;
  
  if (lastDate !== today) {
    isNewDay = true;
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    
    if (lastDate === yesterdayStr) {
      newStreak += 1;
    } else if (lastDate !== '') {
      newStreak = 1; // Streak broken
    } else {
      newStreak = 1; // First day
    }
    
    savePreferences({ streak: newStreak, lastActiveDate: today });
  }
  
  return { streak: newStreak, isNewDay };
}

export function addXP(amount: number): number {
  const prefs = getPreferences();
  const newTotal = prefs.totalXP + amount;
  savePreferences({ totalXP: newTotal });
  return newTotal;
}

export function markCardCompleted(cardId: string): void {
  const prefs = getPreferences();
  if (!prefs.completedCardIds.includes(cardId)) {
    savePreferences({ completedCardIds: [...prefs.completedCardIds, cardId] });
  }
}

export function isCardCompleted(cardId: string): boolean {
  const prefs = getPreferences();
  return prefs.completedCardIds.includes(cardId);
}

export function toggleBookmark(cardId: string): boolean {
  const prefs = getPreferences();
  const isBookmarked = prefs.bookmarkedCardIds.includes(cardId);
  
  if (isBookmarked) {
    savePreferences({ bookmarkedCardIds: prefs.bookmarkedCardIds.filter(id => id !== cardId) });
    return false;
  } else {
    savePreferences({ bookmarkedCardIds: [...prefs.bookmarkedCardIds, cardId] });
    return true;
  }
}

export function isBookmarked(cardId: string): boolean {
  const prefs = getPreferences();
  return prefs.bookmarkedCardIds.includes(cardId);
}

export function resetPreferences(): UserPreferences {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
  return DEFAULT_PREFERENCES;
}

// Level calculation
export function getLevelFromXP(xp: number): number {
  // Exponential curve: level = floor(sqrt(xp / 100))
  return Math.floor(Math.sqrt(xp / 100)) + 1;
}

export function getXPForLevel(level: number): number {
  return (level - 1) ** 2 * 100;
}

export function getXPProgress(xp: number): { currentLevel: number; currentLevelXP: number; nextLevelXP: number; progress: number } {
  const currentLevel = getLevelFromXP(xp);
  const currentLevelXP = getXPForLevel(currentLevel);
  const nextLevelXP = getXPForLevel(currentLevel + 1);
  const progress = (xp - currentLevelXP) / (nextLevelXP - currentLevelXP);
  
  return { currentLevel, currentLevelXP, nextLevelXP, progress: Math.max(0, Math.min(1, progress)) };
}