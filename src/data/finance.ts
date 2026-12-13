import type { LearningCard } from './types';

export const financeCards: LearningCard[] = [
  {
    id: 'fin-001',
    type: 'quiz',
    topic: 'finance',
    difficulty: 'easy',
    title: 'The Rule of 72',
    content: { question: 'At 8% annual return, how many years to double your money?', options: ['6 years', '9 years', '12 years', '18 years'], correctAnswer: 1, explanation: 'Rule of 72: 72 ÷ interest rate = years to double. 72 ÷ 8 = 9 years.' },
    xpReward: 10,
    estimatedTime: 15,
    tags: ['compound-interest', 'investing']
  },
  {
    id: 'fin-002',
    type: 'fact',
    topic: 'finance',
    difficulty: 'easy',
    title: 'Inflation Is a Silent Wealth Destroyer',
    content: { factText: 'At 3% inflation, your money loses half its purchasing power in 24 years (Rule of 72: 72÷3=24). At 7% inflation, half in ~10 years.', source: 'BLS CPI data', relatedFacts: ['$100 in 2000 = $180+ today for same goods', 'Stocks historically beat inflation by ~7% annually'] },
    xpReward: 10,
    estimatedTime: 15,
    tags: ['inflation', 'purchasing-power']
  },
  {
    id: 'fin-003',
    type: 'flashcard',
    topic: 'finance',
    difficulty: 'medium',
    title: 'ETF vs Mutual Fund',
    content: { front: 'Key differences:', back: 'ETF: Trades like stock (intraday), lower fees (0.03-0.5%), tax-efficient\nMutual Fund: Trades at NAV (end of day), higher fees (0.5-2%), capital gains distributions', hint: 'ETF = Exchange Traded Fund. Think "stock-like mutual fund"' },
    xpReward: 15,
    estimatedTime: 20,
    tags: ['investing', 'etfs']
  },
  {
    id: 'fin-004',
    type: 'micro-lesson',
    topic: 'finance',
    difficulty: 'medium',
    title: 'The Power of Index Fund Investing',
    content: { lessonSteps: [{ type: 'text', content: 'Jack Bogle (Vanguard founder) created the first index fund in 1976. His insight: most active managers can\'t beat the market after fees.' }, { type: 'quiz', question: 'What % of active managers beat S&P 500 over 15 years?', options: ['~50%', '~25%', '~10%', '~5%'], correctAnswer: 2 }] },
    xpReward: 20,
    estimatedTime: 40,
    tags: ['index-funds', 'bogle', 'fees']
  },
  {
    id: 'fin-005',
    type: 'scenario',
    topic: 'finance',
    difficulty: 'medium',
    title: 'Market Crashes 30% — What Do You Do?',
    content: { scenarioText: 'Your $100k portfolio drops to $70k in 3 months. News headlines: "Recession Imminent," "Worst Crash Since 2008." Your stomach churns.', choices: [{ text: 'Sell everything — preserve what\'s left', outcome: 'Lock in 30% loss. Miss the recovery.', xpBonus: 5, trait: 'panic' }, { text: 'Hold — this is normal', outcome: 'Historically correct. S&P 500 has recovered from every crash.', xpBonus: 20, trait: 'disciplined' }] },
    xpReward: 20,
    estimatedTime: 35,
    tags: ['market-psychology', 'crashes']
  }
];