// ShengYuan Feed Page Logic
import { getPreferences, savePreferences, updateStreak, getLevelFromXP, getXPProgress } from '../lib/preferences.js';
import { generateFeed } from '../lib/feed.js';
import { TOPICS, TOPIC_IDS } from '../data/index.js';

let currentFeed = [];
let isLoading = false;
let hasMore = true;
let selectedTopics = [];

const feed = document.getElementById('feed-container');
const loader = document.getElementById('feed-loader');
const feedEnd = document.getElementById('feed-end');
const onboarding = document.getElementById('onboarding-modal');
const settings = document.getElementById('settings-modal');
const topicBtn = document.getElementById('topic-btn');
const settingsBtn = document.getElementById('settings-btn');
const closeSettings = document.getElementById('close-settings');
const startBtn = document.getElementById('start-learning');
const topicGrid = document.getElementById('topic-grid');
const settingsGrid = document.getElementById('settings-topic-grid');
const xpFill = document.getElementById('xp-fill');
const xpCount = document.getElementById('xp-count');
const streakCount = document.getElementById('streak-count');
const levelBadge = document.getElementById('level-badge');

const prefs = getPreferences();
selectedTopics = prefs.selectedTopics || [];
updateStreak();

if (topicGrid) {
  topicGrid.querySelectorAll('.topic-pill').forEach(pill => {
    pill.onclick = () => {
      const t = pill.dataset.topic;
      const i = selectedTopics.indexOf(t);
      if (i >= 0) { selectedTopics.splice(i,1); pill.classList.remove('selected'); pill.setAttribute('aria-checked','false'); }
      else { selectedTopics.push(t); pill.classList.add('selected'); pill.setAttribute('aria-checked','true'); }
      startBtn.disabled = selectedTopics.length < 3;
    };
  });
}

if (settingsGrid) {
  settingsGrid.querySelectorAll('.topic-pill').forEach(pill => {
    pill.onclick = () => {
      const t = pill.dataset.topic;
      const i = selectedTopics.indexOf(t);
      if (i >= 0) { selectedTopics.splice(i,1); pill.classList.remove('selected'); pill.setAttribute('aria-checked','false'); }
      else { selectedTopics.push(t); pill.classList.add('selected'); pill.setAttribute('aria-checked','true'); }
      savePrefs({ selectedTopics });
    };
  });
}

startBtn?.addEventListener('click', () => {
  if (selectedTopics.length >= 3) {
    savePrefs({ selectedTopics, hasCompletedOnboarding: true });
    onboarding.classList.add('hidden');
    location.reload();
  }
});

const open = m => { m.classList.remove('hidden'); document.body.style.overflow = 'hidden'; };
const close = m => { m.classList.add('hidden'); document.body.style.overflow = ''; };
topicBtn?.addEventListener('click', () => open(settings));
settingsBtn?.addEventListener('click', () => open(settings));
closeSettings?.addEventListener('click', () => close(settings));

document.getElementById('sound-toggle')?.addEventListener('change', e => saveSetting('soundEnabled', e.target.checked));
document.getElementById('haptics-toggle')?.addEventListener('change', e => saveSetting('hapticsEnabled', e.target.checked));
document.getElementById('reduced-motion-toggle')?.addEventListener('change', e => saveSetting('reducedMotion', e.target.checked));
document.getElementById('reset-data')?.addEventListener('click', () => { if(confirm('Reset all progress?')) { localStorage.clear(); location.reload(); } });

window.addEventListener('card:complete', e => { const {cardId, xp} = e.detail; handleComplete(cardId, xp); });
window.addEventListener('card:next', e => { const {cardId} = e.detail; handleNext(cardId); });

const obs = new IntersectionObserver(entries => { entries.forEach(en => { if(en.isIntersecting && !isLoading && hasMore) loadMore(); }); }, {rootMargin: '200px'});
obs.observe(loader);

function savePrefs(patch) { const c = getPreferences(); savePreferences({...c,...patch,settings:{...c.settings,...patch.settings}}); }
function saveSetting(k,v) { const c = getPreferences(); savePreferences({settings:{...c.settings,[k]:v}}); }
function handleComplete(id,xp) { const c = getPreferences(); if(!c.completedCardIds?.includes(id)) savePreferences({completedCardIds:[...(c.completedCardIds||[]),id],totalXP:(c.totalXP||0)+xp}); const nx=(c.totalXP||0)+xp; xpCount.textContent=nx; const lv=Math.floor(Math.sqrt(nx/100))+1; levelBadge.textContent='Lv.'+lv; const prog=(nx-(lv-1)**2*100)/(lv**2*100-(lv-1)**2*100); xpFill.style.width=Math.round(Math.max(0,Math.min(1,prog))*100)+'%'; if(navigator.vibrate) navigator.vibrate(10); }
function handleNext(id) { const el=feed.querySelector('[data-card-id="'+id+'"]'); if(el){ el.style.animation='slideOut .3s ease forwards'; setTimeout(()=>el.remove(),300);} currentFeed=currentFeed.filter(x=>x!==id); }

async function loadMore() { if(isLoading||!hasMore)return; isLoading=true; loader.classList.remove('hidden'); await new Promise(r=>setTimeout(r,500)); const p=getPreferences(); const nc=generateFeed({selectedTopics:p.selectedTopics||[],completedCardIds:p.completedCardIds||[],excludeIds:currentFeed,count:5}); if(nc.length===0){hasMore=false;loader.classList.add('hidden');feedEnd.classList.remove('hidden');return;} loader.classList.add('hidden'); isLoading=false; }

document.querySelectorAll('.modal-overlay').forEach(o=>o.onclick=e=>{if(e.target===o)close(o);});
document.onkeydown=e=>{if(e.key==='Escape')document.querySelectorAll('.modal-overlay:not(.hidden)').forEach(close);};

const initialCards = feed.querySelectorAll('.feed-card[data-card-id]');
currentFeed = Array.from(initialCards).map(el=>el.dataset.cardId);

// Apply initial XP progress from preferences
const prefsForProgress = getPreferences();
const xpProgressInit = getXPProgress(prefsForProgress.totalXP);
xpFill.style.width = Math.round(xpProgressInit.progress * 100) + '%';

// Initialize all stats from preferences
streakCount.textContent = prefsForProgress.streak;
xpCount.textContent = prefsForProgress.totalXP;
const lv = Math.floor(Math.sqrt(prefsForProgress.totalXP / 100)) + 1;
levelBadge.textContent = 'Lv.' + lv;

// Show/hide onboarding modal
if (!prefsForProgress.hasCompletedOnboarding) {
  onboarding.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

// Initialize topic selection in settings
if (settingsGrid) {
  settingsGrid.querySelectorAll('.topic-pill').forEach(pill => {
    const topic = pill.dataset.topic;
    if (prefsForProgress.selectedTopics.includes(topic)) {
      pill.classList.add('selected');
      pill.setAttribute('aria-checked', 'true');
    }
  });
}

// Initialize toggles
document.getElementById('sound-toggle').checked = prefsForProgress.settings.soundEnabled;
document.getElementById('haptics-toggle').checked = prefsForProgress.settings.hapticsEnabled;
document.getElementById('reduced-motion-toggle').checked = prefsForProgress.settings.reducedMotion;
