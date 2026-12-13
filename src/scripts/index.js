// ShengYuan Feed Page Logic - Premium Microlearning Experience
import { getPreferences, savePreferences, updateStreak, getLevelFromXP, getXPProgress } from '../lib/preferences.js';
import { generateFeed } from '../lib/feed.js';
import { TOPICS, allCards } from '../data/index.js';

// State
let view = 'home';        // content view: 'home' | 'saved'
let activeShelf = '';     // sidebar topic filter ('' = For You, i.e. the user's chosen topics)
let feedGen = 0;          // bumped on every feed reset so stale loadMore calls bail
let topicsDirty = false;  // settings topics changed since the feed was built
const lsSet = k => new Set(JSON.parse(localStorage.getItem(k) || '[]'));
const lsToggle = (k, id) => { const s = lsSet(k); s.has(id) ? s.delete(id) : s.add(id); localStorage.setItem(k, JSON.stringify([...s])); };
let currentFeed = [];
let isLoading = false;
let hasMore = true;
let selectedTopics = [];
let onboardingStep = 1;
let onboardingSelectedTopics = [];

// DOM Elements
const feedList = document.getElementById('feed-list');
const loader = document.getElementById('feed-loader');
const feedEnd = document.getElementById('feed-end');
const onboardingModal = document.getElementById('onboarding-modal');
const settingsModal = document.getElementById('settings-modal');
const topicBtn = document.getElementById('topic-btn');
const settingsBtn = document.getElementById('settings-btn');
const closeSettings = document.getElementById('close-settings');
const fabTopics = document.getElementById('fab-topics');
const xpFill = document.getElementById('xp-fill');
const xpCount = document.getElementById('xp-count');
const streakCount = document.getElementById('streak-count');
const levelBadge = document.getElementById('level-badge');
const celebrationOverlay = document.getElementById('celebration-overlay');
const bottomNav = document.getElementById('bottom-nav');

// Onboarding elements
const onboardingProgress = document.getElementById('onboarding-progress');
const onboardingSteps = document.getElementById('onboarding-steps');
const topicGrid = document.getElementById('topic-grid');
const settingsGrid = document.getElementById('settings-topic-grid');
const onboardingNext1 = document.getElementById('onboarding-next-1');
const onboardingNext2 = document.getElementById('onboarding-next-2');
const onboardingComplete = document.getElementById('onboarding-complete');

// Initialize preferences
const prefs = getPreferences();
selectedTopics = prefs.selectedTopics || [];
updateStreak();

// ========================================
// Utility Functions
// ========================================
function savePrefs(patch) {
  const c = getPreferences();
  savePreferences({ ...c, ...patch, settings: { ...c.settings, ...patch.settings } });
}

function saveSetting(key, value) {
  const c = getPreferences();
  savePreferences({ settings: { ...c.settings, [key]: value } });
}

function haptic(type = 'light') {
  if (navigator.vibrate) {
    const patterns = { light: 10, medium: 20, heavy: 30, success: [10, 50, 10], error: [50, 50, 50] };
    navigator.vibrate(patterns[type] || 10);
  }
}

function playSound(type) {
  const prefs = getPreferences();
  if (!prefs.settings.soundEnabled) return;
  // Using AudioContext for subtle UI sounds
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    const sounds = {
      click: { freq: 800, dur: 0.05, gain: 0.03 },
      success: { freq: 523.25, dur: 0.15, gain: 0.05 },
      error: { freq: 200, dur: 0.2, gain: 0.05 },
      levelup: { freq: 659.25, dur: 0.3, gain: 0.06 },
      complete: { freq: 784, dur: 0.1, gain: 0.04 }
    };
    
    const s = sounds[type] || sounds.click;
    osc.frequency.value = s.freq;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(s.gain, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + s.dur);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + s.dur);
  } catch (e) {}
}

function showXPPopup(xp, element) {
  const popup = document.createElement('div');
  popup.className = 'xp-popup';
  popup.textContent = `+${xp} XP`;
  
  const rect = element.getBoundingClientRect();
  popup.style.left = `${rect.left + rect.width / 2}px`;
  popup.style.top = `${rect.top}px`;
  
  document.body.appendChild(popup);
  setTimeout(() => popup.remove(), 1500);
}

function showCelebration(type, data = {}) {
  const { level, xp, streak } = data;
  
  let icon = '🎉', title = 'Great Job!', subtitle = '';
  const stats = [];
  
  if (type === 'levelup') {
    icon = '⭐';
    title = `Level ${level}!`;
    subtitle = 'You\'re on fire! 🔥';
    stats.push({ value: `Lv.${level}`, label: 'Level' });
  } else if (type === 'streak') {
    icon = '🔥';
    title = `${streak} Day Streak!`;
    subtitle = 'Consistency is key';
    stats.push({ value: streak, label: 'Streak' });
  } else if (type === 'complete') {
    icon = '✨';
    title = 'Card Complete!';
    subtitle = `+${xp} XP earned`;
    stats.push({ value: `+${xp}`, label: 'XP' });
  }
  
  celebrationOverlay.innerHTML = `
    <div class="celebration-card">
      <div class="celebration-icon">${icon}</div>
      <h3 class="celebration-title">${title}</h3>
      <p class="celebration-subtitle">${subtitle}</p>
      ${stats.length ? `<div class="celebration-stats">${stats.map(s => `<div class="celebration-stat"><span class="celebration-stat-value">${s.value}</span><span class="celebration-stat-label">${s.label}</span></div>`).join('')}</div>` : ''}
      <button class="btn btn-primary btn-lg" onclick="closeCelebration()">Continue</button>
    </div>
    <div class="celebration-confetti"></div>
  `;
  
  celebrationOverlay.classList.remove('hidden');
  createConfetti();
  playSound(type === 'levelup' ? 'levelup' : 'success');
  haptic('success');
}

window.closeCelebration = function() {
  celebrationOverlay.classList.add('hidden');
  celebrationOverlay.innerHTML = '';
};

function createConfetti() {
  const container = celebrationOverlay.querySelector('.celebration-confetti');
  if (!container) return;
  
  const colors = ['#D4AF37', '#F5D25A', '#10B981', '#3B82F6', '#EC4899', '#F59E0B'];
  
  for (let i = 0; i < 30; i++) {
    const confetti = document.createElement('div');
    confetti.style.cssText = `
      position: absolute;
      left: ${Math.random() * 100}%;
      top: -10px;
      width: ${Math.random() * 8 + 4}px;
      height: ${Math.random() * 8 + 4}px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      opacity: 0;
      animation: confettiFall ${Math.random() * 1.5 + 1.5}s ease-out forwards;
      animation-delay: ${Math.random() * 0.5}s;
      transform: rotate(${Math.random() * 360}deg);
    `;
    container.appendChild(confetti);
  }
  
  // Add confetti animation keyframes if not exists
  if (!document.getElementById('confetti-styles')) {
    const style = document.createElement('style');
    style.id = 'confetti-styles';
    style.textContent = `@keyframes confettiFall { to { transform: translateY(100vh) rotate(720deg); opacity: 1; } }`;
    document.head.appendChild(style);
  }
}

function updateStats() {
  const prefs = getPreferences();
  const xpProgress = getXPProgress(prefs.totalXP);
  
  streakCount.textContent = prefs.streak;
  xpCount.textContent = prefs.totalXP;
  levelBadge.textContent = `Lv.${xpProgress.currentLevel}`;
  xpFill.style.width = `${Math.round(xpProgress.progress * 100)}%`;
}

// ========================================
// Card Interaction Handlers
// ========================================
function initCard(card) {
  const type = card.dataset.cardType;
  const cardId = card.dataset.cardId;
  const xp = parseInt(card.dataset.xp) || 10;
  const correctAnswer = card.dataset.correct !== '' ? parseInt(card.dataset.correct) : null;
  const topicColor = card.dataset.topicColor;
  
  // Set topic color CSS variable
  card.style.setProperty('--topic-color', topicColor);
  
  switch (type) {
    case 'quiz':
      initQuizCard(card, cardId, xp, correctAnswer);
      break;
    case 'flashcard':
      initFlashcard(card, cardId, xp);
      break;
    case 'fact':
      initFactCard(card, cardId, xp);
      break;
    case 'scenario':
      initScenarioCard(card, cardId, xp);
      break;
    case 'poll':
      initPollCard(card, cardId, xp);
      break;
    case 'quote':
      initQuoteCard(card, cardId, xp);
      break;
    case 'micro-lesson':
      initMicroLesson(card, cardId, xp);
      break;
  }
}

function initQuizCard(card, cardId, xp, correctAnswer) {
  const options = card.querySelectorAll('.option-btn');
  const feedback = card.querySelector('.feedback');
  const feedbackIcon = feedback?.querySelector('.feedback-icon');
  const feedbackTitle = feedback?.querySelector('.feedback-title');
  const feedbackDesc = feedback?.querySelector('.feedback-desc');
  const submitBtn = card.querySelector('.btn-next:not(.hid)');
  const nextBtn = card.querySelector('.btn-next.hid');
  
  let selected = -1;
  let answered = false;
  
  options.forEach((opt, i) => {
    opt.addEventListener('click', () => {
      if (answered) return;
      options.forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      selected = i;
      if (submitBtn) submitBtn.disabled = false;
      playSound('click');
      haptic('light');
    });
  });
  
  submitBtn?.addEventListener('click', () => {
    if (answered || selected === -1) return;
    answered = true;
    const isCorrect = selected === correctAnswer;
    
    options.forEach((opt, i) => {
      opt.classList.add('disabled');
      if (i === correctAnswer) opt.classList.add('correct');
      if (i === selected && !isCorrect) opt.classList.add('incorrect');
    });
    
    if (feedback) {
      feedback.classList.remove('hid');
      feedback.classList.add('visible', isCorrect ? 'correct' : 'incorrect');
      feedbackIcon.textContent = isCorrect ? '✓' : '✗';
      feedbackTitle.textContent = isCorrect ? 'Correct!' : 'Not quite';
      feedbackDesc.textContent = card.querySelector('.card-body')?.dataset.explanation || '';
    }
    
    if (submitBtn) submitBtn.classList.add('hid');
    if (nextBtn) nextBtn.classList.remove('hid');
    
    if (isCorrect) {
      playSound('success');
      haptic('success');
      window.dispatchEvent(new CustomEvent('card:complete', { detail: { cardId, xp } }));
      showXPPopup(xp, submitBtn);
    } else {
      playSound('error');
      haptic('error');
    }
  });
  
  nextBtn?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('card:next', { detail: { cardId } }));
  });
}

function initFlashcard(card, cardId, xp) {
  const container = card.querySelector('.flashcard-container');
  const flipBtn = card.querySelector('.flashcard-flip-btn');
  const feedback = card.querySelector('.feedback');
  const nextBtn = card.querySelector('.btn-next.hid');
  
  let flipped = false;
  let completed = false;
  
  const flip = () => {
    if (completed) return;
    flipped = !flipped;
    container.classList.toggle('flipped', flipped);
    flipBtn.textContent = flipped ? 'Show Front' : 'Flip';
    if (flipped && feedback) { // reveal the "Got it!" confirmation, which completes the card
      feedback.classList.remove('hid');
      feedback.setAttribute('role', 'button'); feedback.tabIndex = 0; feedback.style.cursor = 'pointer';
    }
    playSound('click');
    haptic('light');
  };
  
  container?.addEventListener('click', flip);
  flipBtn?.addEventListener('click', flip);
  
  feedback?.addEventListener('click', () => {
    if (completed) return;
    completed = true;
    feedback.classList.add('hid');
    nextBtn?.classList.remove('hid');
    playSound('complete');
    haptic('success');
    window.dispatchEvent(new CustomEvent('card:complete', { detail: { cardId, xp } }));
    showXPPopup(xp, feedback);
  });
  
  nextBtn?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('card:next', { detail: { cardId } }));
  });
}

function initFactCard(card, cardId, xp) {
  const feedback = card.querySelector('.feedback');
  const nextBtn = card.querySelector('.btn-next');
  
  let completed = false;
  
  feedback?.addEventListener('click', () => {
    if (completed) return;
    completed = true;
    feedback.classList.add('hid');
    playSound('complete');
    haptic('success');
    window.dispatchEvent(new CustomEvent('card:complete', { detail: { cardId, xp } }));
    showXPPopup(xp, feedback);
  });
  
  nextBtn?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('card:next', { detail: { cardId } }));
  });
}

function initScenarioCard(card, cardId, xp) {
  const choices = card.querySelectorAll('.scenario-choice');
  const outcome = card.querySelector('.scenario-outcome');
  const outcomeTitle = outcome?.querySelector('.scenario-outcome-title');
  const outcomeDesc = outcome?.querySelector('.scenario-outcome-desc');
  const outcomeTrait = outcome?.querySelector('.scenario-trait');
  const nextBtn = card.querySelector('.btn-next.hid');
  
  let answered = false;
  
  try {
    const choicesData = JSON.parse(decodeURIComponent(card.dataset.choices || '[]'));
    
    choices.forEach((choice, i) => {
      choice.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const data = choicesData[i];
        
        choices.forEach(c => c.classList.add('disabled'));
        choice.classList.add('selected');
        
        if (outcome && outcomeTitle && outcomeDesc && outcomeTrait) {
          outcome.classList.remove('hid');
          outcomeTitle.innerHTML = `<strong>Result:</strong> ${data.outcome}`;
          outcomeDesc.textContent = data.trait ? `Trait: ${data.trait}` : '';
          outcomeTrait.textContent = data.trait || '';
          outcomeTrait.style.display = data.trait ? 'inline-block' : 'none';
        }
        
        if (nextBtn) nextBtn.classList.remove('hid');
        
        const totalXP = xp + (data.xpBonus || 0);
        playSound('success');
        haptic('success');
        window.dispatchEvent(new CustomEvent('card:complete', { detail: { cardId, xp: totalXP } }));
        showXPPopup(totalXP, choice);
      });
    });
  } catch (e) {
    console.error('Scenario choices parse error:', e);
  }
  
  nextBtn?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('card:next', { detail: { cardId } }));
  });
}

function initPollCard(card, cardId, xp) {
  const options = card.querySelectorAll('.poll-option-btn');
  const voteBtn = card.querySelector('.vote-btn');
  const results = card.querySelector('.poll-results');
  const resultBars = card.querySelectorAll('.poll-result-bar');
  const nextBtn = card.querySelector('.btn-next.hid');
  
  let selected = -1;
  let voted = false;
  
  options.forEach((opt, i) => {
    opt.addEventListener('click', () => {
      if (voted) return;
      options.forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      selected = i;
      if (voteBtn) voteBtn.disabled = false;
      playSound('click');
      haptic('light');
    });
  });
  
  voteBtn?.addEventListener('click', () => {
    if (voted || selected === -1) return;
    voted = true;
    
    // Mock results
    const mock = [Math.random(), Math.random(), Math.random(), Math.random()].slice(0, options.length);
    const sum = mock.reduce((a, b) => a + b, 0);
    const percentages = mock.map(v => Math.round(v / sum * 100));
    
    options.forEach((opt, i) => {
      opt.classList.add('disabled');
      const pct = opt.querySelector('.poll-pct');
      if (pct) pct.textContent = `${percentages[i]}%`;
    });
    
    voteBtn.classList.add('hid');
    results?.classList.remove('hid');
    
    resultBars.forEach((bar, i) => {
      const fill = bar.querySelector('.poll-option-fill');
      const pct = bar.querySelector('.poll-option-pct');
      if (fill) fill.style.width = `${percentages[i]}%`;
      if (pct) pct.textContent = `${percentages[i]}%`;
    });
    
    if (nextBtn) nextBtn.classList.remove('hid');
    
    playSound('success');
    haptic('success');
    window.dispatchEvent(new CustomEvent('card:complete', { detail: { cardId, xp } }));
    showXPPopup(xp, voteBtn);
  });
  
  nextBtn?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('card:next', { detail: { cardId } }));
  });
}

function initQuoteCard(card, cardId, xp) {
  const feedback = card.querySelector('.feedback');
  const nextBtn = card.querySelector('.btn-next');
  
  let completed = false;
  
  feedback?.addEventListener('click', () => {
    if (completed) return;
    completed = true;
    feedback.classList.add('hid');
    playSound('complete');
    haptic('success');
    window.dispatchEvent(new CustomEvent('card:complete', { detail: { cardId, xp } }));
    showXPPopup(xp, feedback);
  });
  
  nextBtn?.addEventListener('click', () => {
    window.dispatchEvent(new CustomEvent('card:next', { detail: { cardId } }));
  });
}

function initMicroLesson(card, cardId, xp) {
  const content = card.querySelector('.lesson-content');
  const progressFill = card.querySelector('.progress-fill');
  const progressLabel = card.querySelector('.progress-label');
  const prevBtn = card.querySelector('.lesson-prev');
  const nextBtn = card.querySelector('.lesson-next');
  const feedback = card.querySelector('.feedback');
  const finalNextBtn = card.querySelector('.btn-next.hid');
  
  let currentStep = 0;
  let completed = false;
  
  try {
    const steps = JSON.parse(decodeURIComponent(card.dataset.steps || '[]'));
    
    function showStep(stepIndex) {
      currentStep = stepIndex;
      const step = steps[stepIndex];
      
      if (!step) return;
      
      if (step.type === 'text') {
        content.innerHTML = `<p>${step.content}</p>`;
      } else if (step.type === 'quiz') {
        content.innerHTML = `
          <div class="micro-quiz">
            <p class="micro-quiz-q">${step.question}</p>
            <div class="micro-quiz-options">
              ${step.options?.map((o, i) => `<button class="option-btn micro-quiz-opt" data-i="${i}"><span class="option-text">${o}</span></button>`).join('') || ''}
            </div>
          </div>
        `;
        
        const quizOptions = content.querySelectorAll('.micro-quiz-opt');
        quizOptions.forEach((opt, i) => {
          opt.addEventListener('click', () => {
            quizOptions.forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
            
            if (i === step.correctAnswer) {
              opt.classList.add('correct');
              setTimeout(() => nextStep(), 500);
            } else {
              opt.classList.add('incorrect');
              setTimeout(() => {
                opt.classList.remove('selected', 'incorrect');
              }, 800);
            }
          });
        });
      } else if (step.type === 'interactive') {
        content.innerHTML = step.content;
      }
      
      progressFill.style.width = `${((stepIndex + 1) / steps.length) * 100}%`;
      progressLabel.textContent = `${stepIndex + 1}/${steps.length}`;
      
      prevBtn.disabled = stepIndex === 0;
      prevBtn.classList.toggle('hid', stepIndex === 0);
      nextBtn.textContent = stepIndex === steps.length - 1 ? 'Finish' : 'Continue →';
    }
    
    function nextStep() {
      if (currentStep < steps.length - 1) {
        showStep(currentStep + 1);
      } else {
        finish();
      }
    }
    
    function finish() {
      completed = true;
      content.classList.add('hid');
      prevBtn.classList.add('hid');
      nextBtn.classList.add('hid');
      feedback?.classList.remove('hid');
      finalNextBtn?.classList.remove('hid');
      
      playSound('success');
      haptic('success');
      window.dispatchEvent(new CustomEvent('card:complete', { detail: { cardId, xp } }));
      showXPPopup(xp, finalNextBtn || nextBtn);
    }
    
    nextBtn.addEventListener('click', nextStep);
    prevBtn.addEventListener('click', () => {
      if (currentStep > 0) showStep(currentStep - 1);
    });
    
    finalNextBtn?.addEventListener('click', () => {
      window.dispatchEvent(new CustomEvent('card:next', { detail: { cardId } }));
    });
    
    showStep(0);
  } catch (e) {
    console.error('Micro-lesson steps parse error:', e);
  }
}

// ========================================
// Feed Management
// ========================================
function handleComplete(cardId, xp) {
  const prefs = getPreferences();
  if (!prefs.completedCardIds?.includes(cardId)) {
    savePreferences({
      completedCardIds: [...(prefs.completedCardIds || []), cardId],
      totalXP: (prefs.totalXP || 0) + xp
    });
  }
  
  const newXP = (prefs.totalXP || 0) + xp;
  const oldLevel = getLevelFromXP(prefs.totalXP || 0);
  const newLevel = getLevelFromXP(newXP);
  
  // Check for level up
  if (newLevel > oldLevel) {
    setTimeout(() => showCelebration('levelup', { level: newLevel }), 300);
  }
  
  // Check for streak milestone
  const newPrefs = getPreferences();
  if (newPrefs.streak > 0 && newPrefs.streak % 7 === 0) {
    setTimeout(() => showCelebration('streak', { streak: newPrefs.streak }), 600);
  }
  
  updateStats();
}

function handleNext(cardId) {
  const card = feedList.querySelector(`[data-card-id="${cardId}"]`);
  if (card) {
    card.classList.add('exiting');
    setTimeout(() => {
      card.remove();
      currentFeed = currentFeed.filter(id => id !== cardId);
      // The scroll observer only fires on visibility changes, so refill when the batch runs low.
      if (view === 'home' && feedList.children.length < 3) loadMore();
    }, 300);
  }
}

async function loadMore() {
  if (isLoading || !hasMore) return;
  isLoading = true;
  loader.classList.remove('hidden');
  
  const gen = feedGen;
  await new Promise(r => setTimeout(r, 400));
  if (gen !== feedGen) return; // feed was reset (shelf/tab switch) while waiting

  const prefs = getPreferences();
  const newCards = generateFeed({
    selectedTopics: activeShelf ? [activeShelf] : prefs.selectedTopics || [],
    completedCardIds: prefs.completedCardIds || [],
    excludeIds: [...currentFeed, ...lsSet('disliked')],
    count: 5
  });

  if (newCards.length === 0) {
    hasMore = false;
    loader.classList.add('hidden');
    feedEnd.textContent = 'You caught up ✨';
    feedEnd.classList.remove('hidden');
    isLoading = false;
    return;
  }
  
  const fragment = document.createDocumentFragment();
  newCards.forEach((card, i) => {
    const article = document.createElement('article');
    article.className = 'card-interactive feed-card entering';
    article.style.animationDelay = `${i * 60}ms`;
    mountCard(article, card);
    fragment.appendChild(article);
    currentFeed.push(card.id);
  });

  feedList.appendChild(fragment);
  loader.classList.add('hidden');
  isLoading = false;
}

// Mirrors the data-* attributes feed.astro puts on server-rendered cards; initCard reads them.
function mountCard(article, card) {
  const enc = v => (v ? encodeURIComponent(JSON.stringify(v)) : '');
  const d = article.dataset;
  d.cardId = card.id; d.topic = card.topic; d.cardType = card.type;
  d.topicColor = (TOPICS[card.topic] || {}).color || '#888';
  d.xp = card.xpReward; d.correct = card.content.correctAnswer ?? '';
  d.choices = enc(card.content.choices); d.steps = enc(card.content.lessonSteps); d.pollOptions = enc(card.content.pollOptions);
  article.innerHTML = renderCardHTML(card);
  initCard(article);
  syncActions(article);
}

function renderCardHTML(card) {
  const m = TOPICS[card.topic] || { color: '#888', icon: '⬜', name: card.topic };
  const topicColor = m.color;
  
  let cardContent = '';
  switch (card.type) {
    case 'quiz':
      cardContent = `<p class="card-question">${card.content.question}</p>
        <div class="card-options" role="radiogroup">
          ${card.content.options.map((o, i) => `<button class="option-btn" data-i="${i}" role="radio"><span class="option-letter">${String.fromCharCode(65+i)}</span><span class="option-text">${o}</span></button>`).join('')}
        </div>
        <div class="feedback hid"><div class="feedback-icon"></div><div class="feedback-text"><div class="feedback-title"></div><div class="feedback-desc"></div></div></div>
        <button class="btn btn-primary btn-next" disabled>Submit</button>
        <button class="btn btn-primary btn-next hid">Next →</button>`;
      break;
    case 'flashcard':
      cardContent = `<div class="flashcard-container" data-side="front">
        <div class="flashcard-inner">
          <div class="flashcard-side flashcard-front"><p>${card.content.front}</p>${card.content.hint ? `<p class="flashcard-hint">💡 ${card.content.hint}</p>` : ''}</div>
          <div class="flashcard-side flashcard-back"><p>${card.content.back}</p></div>
        </div>
      </div>
      <button class="btn btn-primary flashcard-flip-btn">Flip</button>
      <div class="feedback hid"><div class="feedback-icon">✓</div><div class="feedback-text"><div class="feedback-title">Got it!</div></div></div>
      <button class="btn btn-primary btn-next hid">Next →</button>`;
      break;
    case 'fact':
      cardContent = `<div class="fact-icon">💡</div>
        <p class="fact-text">${card.content.factText}</p>
        ${card.content.source ? `<p class="fact-source">Source: ${card.content.source}</p>` : ''}
        ${card.content.relatedFacts?.length ? `<details class="fact-related"><summary>Related facts</summary><ul>${card.content.relatedFacts.map(f => `<li>${f}</li>`).join('')}</ul></details>` : ''}
        <div class="feedback"><div class="feedback-icon">✓</div><div class="feedback-text"><div class="feedback-title">Learned!</div></div></div>
        <button class="btn btn-primary btn-next">Next →</button>`;
      break;
    case 'scenario':
      cardContent = `<div class="scenario-icon">🎭</div>
        <p class="scenario-text">${card.content.scenarioText}</p>
        <div class="scenario-choices">
          ${card.content.choices?.map((ch, i) => `<button class="scenario-choice" data-i="${i}"><span>${ch.text}</span></button>`).join('') || ''}
        </div>
        <div class="scenario-outcome hid"><div class="scenario-outcome-title"></div><div class="scenario-outcome-desc"></div><span class="scenario-trait"></span></div>
        <button class="btn btn-primary btn-next hid">Next →</button>`;
      break;
    case 'poll':
      cardContent = `<div class="poll-icon">📊</div>
        <p class="poll-question">${card.content.pollQuestion}</p>
        <div class="poll-options" role="radiogroup">
          ${card.content.pollOptions.map((o, i) => `<button class="option-btn poll-option-btn" data-i="${i}" role="radio"><span class="option-text">${o}</span><span class="poll-pct">0%</span></button>`).join('')}
        </div>
        <button class="btn btn-primary btn-next vote-btn hid" disabled>Vote</button>
        <div class="poll-results hid">
          <p class="poll-results-title">Community Results:</p>
          <div class="poll-results-bars">
            ${card.content.pollOptions.map((o, i) => `<div class="poll-result-bar"><span>${o}</span><div class="poll-option-bar"><div class="poll-option-fill" style="width:0%"></div></div><span class="poll-option-pct">0%</span></div>`).join('')}
          </div>
        </div>
        <button class="btn btn-primary btn-next hid">Next →</button>`;
      break;
    case 'quote':
      cardContent = `<div class="quote-icon">💭</div>
        <blockquote class="quote-text">"${card.content.quoteText}"</blockquote>
        <cite class="quote-author">— ${card.content.author}</cite>
        ${card.content.reflectionPrompt ? `<p class="quote-reflection">🤔 ${card.content.reflectionPrompt}</p>` : ''}
        <div class="feedback"><div class="feedback-icon">✓</div><div class="feedback-text"><div class="feedback-title">Reflected!</div></div></div>
        <button class="btn btn-primary btn-next">Next →</button>`;
      break;
    case 'micro-lesson':
      const steps = card.content.lessonSteps || [];
      cardContent = `<div class="progress-bar"><div class="progress-track"><div class="progress-fill" style="width:0%"></div></div><span class="progress-label">1/${steps.length}</span></div>
        <div class="lesson-content" data-step="0"><p>${steps[0]?.content || ''}</p></div>
        <div class="lesson-nav"><button class="btn btn-secondary lesson-nav-btn lesson-prev hid" disabled>Back</button><button class="btn btn-primary lesson-nav-btn lesson-next">Continue →</button></div>
        <div class="feedback hid"><div class="feedback-icon">✓</div><div class="feedback-text"><div class="feedback-title">Done!</div></div></div>
        <button class="btn btn-primary btn-next hid">Next →</button>`;
      break;
  }
  
  return `
    <div class="card-header">
      <span class="badge badge-topic" style="--topic-color: ${topicColor}">${m.icon} ${m.name}</span>
      <span class="badge badge-difficulty ${card.difficulty}">${card.difficulty}</span>
    </div>
    <h3 class="card-title">${card.title}</h3>
    <div class="card-body" data-explanation="${String(card.content.explanation || '').replace(/"/g, '&quot;')}">${cardContent}</div>
    <div class="card-footer">
      <span class="xp-reward">+${card.xpReward} XP</span>
      <span class="est-time">⏱ ${card.estimatedTime}s</span>
    </div>
    <div class="action-bar"><button data-a="share" aria-label="Share">⤴</button><button data-a="dislike" aria-label="Not interested">👎</button><button data-a="like" aria-label="Like">👍</button><button data-a="save" aria-label="Save">🔖</button></div>
  `;
}

// ========================================
// Onboarding Flow
// ========================================
function showOnboardingStep(step) {
  onboardingStep = step;
  
  // Update progress
  const progressSteps = onboardingProgress?.querySelectorAll('.onboarding-progress-step');
  progressSteps?.forEach((s, i) => {
    s.classList.toggle('active', i < step);
  });
  
  // Show/hide steps
  const steps = onboardingSteps?.querySelectorAll('.onboarding-step');
  steps?.forEach((s, i) => {
    if (i + 1 === step) {
      s.classList.remove('hidden');
      s.classList.remove('exiting');
    } else {
      s.classList.add('exiting');
      setTimeout(() => s.classList.add('hidden'), 200);
    }
  });
}

function initOnboarding() {
  // Step 1: Welcome
  onboardingNext1?.addEventListener('click', () => {
    playSound('click');
    haptic('light');
    showOnboardingStep(2);
  });
  
  // Step 2: Topic Selection
  if (topicGrid) {
    topicGrid.querySelectorAll('.topic-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        const t = pill.dataset.topic;
        const i = onboardingSelectedTopics.indexOf(t);
        
        if (i >= 0) {
          onboardingSelectedTopics.splice(i, 1);
          pill.classList.remove('selected');
          pill.setAttribute('aria-checked', 'false');
        } else {
          onboardingSelectedTopics.push(t);
          pill.classList.add('selected');
          pill.setAttribute('aria-checked', 'true');
        }
        
        onboardingNext2.disabled = onboardingSelectedTopics.length < 3;
        playSound('click');
        haptic('light');
      });
    });
  }
  
  onboardingNext2?.addEventListener('click', () => {
    if (onboardingSelectedTopics.length >= 3) {
      playSound('click');
      haptic('light');
      showOnboardingStep(3);
    }
  });
  
  // Step 3: Complete
  onboardingComplete?.addEventListener('click', () => {
    savePrefs({
      selectedTopics: onboardingSelectedTopics,
      hasCompletedOnboarding: true
    });
    playSound('success');
    haptic('success');
    closeModal(onboardingModal);
    location.reload();
  });
}

// ========================================
// Settings Modal
// ========================================
function initSettings() {
  // Initialize topic selection in settings
  if (settingsGrid) {
    settingsGrid.querySelectorAll('.topic-pill').forEach(pill => {
      const topic = pill.dataset.topic;
      if (prefs.selectedTopics.includes(topic)) {
        pill.classList.add('selected');
        pill.setAttribute('aria-checked', 'true');
      }
      
      pill.addEventListener('click', () => {
        const t = pill.dataset.topic;
        const i = selectedTopics.indexOf(t);
        
        if (i >= 0) {
          selectedTopics.splice(i, 1);
          pill.classList.remove('selected');
          pill.setAttribute('aria-checked', 'false');
        } else {
          selectedTopics.push(t);
          pill.classList.add('selected');
          pill.setAttribute('aria-checked', 'true');
        }
        
        savePrefs({ selectedTopics });
        topicsDirty = true;
        playSound('click');
        haptic('light');
      });
    });
  }
  
  // Toggles
  const toggles = {
    'sound-toggle': 'soundEnabled',
    'haptics-toggle': 'hapticsEnabled',
    'reduced-motion-toggle': 'reducedMotion',
    'dark-mode-toggle': 'theme'
  };
  
  Object.entries(toggles).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (!el) return;
    
    if (key === 'theme') {
      el.classList.toggle('checked', prefs.settings.theme !== 'light');
      el.addEventListener('click', () => {
        const newTheme = prefs.settings.theme === 'dark' ? 'light' : 'dark';
        saveSetting('theme', newTheme);
        el.classList.toggle('checked', newTheme !== 'light');
        document.documentElement.classList.remove('light', 'dark');
        document.body.classList.remove('light', 'dark');
        document.documentElement.classList.add(newTheme);
        document.body.classList.add(newTheme);
        localStorage.setItem('theme', newTheme);
        playSound('click');
        haptic('light');
      });
    } else {
      el.classList.toggle('checked', prefs.settings[key]);
      el.addEventListener('click', () => {
        const checked = !el.classList.contains('checked');
        el.classList.toggle('checked', checked);
        saveSetting(key, checked);
        playSound('click');
        haptic('light');
      });
    }
  });
  
  // Reset data
  document.getElementById('reset-data')?.addEventListener('click', () => {
    if (confirm('Reset all progress? This cannot be undone.')) {
      localStorage.clear();
      location.reload();
    }
  });
}

// ========================================
// Modal Management
// ========================================
function openModal(modal) {
  modal.classList.remove('hidden');
  modal.classList.add('visible'); // the modal element is itself the .modal-overlay
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  modal.classList.add('hidden');
  modal.classList.remove('visible');
  document.body.style.overflow = '';
  if (modal === settingsModal) {
    highlightNav(view); // leave "Profile" highlighted no longer
    if (topicsDirty) { topicsDirty = false; activeShelf = ''; document.querySelectorAll('.shelf').forEach(b => b.classList.toggle('active', b.dataset.topic === '')); if (view === 'home') showHome(true); }
  }
}

// ========================================
// Bottom Navigation
// ========================================
function initShelves() {
  const shelves = document.querySelectorAll('.shelf');
  shelves.forEach(btn => btn.addEventListener('click', () => {
    shelves.forEach(b => b.classList.toggle('active', b === btn));
    activeShelf = btn.dataset.topic;
    showHome(true);
  }));
  document.getElementById('shelf-search')?.addEventListener('input', e => {
    const q = e.target.value.toLowerCase();
    shelves.forEach(b => { b.hidden = !!q && !b.textContent.toLowerCase().includes(q) && b.dataset.topic !== ''; });
    feedList.querySelectorAll('.feed-card').forEach(c => { c.hidden = !!q && !c.textContent.toLowerCase().includes(q); });
  });
}

// Highlight one entry in both the top pill nav and the mobile bottom nav.
function highlightNav(name) {
  document.querySelectorAll('.pill-nav-item').forEach(i => i.classList.toggle('active', i.dataset.view === name));
  bottomNav?.querySelectorAll('.bottom-nav-item').forEach(i => i.classList.toggle('active', (i.dataset.nav === 'feed' ? 'home' : i.dataset.nav) === name));
}

function resetFeed() {
  feedGen++;
  isLoading = false;
  feedList.innerHTML = '';
  currentFeed = [];
  feedEnd.classList.add('hidden');
}

// force = rebuild even if already on Home (new shelf / changed topics)
function showHome(force = false) {
  const wasHome = view === 'home';
  view = 'home';
  highlightNav('home');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (wasHome && !force) return;
  resetFeed();
  hasMore = true;
  loadMore();
}

function showSaved() {
  view = 'saved';
  highlightNav('saved');
  resetFeed();
  hasMore = false; // saved list is finite; stop infinite scroll
  loader.classList.add('hidden');
  const ids = getPreferences().bookmarkedCardIds || [];
  ids.map(id => allCards.find(c => c.id === id)).filter(Boolean).forEach(card => {
    const article = document.createElement('article');
    article.className = 'card-interactive feed-card';
    mountCard(article, card);
    feedList.appendChild(article);
    currentFeed.push(card.id);
  });
  feedEnd.textContent = ids.length ? 'That’s everything you saved.' : 'Nothing saved yet — tap 🔖 on any card.';
  feedEnd.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function syncActions(card) {
  const id = card.dataset.cardId;
  card.querySelector('[data-a=save]')?.classList.toggle('on', (getPreferences().bookmarkedCardIds || []).includes(id));
  card.querySelector('[data-a=like]')?.classList.toggle('on', lsSet('liked').has(id));
}

function initNav() {
  const go = name => {
    playSound('click'); haptic('light');
    if (name === 'home') showHome();
    else if (name === 'saved') showSaved();
    else { highlightNav('profile'); openModal(settingsModal); }
  };
  document.querySelectorAll('.pill-nav-item').forEach(i => i.addEventListener('click', () => go(i.dataset.view)));
  bottomNav?.querySelectorAll('.bottom-nav-item').forEach(i => i.addEventListener('click', () => go(i.dataset.nav === 'feed' ? 'home' : i.dataset.nav)));
  // FAB opens the settings modal, which holds the topic picker
  fabTopics?.addEventListener('click', () => { openModal(settingsModal); playSound('click'); haptic('medium'); });

  // Card action bar (share / dislike / like / save), delegated so it works for every card
  feedList.addEventListener('click', e => {
    const btn = e.target.closest('[data-a]');
    const card = btn?.closest('.feed-card');
    if (!card) return;
    const id = card.dataset.cardId, a = btn.dataset.a;
    if (a === 'like') lsToggle('liked', id);
    if (a === 'save') {
      const ids = getPreferences().bookmarkedCardIds || [];
      savePreferences({ bookmarkedCardIds: ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id] });
      if (view === 'saved') { card.remove(); if (!feedList.children.length) showSaved(); return; }
    }
    if (a === 'dislike') {
      lsToggle('disliked', id); card.remove();
      if (view === 'home' && feedList.children.length < 3) loadMore();
      return;
    }
    if (a === 'share') {
      const url = `${location.origin}/feed`, title = card.querySelector('.card-title')?.textContent || 'ShengYuan';
      if (navigator.share) navigator.share({ title, url }).catch(() => {});
      else navigator.clipboard?.writeText(url).then(() => { btn.textContent = '✓'; setTimeout(() => (btn.textContent = '⤴'), 1200); });
    }
    syncActions(card);
  });
}

// ========================================
// Infinite Scroll Observer
// ========================================
const obs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting && !isLoading && hasMore) {
      loadMore();
    }
  });
}, { rootMargin: '300px' });

obs.observe(loader);

// ========================================
// Event Listeners
// ========================================
window.addEventListener('card:complete', e => {
  const { cardId, xp } = e.detail;
  handleComplete(cardId, xp);
});

window.addEventListener('card:next', e => {
  const { cardId } = e.detail;
  handleNext(cardId);
});

// Modal backdrop clicks
[onboardingModal, settingsModal].forEach(modal => {
  modal?.addEventListener('click', e => {
    if (e.target === modal) closeModal(modal);
  });
});

// Escape key
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    [onboardingModal, settingsModal].forEach(m => m?.classList.contains('hidden') || closeModal(m));
  }
});

// Topic/Settings buttons
topicBtn?.addEventListener('click', () => openModal(settingsModal));
closeSettings?.addEventListener('click', () => closeModal(settingsModal));

// ========================================
// Initialization
// ========================================
function init() {
  // Initialize all cards
  document.querySelectorAll('.feed-card[data-card-id]').forEach(card => {
    initCard(card);
    syncActions(card);
    currentFeed.push(card.dataset.cardId);
  });
  
  // Initialize stats
  updateStats();
  
  // Initialize onboarding
  initOnboarding();
  
  // Initialize settings
  initSettings();
  
  // Initialize bottom nav
  initNav();
  initShelves();
  
  // Show onboarding if needed
  if (!prefs.hasCompletedOnboarding) {
    openModal(onboardingModal);
  }
  
  // Initialize toggles in settings
  document.getElementById('sound-toggle')?.classList.toggle('checked', prefs.settings.soundEnabled);
  document.getElementById('haptics-toggle')?.classList.toggle('checked', prefs.settings.hapticsEnabled);
  document.getElementById('reduced-motion-toggle')?.classList.toggle('checked', prefs.settings.reducedMotion);
  document.getElementById('dark-mode-toggle')?.classList.toggle('checked', prefs.settings.theme !== 'light');
}

// Start
init();
